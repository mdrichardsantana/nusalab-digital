import type { ProjectTypeId } from "@/content/pricing";

export type CaseStudyCategoryId = "webapp" | "ecommerce" | "branding";
export type CaseStudyFilterId = "all" | CaseStudyCategoryId;

export interface CaseStudyCategoryOption {
  readonly id: CaseStudyFilterId;
  readonly label: string;
}

export interface CaseStudyMetric {
  readonly label: string;
  readonly beforeLabel: string;
  readonly afterLabel: string;
  readonly beforeValue: number;
  readonly afterValue: number;
  readonly direction: "higher-is-better" | "lower-is-better";
}

export interface CaseStudy {
  readonly slug: "dompetkita" | "kirimcepat" | "tenun-senja";
  readonly client: string;
  readonly title: string;
  readonly summary: string;
  readonly categories: readonly CaseStudyCategoryId[];
  readonly problem: string;
  readonly solution: string;
  readonly metrics: readonly [CaseStudyMetric, CaseStudyMetric];
  readonly techStack: readonly string[];
  readonly relatedProjectType: ProjectTypeId;
}

export const CASE_STUDY_FILTERS: readonly CaseStudyCategoryOption[] = [
  { id: "all", label: "Semua" },
  { id: "webapp", label: "Web App" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "branding", label: "Branding" },
];

export const CASE_STUDY_CATEGORY_LABELS: Readonly<
  Record<CaseStudyCategoryId, string>
> = {
  webapp: "Web App",
  ecommerce: "E-commerce",
  branding: "Branding",
};

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "dompetkita",
    client: "DompetKita",
    title: "DompetKita: redesign aplikasi fintech",
    summary:
      "Penyederhanaan alur pendaftaran menjadi onboarding 3 langkah yang didukung design system baru untuk aplikasi fintech fiktif.",
    categories: ["webapp", "branding"],
    problem: "Banyak pengguna berhenti saat pendaftaran",
    solution: "Onboarding 3 langkah, design system baru",
    metrics: [
      {
        label: "Penyelesaian pendaftaran",
        beforeLabel: "38%",
        afterLabel: "67%",
        beforeValue: 38,
        afterValue: 67,
        direction: "higher-is-better",
      },
      {
        label: "Waktu daftar",
        beforeLabel: "6 menit",
        afterLabel: "2,5 menit",
        beforeValue: 6,
        afterValue: 2.5,
        direction: "lower-is-better",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Design System"],
    relatedProjectType: "custom-web-app",
  },
  {
    slug: "kirimcepat",
    client: "KirimCepat",
    title: "KirimCepat: platform booking logistik",
    summary:
      "Platform pemesanan logistik daring dengan pelacakan status pengiriman dan dashboard admin untuk menggantikan alur chat manual.",
    categories: ["webapp"],
    problem: "Pemesanan manual lewat chat, rawan salah",
    solution: "Booking online, pelacakan status, dashboard admin",
    metrics: [
      {
        label: "Waktu pemesanan",
        beforeLabel: "15 menit",
        afterLabel: "3 menit",
        beforeValue: 15,
        afterValue: 3,
        direction: "lower-is-better",
      },
      {
        label: "Kesalahan input",
        beforeLabel: "12%",
        afterLabel: "2%",
        beforeValue: 12,
        afterValue: 2,
        direction: "lower-is-better",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Dashboard Admin"],
    relatedProjectType: "custom-web-app",
  },
  {
    slug: "tenun-senja",
    client: "Tenun Senja",
    title: "Tenun Senja: toko online brand lokal",
    summary:
      "Etalase digital, pembayaran otomatis, dan identitas visual terpadu untuk memindahkan transaksi dari DM media sosial ke toko online.",
    categories: ["ecommerce", "branding"],
    problem: "Penjualan bergantung pada DM media sosial",
    solution: "Toko online, pembayaran otomatis, identitas visual",
    metrics: [
      {
        label: "Konversi",
        beforeLabel: "1,2%",
        afterLabel: "1,7% (naik ±42%)",
        beforeValue: 1.2,
        afterValue: 1.7,
        direction: "higher-is-better",
      },
      {
        label: "Waktu muat",
        beforeLabel: "5,4 detik",
        afterLabel: "1,8 detik",
        beforeValue: 5.4,
        afterValue: 1.8,
        direction: "lower-is-better",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Payment Gateway"],
    relatedProjectType: "ecommerce",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}

export function filterCaseStudies(filter: CaseStudyFilterId): CaseStudy[] {
  if (filter === "all") {
    return [...CASE_STUDIES];
  }
  return CASE_STUDIES.filter((item) => item.categories.includes(filter));
}
