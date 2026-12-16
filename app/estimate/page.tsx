import type { Metadata } from "next";
import { EstimateCalculator } from "@/components/estimate/EstimateCalculator";

export const metadata: Metadata = {
  title: "Estimasi Proyek",
  description:
    "Hitung kisaran biaya dan durasi pengembangan website atau aplikasi Anda bersama NusaLab Digital.",
  openGraph: {
    title: "Estimasi Proyek | NusaLab Digital",
    description:
      "Hitung kisaran biaya dan durasi pengembangan website atau aplikasi Anda bersama NusaLab Digital.",
    url: "/estimate",
  },
};

export default function EstimatePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="mb-8 max-w-2xl space-y-3 sm:mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Kalkulator Estimasi Proyek
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Pilih jenis proyek dan fitur tambahan yang Anda butuhkan untuk
          melihat kisaran biaya dan durasi pengerjaan secara langsung.
        </p>
      </header>

      <EstimateCalculator />
    </div>
  );
}
