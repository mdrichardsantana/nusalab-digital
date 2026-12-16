import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Studi Kasus",
  description:
    "Halaman placeholder daftar studi kasus NusaLab Digital (Milestone M1).",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Card className="max-w-2xl space-y-4">
        <p className="text-sm font-semibold text-accent">Rute /work</p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Studi Kasus
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Halaman ini masih berupa placeholder Milestone M1. Daftar studi kasus
          fiktif, filter kategori via URL, dan halaman detail akan dibangun pada
          Milestone M4.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/estimate"
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            Hitung Estimasi
          </Link>
          <Link
            href="/"
            className={buttonVariants({ variant: "secondary", size: "md" })}
          >
            Kembali ke Beranda
          </Link>
        </div>
      </Card>
    </div>
  );
}
