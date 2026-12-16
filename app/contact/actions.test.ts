import { afterEach, describe, expect, it } from "vitest";
import { submitBriefAction } from "@/app/contact/actions";

const ORIGINAL_RESEND_KEY = process.env.RESEND_API_KEY;

afterEach(() => {
  if (ORIGINAL_RESEND_KEY === undefined) {
    delete process.env.RESEND_API_KEY;
  } else {
    process.env.RESEND_API_KEY = ORIGINAL_RESEND_KEY;
  }
});

describe("submitBriefAction", () => {
  it("rejects invalid payload on the server", async () => {
    const result = await submitBriefAction({
      name: "A",
      email: "invalid",
      company: "",
      whatsapp: "",
      projectType: "",
      features: [],
      targetStart: "",
      description: "pendek",
      consent: false,
      website: "",
    });

    expect(result.ok).toBe(false);
    expect(result.fieldErrors?.name).toBeDefined();
    expect(result.fieldErrors?.email).toBeDefined();
    expect(result.fieldErrors?.projectType).toBeDefined();
    expect(result.fieldErrors?.description).toBeDefined();
    expect(result.fieldErrors?.consent).toBeDefined();
  });

  it("runs in demo mode when RESEND_API_KEY is missing", async () => {
    delete process.env.RESEND_API_KEY;

    const result = await submitBriefAction({
      name: "Dina Kartika",
      email: "dina@contoh.id",
      company: "",
      whatsapp: "",
      projectType: "company-profile",
      features: ["cms", "seo"],
      targetStart: "segera",
      description:
        "Kami membutuhkan website profil perusahaan yang cepat, mudah dikelola, dan siap terindeks mesin pencari.",
      consent: true,
      website: "",
    });

    expect(result.ok).toBe(true);
    expect(result.mode).toBe("demo");
    expect(result.message).toContain("tidak benar-benar terkirim");
  });

  it("ignores spam when honeypot field is filled even with RESEND_API_KEY set", async () => {
    process.env.RESEND_API_KEY = "re_test_placeholder_only";

    const result = await submitBriefAction({
      name: "Bot Pengirim",
      email: "bot@contoh.id",
      company: "",
      whatsapp: "",
      projectType: "ecommerce",
      features: [],
      targetStart: "",
      description:
        "Pesan otomatis yang mengisi field honeypot tersembunyi untuk menguji proteksi spam.",
      consent: true,
      website: "https://spam.example",
    });

    expect(result.ok).toBe(true);
  });
});
