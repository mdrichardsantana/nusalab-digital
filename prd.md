# PRD: Website NusaLab Digital

| | |
|---|---|
| Versi | 1.0 |
| Tanggal | 16 Desember 2026 |
| Jenis | Website bisnis agensi fiktif (proyek portofolio) |

## 1. Ringkasan

NusaLab Digital adalah agensi fiktif yang melayani **Pengembangan Web**, **Desain UI/UX**, dan **Produk Digital (SaaS/Aplikasi)**. Website harus terasa seperti produk komersial sungguhan, sekaligus menunjukkan kemampuan logika frontend kepada rekruter.

## 2. Tujuan dan Metrik Keberhasilan

| Tujuan | Ukuran |
|---|---|
| Membangun kredibilitas cepat | Headline, layanan utama, dan CTA terlihat tanpa scroll di desktop dan mobile |
| Membuktikan hasil kerja | Minimal 3 studi kasus lengkap dengan metrik before-after |
| Menjaring prospek | Alur Estimasi → Brief selesai tanpa input ulang |
| Menunjukkan kualitas teknis | Skor Lighthouse ≥ 90 untuk Performance, Accessibility, Best Practices, dan SEO |

## 3. Target Pengguna

1. **Pemilik UMKM atau brand lokal** yang ingin tahu kisaran biaya sebelum menghubungi.
2. **Founder startup atau manajer produk** yang mencari mitra untuk membangun aplikasi.
3. **Rekruter atau tech lead** yang menilai kualitas UI, interaksi, dan kode.

## 4. Arah Desain

- **Gaya:** minimalis modern, tata letak bento grid, tipografi tegas, banyak ruang kosong.
- **Font:** Plus Jakarta Sans (dimuat lewat `next/font`).
- **Warna:**

| Token | Nilai | Penggunaan |
|---|---|---|
| `background` | `#FAFAF7` | Latar off-white |
| `foreground` | `#0F172A` | Teks utama (dark slate) |
| `muted` | `#475569` | Teks sekunder |
| `border` | `#E2E8F0` | Garis kartu |
| `accent` | `#4F46E5` | Indigo: CTA, tautan, status aktif |

- **Bentuk:** radius kartu 24px, radius tombol penuh (pill), bayangan sangat halus.
- **Grid:** 12 kolom di desktop, 6 di tablet, 1 di mobile.
- **Gerak:** transisi 150–400 ms. Animasi dimatikan atau disederhanakan jika `prefers-reduced-motion` aktif.
- **Mode gelap:** di luar cakupan versi 1.

## 5. Sitemap dan Kebutuhan Halaman

| Rute | Halaman |
|---|---|
| `/` | Beranda |
| `/work` | Daftar studi kasus |
| `/work/[slug]` | Detail studi kasus |
| `/services` | Layanan |
| `/estimate` | Estimasi proyek |
| `/contact` | Kontak / Brief |

**Global:** header sticky dengan menu mobile, footer berisi navigasi dan keterangan bahwa NusaLab, klien, serta seluruh metrik bersifat fiktif, halaman 404 kustom.

### 5.1 Beranda

Urutan section:
1. **Hero:** headline, subheadline, CTA utama "Hitung Estimasi" (`/estimate`), CTA sekunder "Lihat Studi Kasus" (`/work`).
   - Contoh headline: "Produk digital yang bekerja sekeras bisnis Anda."
2. **Logo klien fiktif:** 5–6 wordmark SVG buatan sendiri.
3. **Ringkasan layanan:** 3 kartu bento.
4. **Proyek unggulan:** 3 studi kasus.
5. **CTA penutup:** ajakan mengisi brief.

### 5.2 Studi Kasus

- Filter: **Semua, Web App, E-commerce, Branding**. Satu proyek boleh punya lebih dari satu kategori.
- Filter tersimpan di URL (`/work?category=ecommerce`) sehingga bisa dibagikan dan tombol Back berfungsi.
- Kartu berpindah dengan animasi layout saat filter berubah.
- Halaman detail berisi: ringkasan, masalah klien, solusi, preview antarmuka, perbandingan before-after (slider yang bisa digeser dengan mouse, sentuhan, dan keyboard), grafik peningkatan, tech stack, CTA.

