export type ProjectTypeId =
  | "company-profile"
  | "ecommerce"
  | "custom-web-app";

export type AddonFeatureId =
  | "uiux"
  | "cms"
  | "payment-gateway"
  | "seo"
  | "multilang";

export interface EstimateRange {
  readonly min: number;
  readonly max: number;
}

export interface ProjectTypePricing {
  readonly id: ProjectTypeId;
  readonly label: string;
  readonly description: string;
  readonly priceMillion: EstimateRange;
  readonly durationWeeks: EstimateRange;
}

export interface AddonFeaturePricing {
  readonly id: AddonFeatureId;
  readonly label: string;
  readonly description: string;
  readonly priceMillion: EstimateRange;
  readonly durationWeeks: EstimateRange;
}

export const PROJECT_TYPES: readonly ProjectTypePricing[] = [
  {
    id: "company-profile",
    label: "Company Profile",
    description:
      "Website profil bisnis yang ringkas, cepat, dan mudah diperbarui.",
    priceMillion: { min: 8, max: 15 },
    durationWeeks: { min: 2, max: 4 },
  },
  {
    id: "ecommerce",
    label: "E-Commerce",
    description:
      "Toko online dengan katalog, keranjang, dan pembayaran otomatis.",
    priceMillion: { min: 25, max: 50 },
    durationWeeks: { min: 6, max: 10 },
  },
  {
    id: "custom-web-app",
    label: "Custom Web App",
    description:
      "Aplikasi web khusus sesuai alur operasional dan kebutuhan produk.",
    priceMillion: { min: 50, max: 120 },
    durationWeeks: { min: 10, max: 16 },
  },
];

export const ADDON_FEATURES: readonly AddonFeaturePricing[] = [
  {
    id: "uiux",
    label: "Desain UI/UX",
    description: "Riset alur pengguna, wireframe, dan sistem desain khusus.",
    priceMillion: { min: 4, max: 10 },
    durationWeeks: { min: 1, max: 2 },
  },
  {
    id: "cms",
    label: "CMS",
    description: "Panel kelola konten untuk memperbarui halaman secara mandiri.",
    priceMillion: { min: 3, max: 7 },
    durationWeeks: { min: 1, max: 1 },
  },
  {
    id: "payment-gateway",
    label: "Payment Gateway",
    description: "Integrasi pembayaran otomatis dan notifikasi status transaksi.",
    priceMillion: { min: 5, max: 10 },
    durationWeeks: { min: 1, max: 2 },
  },
  {
    id: "seo",
    label: "SEO",
    description: "Optimasi struktur metadata, sitemap, dan indeks pencarian.",
    priceMillion: { min: 2, max: 5 },
    durationWeeks: { min: 0, max: 1 },
  },
  {
    id: "multilang",
    label: "Multi-bahasa",
    description: "Dukungan konten lebih dari satu bahasa beserta pengalih bahasa.",
    priceMillion: { min: 3, max: 8 },
    durationWeeks: { min: 1, max: 1 },
  },
];
