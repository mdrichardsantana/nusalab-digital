import type { Metadata } from "next";
import Link from "next/link";
import { getCaseStudyBySlug } from "@/content/case-studies";
import { SERVICES, TECH_GROUPS, WORKFLOW_STEPS } from "@/content/services";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeInSection } from "@/components/ui/FadeInSection";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Layanan Pengembangan Web, Desain UI/UX, dan Produk Digital di NusaLab Digital beserta alur kerja dan teknologi yang digunakan.",
  openGraph: {
    title: "Layanan | NusaLab Digital",
    description:
      "Layanan Pengembangan Web, Desain UI/UX, dan Produk Digital di NusaLab Digital beserta alur kerja dan teknologi yang digunakan.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="max-w-3xl space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Layanan dan Cara Kerja
        </h1>
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          Setiap proyek dikerjakan bertahap dari pemahaman masalah bisnis
          hingga peluncuran produk yang terukur dan mudah dirawat.
        </p>
      </header>

      <section aria-labelledby="services-list-heading" className="space-y-6">
        <h2
          id="services-list-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          Tiga layanan utama
        </h2>

        <div className="space-y-6">
          {SERVICES.map((service, index) => {
            const exampleStudy = getCaseStudyBySlug(service.relatedProjectSlug);

            return (
              <Card
                key={service.id}
                id={service.id}
                className="scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-12"
              >
                <div className="space-y-3 lg:col-span-5">
                  <p className="text-xs font-semibold text-accent">
                    Layanan 0{index + 1}
                  </p>
                  <h3 className="text-2xl font-bold tracking-tight text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted sm:text-base">
                    {service.summary}
                  </p>
                </div>

                <div className="space-y-3 lg:col-span-4">
                  <h4 className="text-sm font-semibold text-foreground">
                    Deliverable utama
                  </h4>
                  <ul className="space-y-2 text-sm text-muted">
                    {service.deliverables.map((deliverable) => (
                      <li key={deliverable} className="leading-relaxed">
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-border pt-4 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  {exampleStudy ? (
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-foreground">
                        Contoh proyek
                      </h4>
                      <p className="text-sm font-medium text-foreground">
                        {exampleStudy.title}
                      </p>
                      <p className="text-xs leading-relaxed text-muted">
                        {exampleStudy.solution}
                      </p>
                    </div>
                  ) : null}

                  {exampleStudy ? (
                    <div>
                      <Link
                        href={`/work/${exampleStudy.slug}`}
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline"
                      >
                        Lihat studi kasus {exampleStudy.client}
                      </Link>
                    </div>
                  ) : null}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="workflow-heading" className="space-y-6">
        <FadeInSection className="space-y-6">
          <div className="max-w-2xl space-y-2">
          <h2
            id="workflow-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Alur kerja proyek
          </h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Empat tahap terstruktur dari Discovery hingga Launch agar progres
            dan output setiap pekan tetap jelas.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {WORKFLOW_STEPS.map((step) => (
            <li key={step.phase} className="md:col-span-3 lg:col-span-3">
              <Card padding="sm" className="flex h-full flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-accent">
                      Tahap {step.stepNumber}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {step.phase}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {step.summary}
                  </p>
                  <ul className="space-y-1.5 border-t border-border pt-3 text-xs leading-relaxed text-foreground">
                    {step.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border pt-3">
                  <p className="text-xs font-semibold text-muted">Output</p>
                  <p className="mt-1 text-xs leading-relaxed font-medium text-foreground">
                    {step.output}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
        </FadeInSection>
      </section>

      <section aria-labelledby="tech-heading" className="space-y-6">
        <FadeInSection className="space-y-6">
          <div className="max-w-2xl space-y-2">
          <h2
            id="tech-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Teknologi yang digunakan
          </h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Perangkat standar yang dipilih untuk menjaga performa, keamanan
            validasi data, dan kemudahan pemeliharaan jangka panjang.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {TECH_GROUPS.map((group) => (
            <Card
              key={group.id}
              padding="sm"
              className="space-y-4 md:col-span-3 lg:col-span-3"
            >
              <h3 className="text-base font-bold text-foreground">
                {group.label}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        </FadeInSection>
      </section>

      <section aria-labelledby="services-cta-heading">
        <Card className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <h2
              id="services-cta-heading"
              className="text-2xl font-bold tracking-tight text-foreground"
            >
              Ingin memetakan cakupan dan anggaran proyek Anda?
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Gunakan kalkulator estimasi awal atau diskusikan kebutuhan spesifik
              lewat formulir brief.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/estimate"
              className={buttonVariants({ variant: "primary", size: "lg" })}
            >
              Hitung Estimasi
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              Isi Brief Proyek
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}