**Data studi kasus (seluruhnya ilustratif):**

| Proyek | Kategori | Masalah | Solusi | Metrik (before → after) |
|---|---|---|---|---|
| DompetKita: redesign aplikasi fintech | Web App, Branding | Banyak pengguna berhenti saat pendaftaran | Onboarding 3 langkah, design system baru | Penyelesaian pendaftaran 38% → 67%; waktu daftar 6 → 2,5 menit |
| KirimCepat: platform booking logistik | Web App | Pemesanan manual lewat chat, rawan salah | Booking online, pelacakan status, dashboard admin | Waktu pemesanan 15 → 3 menit; kesalahan input 12% → 2% |
| Tenun Senja: toko online brand lokal | E-commerce, Branding | Penjualan bergantung pada DM media sosial | Toko online, pembayaran otomatis, identitas visual | Konversi 1,2% → 1,7% (naik ±42%); waktu muat 5,4 → 1,8 detik |

Nama-nama di atas adalah placeholder. Cek agar tidak sama dengan brand nyata sebelum dipublikasikan.

### 5.3 Layanan

- Tiga layanan: Pengembangan Web, Desain UI/UX, Produk Digital. Masing-masing berisi deskripsi, daftar deliverable, dan contoh proyek.
- Alur kerja: **Discovery → Design → Build → Launch**, ditampilkan sebagai timeline dengan aktivitas dan output tiap tahap.
- Teknologi yang digunakan, dikelompokkan: frontend, backend, desain, infrastruktur.

## 6. Fitur: Kalkulator Estimasi (Wajib)

### 6.1 Alur
1. Pilih satu jenis proyek.
2. Centang fitur tambahan.
3. Kisaran harga dan durasi berubah seketika.
4. Klik "Kirim ke Brief" untuk membuka `/contact` dengan ringkasan terisi.

### 6.2 Tabel Harga dan Durasi

Angka berikut adalah asumsi fiktif dan boleh disesuaikan.

| Jenis proyek | Harga (juta Rp) | Durasi (minggu) |
|---|---|---|
| Company Profile | 8–15 | 2–4 |
| E-Commerce | 25–50 | 6–10 |
| Custom Web App | 50–120 | 10–16 |

| Fitur tambahan | Harga (juta Rp) | Tambahan durasi (minggu) |
|---|---|---|
| Desain UI/UX | 4–10 | 1–2 |
| CMS | 3–7 | 1–1 |
| Payment Gateway | 5–10 | 1–2 |
| SEO | 2–5 | 0–1 |
| Multi-bahasa | 3–8 | 1–1 |

### 6.3 Aturan
- `total minimum = minimum dasar + jumlah minimum fitur terpilih`; maksimum dihitung dengan cara yang sama. Berlaku untuk harga dan durasi.
- Pada **E-Commerce**, Payment Gateway sudah termasuk: tampil tercentang, terkunci, berlabel "Termasuk", tanpa biaya tambahan.
- Jika pengguna pindah dari E-Commerce ke jenis lain, Payment Gateway kembali ke pilihan pengguna sebelumnya.
- Sebelum jenis proyek dipilih, panel hasil menampilkan petunjuk, bukan Rp0.
- Tampilkan catatan: "Estimasi awal, bukan penawaran resmi."
- Panel hasil sticky di desktop dan menempel di bawah layar pada mobile.
- Perubahan hasil diumumkan ke pembaca layar (`aria-live="polite"`).

### 6.4 Contoh Uji

| Pilihan | Harga | Durasi |
|---|---|---|
| Company Profile tanpa fitur | Rp8–15 juta | 2–4 minggu |
| Company Profile + CMS + SEO | Rp13–27 juta | 3–6 minggu |
| E-Commerce + UI/UX + Multi-bahasa | Rp32–68 juta | 8–13 minggu |
| Custom Web App + semua fitur | Rp67–160 juta | 14–23 minggu |

