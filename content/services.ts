import type { CaseStudy } from "@/content/case-studies";

export interface ServiceItem {
  readonly id: "pengembangan-web" | "desain-uiux" | "produk-digital";
  readonly title: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly relatedProjectSlug: CaseStudy["slug"];
}

export interface WorkflowStep {
  readonly stepNumber: string;
  readonly phase: "Discovery" | "Design" | "Build" | "Launch";
  readonly summary: string;
  readonly activities: readonly string[];
  readonly output: string;
}

export interface TechGroup {
  readonly id: "frontend" | "backend" | "desain" | "infrastruktur";
  readonly label: string;
  readonly items: readonly string[];
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "pengembangan-web",
    title: "Pengembangan Web",
    summary:
      "Website profil bisnis dan toko online yang cepat, ramah seluler, dan mudah dikelola tanpa ketergantungan teknis berlebih.",
    deliverables: [
      "Arsitektur halaman responsif mulai lebar 360px",
      "Optimasi performa, metadata SEO, dan aksesibilitas",
      "Integrasi formulir, CMS, atau pembayaran otomatis",
    ],
    relatedProjectSlug: "tenun-senja",
  },
  {
    id: "desain-uiux",
    title: "Desain UI/UX",
    summary:
      "Perancangan alur pengguna dan sistem antarmuka yang memangkas langkah berulang agar pengunjung lebih mudah menyelesaikan tujuan.",
    deliverables: [
      "Audit alur pengguna dan pemetaan masalah utama",
      "Wireframe interaktif hingga desain antarmuka siap bangun",
      "Design system komponen yang konsisten dan mudah dirawat",
    ],
    relatedProjectSlug: "dompetkita",
  },
  {
    id: "produk-digital",
    title: "Produk Digital",
    summary:
      "Aplikasi web khusus dan SaaS untuk menggantikan proses manual menjadi sistem terstruktur dengan validasi data yang jelas.",
    deliverables: [
      "Aplikasi web kustom dengan validasi klien dan server",
      "Dashboard operasional, pelacakan status, dan manajemen data",
      "Pengujian alur utama dan dokumentasi serah terima",
    ],
    relatedProjectSlug: "kirimcepat",
  },
];

export const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    stepNumber: "01",
    phase: "Discovery",
    summary:
      "Memahami tujuan bisnis, hambatan pengguna saat ini, dan batasan teknis sebelum menulis kode.",
    activities: [
      "Wawancara kebutuhan dan audit sistem atau alur yang ada",
      "Penentuan prioritas fitur dan ukuran keberhasilan proyek",
    ],
    output: "Dokumen ruang lingkup, arsitektur informasi, dan estimasi jadwal",
  },
  {
    stepNumber: "02",
    phase: "Design",
    summary:
      "Menyusun struktur interaksi dan bahasa visual yang rapi, terbaca di semua ukuran layar.",
    activities: [
      "Penyusunan wireframe alur utama dan komponen inti",
      "Eksplorasi tipografi, hierarki konten, dan uji keterbacaan",
    ],
    output: "Prototipe interaktif dan panduan komponen UI",
  },
  {
    stepNumber: "03",
    phase: "Build",
    summary:
      "Mengubah desain menjadi kode produksi yang teruji, aman, dan ringan diakses.",
    activities: [
      "Implementasi frontend, validasi skema, dan integrasi API",
      "Pengujian unit logika, alur utama, serta aksesibilitas keyboard",
    ],
    output: "Aplikasi siap uji di lingkungan staging beserta laporan tes",
  },
  {
    stepNumber: "04",
    phase: "Launch",
    summary:
      "Peluncuran terkontrol ke domain produksi diikuti pemantauan awal dan serah terima tim.",
    activities: [
      "Konfigurasi domain, metadata SEO, dan pemeriksaan performa",
      "Panduan penggunaan dan serah terima kode ke tim Anda",
    ],
    output: "Website atau aplikasi aktif di produksi dan dokumentasi serah terima",
  },
];

export const TECH_GROUPS: readonly TechGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Next.js Server Actions", "Zod", "REST API", "PostgreSQL"],
  },
  {
    id: "desain",
    label: "Desain",
    items: ["Figma", "Design System", "Prototyping", "Audit WCAG 2.1 AA"],
  },
  {
    id: "infrastruktur",
    label: "Infrastruktur",
    items: ["Vercel", "Playwright", "Vitest", "Pemantauan Web Vitals"],
  },
];
