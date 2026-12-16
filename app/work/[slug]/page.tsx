import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CASE_STUDIES,
  CASE_STUDY_CATEGORY_LABELS,
  getCaseStudyBySlug,
} from "@/content/case-studies";
import { BeforeAfterSlider } from "@/components/work/BeforeAfterSlider";
import { CaseStudyPreview } from "@/components/work/CaseStudyVisuals";
import { MetricsChart } from "@/components/work/MetricsChart";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Studi Kasus Tidak Ditemukan",
    };
  }

  return {
    title: study.title,
    description: study.summary,
    openGraph: {
      title: `${study.title} | NusaLab Digital`,
      description: study.summary,
      url: `/work/${study.slug}`,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="space-y-6">
        <Link
          href="/work"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline"
        >
          Kembali ke daftar studi kasus
        </Link>

        <header className="max-w-3xl space-y-4">
          <div className="flex flex-wrap gap-2">
            {study.categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted"
              >
                {CASE_STUDY_CATEGORY_LABELS[category]}
              </span>
            ))}
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {study.title}
          </h1>

          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {study.summary}
          </p>
        </header>
      </div>

      <section
        aria-label="Masalah dan solusi"
        className="grid grid-cols-1 gap-6 md:grid-cols-6 lg:grid-cols-12"
      >
        <Card className="space-y-2 md:col-span-3 lg:col-span-6">
          <h2 className="text-lg font-semibold text-foreground">
            Masalah klien
          </h2>
          <p className="text-base leading-relaxed text-muted">
            {study.problem}
          </p>
        </Card>

        <Card className="space-y-2 md:col-span-3 lg:col-span-6">
          <h2 className="text-lg font-semibold text-foreground">
            Solusi yang dibangun
          </h2>
          <p className="text-base leading-relaxed text-muted">
            {study.solution}
          </p>
        </Card>
      </section>

      <section aria-labelledby="preview-heading" className="space-y-4">
        <div className="space-y-1">
          <h2
            id="preview-heading"
            className="text-2xl font-bold tracking-tight text-foreground"
          >
            Preview antarmuka
          </h2>
          <p className="text-sm text-muted">
            Ilustrasi komponen antarmuka utama hasil perancangan ulang.
          </p>
        </div>
        <CaseStudyPreview slug={study.slug} />
      </section>

      <section aria-labelledby="comparison-heading" className="space-y-4">
        <div className="space-y-1">
          <h2
            id="comparison-heading"
            className="text-2xl font-bold tracking-tight text-foreground"
          >
            Perbandingan before dan after
          </h2>
          <p className="text-sm text-muted">
            Geser pegangan atau gunakan kontrol slider dengan keyboard untuk
            membandingkan alur sebelum dan sesudah.
          </p>
        </div>
        <BeforeAfterSlider slug={study.slug} clientName={study.client} />
      </section>

      <section aria-label="Grafik peningkatan dan tech stack">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <MetricsChart metrics={study.metrics} />
          </div>

          <Card className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">
                Tech stack
              </h2>
              <ul className="flex flex-wrap gap-2">
                {study.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-border px-3.5 py-1.5 text-sm font-medium text-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-border pt-6">
              <h2 className="text-lg font-semibold text-foreground">
                Tertarik membangun proyek serupa?
              </h2>
              <p className="text-sm leading-relaxed text-muted">
                Hitung kisaran investasi awal atau langsung kirim ringkasan
                kebutuhan Anda.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/estimate"
                  className={buttonVariants({
                    variant: "primary",
                    size: "md",
                  })}
                >
                  Hitung Estimasi
                </Link>
                <Link
                  href={`/contact?type=${study.relatedProjectType}`}
                  className={buttonVariants({
                    variant: "secondary",
                    size: "md",
                  })}
                >
                  Kirim Brief Proyek
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <p className="text-xs text-muted">
        Catatan: seluruh studi kasus, nama proyek, dan angka metrik pada halaman
        ini bersifat ilustratif dan fiktif.
      </p>
    </div>
  );
}
