import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import studioWorkspaceImg from "@/public/images/studio-workspace.jpg";
import {
  CASE_STUDIES,
  CASE_STUDY_CATEGORY_LABELS,
} from "@/content/case-studies";
import { SERVICES } from "@/content/services";
import { ClientWordmarks } from "@/components/home/ClientWordmarks";
import { CaseStudyPreview } from "@/components/work/CaseStudyVisuals";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeInSection } from "@/components/ui/FadeInSection";

export const metadata: Metadata = {
  title: "Beranda",
  description:
    "NusaLab Digital adalah studio pengembangan web, desain UI/UX, dan produk digital untuk UMKM dan tim produk.",
  openGraph: {
    title: "NusaLab Digital | Studio Produk Digital & Web",
    description:
      "NusaLab Digital adalah studio pengembangan web, desain UI/UX, dan produk digital untuk UMKM dan tim produk.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <Image
          src={studioWorkspaceImg}
          alt="Suasana meja kerja studio pengembangan web dan desain produk digital NusaLab Digital"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-background/80 md:bg-gradient-to-r md:from-background/90 md:via-background/75 md:to-background/30"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8">
          <div className="max-w-3xl space-y-4 sm:space-y-6">
            <h1 className="text-3xl leading-[1.15] font-bold tracking-tight text-foreground sm:text-5xl">
              Produk digital yang bekerja sekeras bisnis Anda.
            </h1>
            <p className="text-sm leading-relaxed text-muted sm:text-lg">
              NusaLab Digital membantu UMKM dan tim produk melalui Pengembangan
              Web, Desain UI/UX, dan Produk Digital dengan alur kerja terukur.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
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
          </div>
        </div>
      </section>

      <ClientWordmarks />

      <section
        aria-labelledby="services-summary-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <FadeInSection>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <h2
              id="services-summary-heading"
              className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Layanan inti untuk setiap tahap pertumbuhan
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Fokus pada kejelasan alur pengguna, kecepatan muat, dan kode yang
              mudah dirawat.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline"
          >
            Pelajari seluruh layanan
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {SERVICES.map((service, index) => {
            const isPrimaryBento = index === 0;
            return (
              <Card
                key={service.id}
                className={[
                  "flex flex-col justify-between gap-6",
                  isPrimaryBento
                    ? "md:col-span-6 lg:col-span-6 lg:row-span-2"
                    : "md:col-span-3 lg:col-span-6",
                ].join(" ")}
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-accent">
                    0{index + 1}
                  </p>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>

                  {isPrimaryBento ? (
                    <ul className="space-y-2 border-t border-border pt-4 text-sm text-foreground">
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>

                <div>
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline"
                  >
                    Rincian {service.title}
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
        </FadeInSection>
      </section>

      <section
        aria-labelledby="featured-work-heading"
        className="border-t border-border bg-background py-12 sm:py-16"
      >
        <FadeInSection className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <h2
                id="featured-work-heading"
                className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Proyek unggulan
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Tiga studi kasus ilustratif beserta perbandingan metrik sebelum
                dan sesudah perancangan ulang.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline"
            >
              Semua studi kasus
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-6 lg:grid-cols-12">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.slug}
                className="flex flex-col justify-between rounded-3xl border border-border bg-background p-6 shadow-xs md:col-span-3 lg:col-span-4"
              >
                <div className="space-y-5">
                  <CaseStudyPreview slug={study.slug} />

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

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      {study.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {study.summary}
                    </p>
                  </div>

                  <dl className="grid grid-cols-2 gap-3 border-t border-border pt-4">
                    {study.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="text-xs text-muted">{metric.label}</dt>
                        <dd className="mt-0.5 text-sm font-semibold text-foreground">
                          {metric.beforeLabel} → {metric.afterLabel}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={`/work/${study.slug}`}
                    className={buttonVariants({
                      variant: "secondary",
                      size: "md",
                      className: "w-full",
                    })}
                  >
                    Lihat detail {study.client}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </FadeInSection>
      </section>

      <section
        aria-labelledby="closing-cta-heading"
        className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8"
      >
        <FadeInSection>
          <Card className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <h2
              id="closing-cta-heading"
              className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Siap merencanakan proyek digital berikutnya?
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Mulai dari menghitung kisaran anggaran di kalkulator estimasi atau
              langsung kirimkan brief kebutuhan Anda.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className={buttonVariants({ variant: "primary", size: "lg" })}
            >
              Isi Brief Proyek
            </Link>
            <Link
              href="/estimate"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              Hitung Estimasi
            </Link>
          </div>
        </Card>
        </FadeInSection>
      </section>
    </div>
  );
}
