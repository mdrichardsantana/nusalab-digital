import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "Beranda sementara NusaLab Digital (Milestone M1 Fondasi): studio pengembangan web, desain UI/UX, dan produk digital.",
};

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <section className="max-w-3xl space-y-6">
        <p className="text-sm font-semibold text-accent">
          Milestone M1: Kerangka Fondasi
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          NusaLab Digital
        </h1>
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          Halaman beranda ini masih berupa kerangka placeholder untuk Milestone
          M1. Konten utama agensi, logo klien fiktif, ringkasan layanan, dan
          studi kasus unggulan akan ditambahkan pada milestone berikutnya.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/estimate"
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            Hitung Estimasi
          </Link>
          <Link
            href="/work"
            className={buttonVariants({ variant: "secondary", size: "lg" })}
          >
            Lihat Studi Kasus
          </Link>
        </div>
      </section>

      <section aria-labelledby="routes-heading" className="mt-12">
        <h2 id="routes-heading" className="text-lg font-semibold text-foreground">
          Rute aktif pada tahap fondasi
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card padding="sm">
            <h3 className="text-base font-semibold text-foreground">
              Studi Kasus
            </h3>
            <p className="mt-1 text-sm text-muted">
              Placeholder daftar proyek dan filter kategori.
            </p>
            <Link
              href="/work"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline"
            >
              Buka /work
            </Link>
          </Card>

          <Card padding="sm">
            <h3 className="text-base font-semibold text-foreground">Layanan</h3>
            <p className="mt-1 text-sm text-muted">
              Placeholder layanan, alur kerja, dan teknologi.
            </p>
            <Link
              href="/services"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline"
            >
              Buka /services
            </Link>
          </Card>

          <Card padding="sm">
            <h3 className="text-base font-semibold text-foreground">
              Estimasi Proyek
            </h3>
            <p className="mt-1 text-sm text-muted">
              Placeholder kalkulator biaya dan durasi proyek.
            </p>
            <Link
              href="/estimate"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline"
            >
              Buka /estimate
            </Link>
          </Card>

          <Card padding="sm">
            <h3 className="text-base font-semibold text-foreground">
              Kontak & Brief
            </h3>
            <p className="mt-1 text-sm text-muted">
              Placeholder formulir brief bertahap untuk calon klien.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline"
            >
              Buka /contact
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}