### 6.5 Pengiriman Ringkasan
- Dikirim lewat query URL: `/contact?type=ecommerce&features=uiux,multilang`.
- Halaman kontak memvalidasi parameter dan **menghitung ulang** harga. Harga tidak diambil dari URL.
- Parameter tidak valid diabaikan tanpa error.

## 7. Fitur: Formulir Brief Bertahap

| Langkah | Field | Validasi |
|---|---|---|
| 1. Kontak | Nama, email, perusahaan (opsional), WhatsApp (opsional) | Nama min. 2 karakter; format email valid |
| 2. Proyek | Jenis proyek, fitur, target mulai | Jenis proyek wajib |
| 3. Detail | Deskripsi kebutuhan, persetujuan pemrosesan data | Deskripsi 30–2000 karakter; persetujuan wajib |

- Indikator progres, tombol Kembali tidak menghapus isian.
- Validasi per langkah dengan React Hook Form + Zod. Skema yang sama dipakai ulang di server.
- Pengiriman lewat Server Action. Jika `RESEND_API_KEY` tersedia, kirim email. Jika tidak, jalankan **mode demo** dan beri tahu pengguna bahwa pesan tidak benar-benar terkirim.
- Status: mengirim, berhasil, gagal (isian tetap ada dan bisa dicoba lagi).
- Honeypot untuk menahan spam.

**Opsional (setelah versi 1):** pemilih jadwal meeting.

## 8. Kebutuhan Non-Fungsional

- **Responsif:** nyaman dipakai mulai lebar 360px.
- **Aksesibilitas:** WCAG 2.1 AA, navigasi keyboard penuh, fokus terlihat, label form jelas.
- **Performa:** LCP < 2,5 detik, CLS < 0,1, INP < 200 ms.
- **SEO:** metadata per halaman, Open Graph, `sitemap.xml`, `robots.txt`.
- **Bahasa:** Bahasa Indonesia.
- **Privasi:** data brief tidak disimpan di browser dan tidak ditulis ke log.

## 9. Tech Stack

| Kebutuhan | Pilihan |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Animasi | Framer Motion (paket `motion`) |
| Form | React Hook Form + Zod |
| Testing | Vitest (logika), Playwright (alur utama) |
| Hosting | Vercel |

Next.js dipilih dibanding React + Vite karena sudah menyediakan routing, metadata SEO, optimasi gambar dan font, serta Server Action untuk formulir.

Data konten disimpan sebagai file TypeScript di repo. Tidak ada database pada versi 1.

## 10. Milestone

| Tahap | Hasil |
|---|---|
| M1 Fondasi | Setup proyek, token desain, layout global, komponen dasar |
| M2 Kalkulator | Logika harga + unit test, UI `/estimate` |
| M3 Brief | Formulir bertahap, transfer ringkasan, Server Action |
| M4 Studi Kasus | Data, filter, detail, before-after, grafik |
| M5 Halaman Lain | Beranda, Layanan, 404 |
| M6 Polish | Animasi, aksesibilitas, SEO, Lighthouse, deploy |

## 11. Di Luar Cakupan Versi 1

Login, dashboard admin, CMS sungguhan, pembayaran sungguhan, blog, mode gelap, multi-bahasa pada website NusaLab sendiri.

## 12. Kriteria Selesai

- [ ] Semua rute di sitemap berfungsi di mobile dan desktop.
- [ ] Keempat contoh uji kalkulator lolos.
- [ ] Ringkasan estimasi muncul benar di formulir brief.
- [ ] Filter studi kasus tetap berlaku setelah refresh.
- [ ] Formulir menolak input tidak valid di klien dan server.
- [ ] Skor Lighthouse ≥ 90 pada build produksi.
- [ ] Website live di Vercel.
