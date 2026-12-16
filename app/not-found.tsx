import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  description: "Halaman yang Anda cari tidak tersedia di NusaLab Digital.",
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Card className="max-w-2xl space-y-5">
        <p className="text-sm font-semibold text-accent">Kesalahan 404</p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Halaman tidak ditemukan
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Tautan yang Anda buka mungkin sudah berpindah atau alamatnya belum
          tepat. Anda dapat kembali ke beranda atau melanjutkan ke halaman utama
          lainnya.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/work"
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            Lihat Studi Kasus
          </Link>
          <Link
            href="/estimate"
            className={buttonVariants({ variant: "ghost", size: "md" })}
          >
            Hitung Estimasi
          </Link>
        </div>
      </Card>
    </div>
  );
}
