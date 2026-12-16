import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Kontak & Brief",
  description:
    "Halaman placeholder kontak dan brief proyek NusaLab Digital (Milestone M1).",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Card className="max-w-2xl space-y-4">
        <p className="text-sm font-semibold text-accent">Rute /contact</p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Kontak & Brief
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Halaman ini masih berupa placeholder Milestone M1. Formulir brief
          bertahap dan integrasi Server Action akan dibangun pada Milestone M3.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/estimate"
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            Buka Halaman Estimasi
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
