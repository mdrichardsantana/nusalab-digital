# AGENTS.md

Panduan untuk AI coding agent yang mengerjakan website **NusaLab Digital**.

## Konteks

Website bisnis agensi fiktif sebagai proyek portofolio. Kebutuhan lengkap ada di `prd.md`. **Baca `prd.md` sebelum mengerjakan tugas apa pun.** Jika kode dan PRD bertentangan, atau PRD belum mengatur suatu hal, tanyakan dulu.

## Tech Stack

- Next.js (App Router), React, TypeScript `strict`
- Tailwind CSS v4 (token didefinisikan dengan `@theme` di `app/globals.css`)
- Animasi: paket `motion` (penerus Framer Motion), impor dari `motion/react`
- React Hook Form + Zod
- Vitest dan Playwright
- Package manager: `pnpm`
- Deploy: Vercel

Gunakan versi stabil terbaru saat inisialisasi. Setelah itu, ikuti versi di `package.json` dan cek dokumentasi resmi untuk versi tersebut, jangan mengandalkan ingatan.

## Perintah

```bash
pnpm install
pnpm dev          # server lokal
pnpm lint         # eslint .
pnpm typecheck    # tsc --noEmit
pnpm test         # vitest run
pnpm test:e2e     # playwright test
pnpm build        # build produksi
```

Saat setup awal, pastikan semua script ini ada di `package.json`.

## Struktur Folder

```
app/
  layout.tsx
  page.tsx
  work/page.tsx
  work/[slug]/page.tsx
  services/page.tsx
  estimate/page.tsx
  contact/page.tsx
  contact/actions.ts     # Server Action
  not-found.tsx
  sitemap.ts
  robots.ts
  globals.css
components/
  ui/                    # Button, Card, Input, Checkbox
  layout/                # Header, Footer
  home/  work/  estimate/  contact/
content/
  case-studies.ts
  services.ts
  pricing.ts             # angka harga dan durasi
lib/
  estimate.ts            # fungsi perhitungan murni
  schemas.ts             # skema Zod
public/
tests/
  e2e/
```

## Aturan Kode

- Default ke **Server Component**. Tambahkan `"use client"` hanya pada komponen yang butuh state, event, atau animasi, sedalam mungkin di pohon komponen.
- Nama file komponen `PascalCase.tsx`, utilitas `kebab-case.ts`. Gunakan named export, kecuali file khusus Next.js.
- Tanpa `any`. Turunkan tipe form dari skema dengan `z.infer`.
- Identifier dan komentar dalam bahasa Inggris. Teks yang tampil ke pengguna dalam bahasa Indonesia.
- Jangan menambah dependensi tanpa menyebutkan alasannya.

## Aturan Domain

- Angka harga hanya ada di `content/pricing.ts`. Jangan menulis angka harga langsung di komponen.
- `lib/estimate.ts` berisi fungsi murni tanpa React, dengan unit test untuk semua contoh di PRD bagian 6.4 dan aturan Payment Gateway.
- Total estimasi adalah nilai turunan. Hitung saat render, jangan disimpan di state terpisah.
- Parameter URL adalah input tidak tepercaya. Validasi dengan Zod.
- Server Action wajib memvalidasi ulang dengan skema yang sama seperti di klien.
- Semua klien, studi kasus, dan metrik bersifat fiktif. Jangan memakai nama atau logo brand nyata, dan pertahankan keterangan "fiktif" di footer.

## Aturan UI

- Gunakan token warna dari `@theme`, jangan hex langsung di komponen.
- Hanya satu warna aksen (indigo).
- Mobile-first, mulai dari lebar 360px.
- Gunakan elemen HTML semantik. Semua kontrol bisa dipakai dengan keyboard dan punya fokus yang terlihat.
- Animasikan `transform` dan `opacity` sebisa mungkin. Hormati `prefers-reduced-motion`.
- Animasi tidak boleh menunda tampilnya konten hero.
- Gambar memakai `next/image` dengan `alt` yang bermakna.

## Keamanan dan Privasi

- Secret hanya di `.env.local`. Sediakan `.env.example` berisi nama variabel tanpa nilai.
- Jangan commit `.env*` selain `.env.example`.
- Jangan menulis data formulir ke log.
- Jangan memberi prefix `NEXT_PUBLIC_` pada secret.

## Cara Kerja

1. Kerjakan sesuai urutan milestone di PRD bagian 10.
2. Untuk perubahan besar, tulis rencana singkat sebelum menulis kode.
3. Buat perubahan kecil dan fokus. Jangan merombak bagian di luar tugas.
4. Gunakan Conventional Commits (`feat:`, `fix:`, `chore:`).
5. Jangan push atau deploy tanpa diminta.

## Definisi Selesai

- `pnpm lint`, `pnpm typecheck`, `pnpm test`, dan `pnpm build` lolos.
- Alur Estimasi → Brief diuji dengan Playwright jika tugas menyentuhnya.
- Tampilan dicek pada lebar 360px, 768px, dan 1280px.
- Laporkan apa yang diubah, apa yang sudah diuji, dan apa yang belum. Jangan menyatakan sesuatu lolos jika belum dijalankan.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
