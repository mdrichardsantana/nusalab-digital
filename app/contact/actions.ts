"use server";

import { ADDON_FEATURES, PROJECT_TYPES } from "@/content/pricing";
import {
  calculateEstimate,
  formatDurationRangeWeeks,
  formatPriceRangeMillion,
} from "@/lib/estimate";
import {
  briefFormSchema,
  TARGET_START_OPTIONS,
  type BriefFormValues,
} from "@/lib/schemas";

export interface SubmitBriefResult {
  readonly ok: boolean;
  readonly mode: "live" | "demo";
  readonly message: string;
  readonly fieldErrors?: Partial<Record<keyof BriefFormValues, string>>;
}

function buildEmailText(data: BriefFormValues): string {
  const projectLabel =
    PROJECT_TYPES.find((item) => item.id === data.projectType)?.label ??
    data.projectType;

  const estimate = calculateEstimate(data.projectType, data.features);
  const featureLabels = (estimate?.effectiveFeatures ?? data.features)
    .map(
      (featureId) =>
        ADDON_FEATURES.find((item) => item.id === featureId)?.label ??
        featureId,
    )
    .join(", ");

  const targetStartLabel =
    TARGET_START_OPTIONS.find((item) => item.value === data.targetStart)
      ?.label ?? "Belum ditentukan";

  const priceSummary = estimate
    ? formatPriceRangeMillion(estimate.priceMillion)
    : "-";
  const durationSummary = estimate
    ? formatDurationRangeWeeks(estimate.durationWeeks)
    : "-";

  return [
    "Brief Proyek Baru - NusaLab Digital",
    "",
    `Nama: ${data.name}`,
    `Email: ${data.email}`,
    `Perusahaan: ${data.company || "-"}`,
    `WhatsApp: ${data.whatsapp || "-"}`,
    "",
    `Jenis Proyek: ${projectLabel}`,
    `Fitur Terpilih: ${featureLabels || "Tidak ada"}`,
    `Target Mulai: ${targetStartLabel}`,
    `Estimasi Awal: ${priceSummary} (${durationSummary})`,
    "",
    "Deskripsi Kebutuhan:",
    data.description,
  ].join("\n");
}

export async function submitBriefAction(
  rawInput: unknown,
): Promise<SubmitBriefResult> {
  const parsed = briefFormSchema.safeParse(rawInput);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof BriefFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !(field in fieldErrors)) {
        fieldErrors[field as keyof BriefFormValues] = issue.message;
      }
    }

    return {
      ok: false,
      mode: process.env.RESEND_API_KEY?.trim() ? "live" : "demo",
      message: "Periksa kembali data yang Anda masukkan.",
      fieldErrors,
    };
  }

  const data = parsed.data;
  const apiKey = process.env.RESEND_API_KEY?.trim();

  // Silently discard likely spam submissions caught by the honeypot field.
  if (data.website.trim().length > 0) {
    return {
      ok: true,
      mode: apiKey ? "live" : "demo",
      message: apiKey
        ? "Brief berhasil dikirim."
        : "Mode demo aktif: brief valid, namun pesan tidak benar-benar terkirim karena layanan email belum dikonfigurasi.",
    };
  }

  if (!apiKey) {
    return {
      ok: true,
      mode: "demo",
      message:
        "Mode demo aktif: brief Anda valid, tetapi pesan tidak benar-benar terkirim karena layanan email belum dikonfigurasi.",
    };
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "NusaLab Digital <onboarding@resend.dev>";
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || "hello@nusalab.example";
  const projectLabel =
    PROJECT_TYPES.find((item) => item.id === data.projectType)?.label ??
    data.projectType;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "nusalab-digital/1.0",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `Brief Proyek Baru: ${projectLabel}`,
        text: buildEmailText(data),
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        mode: "live",
        message:
          "Pengiriman brief gagal diproses oleh layanan email. Isian Anda tetap tersimpan dan dapat dicoba kembali.",
      };
    }

    return {
      ok: true,
      mode: "live",
      message:
        "Brief berhasil dikirim. Tim kami akan segera meninjau kebutuhan proyek Anda.",
    };
  } catch {
    return {
      ok: false,
      mode: "live",
      message:
        "Terjadi gangguan jaringan saat mengirim brief. Isian Anda tetap tersimpan dan dapat dicoba kembali.",
    };
  }
}
