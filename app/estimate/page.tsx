import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Estimasi Proyek",
  description:
    "Halaman placeholder kalkulator estimasi proyek NusaLab Digital (Milestone M1).",
};

export default function EstimatePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Card className="max-w-2xl space-y-4">
        <p className="text-sm font-semibold text-accent">Rute /estimate</p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Estimasi Proyek
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Halaman ini masih berupa placeholder Milestone M1. Kalkulator estimasi
          biaya dan durasi interaktif akan dibangun pada Milestone M2.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/contact"
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            Buka Halaman Kontak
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
