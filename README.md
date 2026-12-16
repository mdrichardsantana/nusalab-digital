# NusaLab Digital — Digital Agency Website

Website profil perusahaan dan portofolio interaktif untuk **NusaLab Digital**, sebuah agensi digital fiktif yang berfokus pada pengembangan web modern, desain UI/UX, dan produk digital (SaaS).

🔗 **Live Demo:** [https://nusalab-digital.vercel.app](https://nusalab-digital.vercel.app) *(ganti dengan link deployment Anda)*

## ✨ Fitur Utama
- **Kalkulator Estimasi Proyek Interaktif:** Menghitung kisaran biaya dan durasi pengerjaan secara *real-time* berdasarkan jenis proyek dan fitur tambahan.
- **Filter & Detail Studi Kasus:** Menampilkan proyek unggulan berdasarkan kategori lengkap dengan metrik keberhasilan klien.
- **Formulir Project Brief:** Validasi input otomatis untuk mengirimkan kebutuhan proyek dari calon klien.
- **Desain Responsif & Modern:** Tata letak *bento grid* yang optimal di layar *desktop* maupun *mobile* dengan animasi transisi halus.

## 🛠️ Tech Stack
- **Framework:** Next.js (App Router) / React
- **Styling:** Tailwind CSS
- **Animasi:** Framer Motion
- **Form & Validasi:** React Hook Form + Zod
- **Icons:** Lucide React
- **Deployment:** Vercel

## 📂 Struktur Folder
```text
nusalab-digital/
├── public/              # Aset statis (logo, gambar studi kasus)
├── src/
│   ├── app/             # Routing halaman (Home, Work, Services, Estimate, Contact)
│   ├── components/      # Komponen UI (Navbar, Footer, ProjectCalculator, Cards)
│   ├── data/            # Data statis (daftar layanan, studi kasus, opsi kalkulator)
│   └── lib/             # Fungsi utilitas & skema validasi Zod
├── package.json
└── README.md
