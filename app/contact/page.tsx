import type { Metadata } from "next";
import { BriefForm } from "@/components/contact/BriefForm";
import { parseEstimateSearchParams } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "Kontak & Brief",
  description:
    "Kirim ringkasan kebutuhan proyek Anda melalui formulir brief bertahap NusaLab Digital.",
  openGraph: {
    title: "Kontak & Brief | NusaLab Digital",
    description:
      "Kirim ringkasan kebutuhan proyek Anda melalui formulir brief bertahap NusaLab Digital.",
    url: "/contact",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const parsedEstimate = parseEstimateSearchParams(resolvedSearchParams);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="mb-8 max-w-2xl space-y-3 sm:mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Kirim Brief Proyek
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Lengkapi detail kontak dan kebutuhan proyek dalam tiga langkah
          singkat. Jika datang dari halaman estimasi, pilihan Anda sudah terisi
          otomatis.
        </p>
      </header>

      <BriefForm
        initialProjectType={parsedEstimate.projectType}
        initialFeatures={parsedEstimate.features}
      />
    </div>
  );
}
