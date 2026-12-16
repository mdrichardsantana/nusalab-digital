"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  CASE_STUDY_CATEGORY_LABELS,
  CASE_STUDY_FILTERS,
  filterCaseStudies,
  type CaseStudyFilterId,
} from "@/content/case-studies";
import { parseWorkCategoryParam } from "@/lib/schemas";
import { CaseStudyPreview } from "@/components/work/CaseStudyVisuals";
import { buttonVariants } from "@/components/ui/Button";

export interface CaseStudyFilterGridProps {
  readonly initialFilter: CaseStudyFilterId;
}

export function CaseStudyFilterGrid({
  initialFilter,
}: CaseStudyFilterGridProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categoryParam = searchParams.get("category");
  const activeFilter: CaseStudyFilterId =
    categoryParam !== null
      ? parseWorkCategoryParam({ category: categoryParam })
      : initialFilter;

  const filteredStudies = filterCaseStudies(activeFilter);

  function handleSelectFilter(filterId: CaseStudyFilterId) {
    const nextUrl =
      filterId === "all" ? "/work" : `/work?category=${filterId}`;
    router.push(nextUrl, { scroll: false });
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-8">
        <div
          role="group"
          aria-label="Filter kategori studi kasus"
          className="flex flex-wrap gap-2"
        >
          {CASE_STUDY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectFilter(filter.id)}
                className={buttonVariants({
                  variant: isActive ? "primary" : "secondary",
                  size: "md",
                })}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-6 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredStudies.map((study) => (
              <motion.article
                key={study.slug}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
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
                    <h2 className="text-xl font-bold tracking-tight text-foreground">
                      {study.title}
                    </h2>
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
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
