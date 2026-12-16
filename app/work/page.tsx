import type { Metadata } from "next";
import { Suspense } from "react";
import { CaseStudyFilterGrid } from "@/components/work/CaseStudyFilterGrid";
import { parseWorkCategoryParam } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "Studi Kasus",
  description:
    "Kumpulan studi kasus fiktif NusaLab Digital lengkap dengan masalah klien, solusi, dan metrik before-after.",
  openGraph: {
    title: "Studi Kasus | NusaLab Digital",
    description:
      "Kumpulan studi kasus fiktif NusaLab Digital lengkap dengan masalah klien, solusi, dan metrik before-after.",
    url: "/work",
  },
};

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedParams = await searchParams;
  const initialFilter = parseWorkCategoryParam(resolvedParams);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="mb-8 max-w-2xl space-y-3 sm:mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Studi Kasus Pilihan
        </h1>
        <p className="text-base leading-relaxed text-muted">
          Tiga proyek ilustratif yang menunjukkan pendekatan kami dalam
          menyelesaikan hambatan bisnis dan meningkatkan pengalaman pengguna.
        </p>
      </header>

      <Suspense
        fallback={
          <p className="text-sm text-muted">Memuat daftar studi kasus...</p>
        }
      >
        <CaseStudyFilterGrid initialFilter={initialFilter} />
      </Suspense>
    </div>
  );
}
