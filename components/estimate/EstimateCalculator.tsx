"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ADDON_FEATURES,
  PROJECT_TYPES,
  type AddonFeatureId,
  type ProjectTypeId,
} from "@/content/pricing";
import {
  buildBriefUrl,
  calculateEstimate,
  formatDurationRangeWeeks,
  formatPriceRangeMillion,
  getFeatureStates,
  toggleUserFeature,
} from "@/lib/estimate";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";

export function EstimateCalculator() {
  const [selectedProjectType, setSelectedProjectType] =
    useState<ProjectTypeId | null>(null);
  const [userSelectedFeatures, setUserSelectedFeatures] = useState<
    AddonFeatureId[]
  >([]);

  const estimate = calculateEstimate(selectedProjectType, userSelectedFeatures);
  const featureStates = getFeatureStates(
    selectedProjectType,
    userSelectedFeatures,
  );
  const featureStateMap = new Map(
    featureStates.map((state) => [state.id, state]),
  );

  const selectedProjectMeta = selectedProjectType
    ? PROJECT_TYPES.find((item) => item.id === selectedProjectType) ?? null
    : null;

  const briefUrl = selectedProjectType
    ? buildBriefUrl(selectedProjectType, userSelectedFeatures)
    : null;

  function handleReset() {
    setSelectedProjectType(null);
    setUserSelectedFeatures([]);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <div className="space-y-10 lg:col-span-7">
        <fieldset className="space-y-4">
          <legend className="text-lg font-semibold text-foreground">
            1. Pilih jenis proyek
          </legend>

          <div className="grid grid-cols-1 gap-3">
            {PROJECT_TYPES.map((project) => {
              const isSelected = selectedProjectType === project.id;
              return (
                <label
                  key={project.id}
                  className={[
                    "flex min-h-11 flex-col justify-between gap-3 rounded-3xl border p-5 transition-colors duration-150 sm:flex-row sm:items-center",
                    isSelected
                      ? "border-accent bg-accent/5"
                      : "border-border bg-background hover:border-foreground/40",
                  ].join(" ")}
                >
                  <span className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="project-type"
                      value={project.id}
                      checked={isSelected}
                      onChange={() => setSelectedProjectType(project.id)}
                      className="mt-1 h-5 w-5 shrink-0 accent-accent"
                    />
                    <span className="space-y-1">
                      <span className="block text-base font-semibold text-foreground">
                        {project.label}
                      </span>
                      <span className="block text-sm leading-relaxed text-muted">
                        {project.description}
                      </span>
                    </span>
                  </span>

                  <span className="shrink-0 pl-8 text-left sm:pl-4 sm:text-right">
                    <span className="block text-sm font-semibold text-foreground">
                      {formatPriceRangeMillion(project.priceMillion)}
                    </span>
                    <span className="block text-xs text-muted">
                      {formatDurationRangeWeeks(project.durationWeeks)}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="text-lg font-semibold text-foreground">
            2. Pilih fitur tambahan (opsional)
          </legend>

          <Card padding="none" className="divide-y divide-border">
            {ADDON_FEATURES.map((feature) => {
              const state = featureStateMap.get(feature.id) ?? {
                id: feature.id,
                checked: false,
                locked: false,
                included: false,
              };

              return (
                <div
                  key={feature.id}
                  className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6"
                >
                  <div className="min-w-0 flex-1">
                    <Checkbox
                      label={feature.label}
                      description={feature.description}
                      checked={state.checked}
                      disabled={state.locked}
                      onChange={() =>
                        setUserSelectedFeatures((prev) =>
                          toggleUserFeature(
                            selectedProjectType,
                            prev,
                            feature.id,
                          ),
                        )
                      }
                    />
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-3 pl-14 sm:flex-col sm:items-end sm:justify-center sm:gap-0.5 sm:pl-0">
                    {state.included ? (
                      <>
                        <span className="inline-flex items-center rounded-md border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
                          Termasuk
                        </span>
                        <span className="text-xs text-muted">
                          Tanpa biaya tambahan
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-sm font-semibold text-foreground">
                          {formatPriceRangeMillion(feature.priceMillion)}
                        </span>
                        <span className="text-xs text-muted">
                          +{formatDurationRangeWeeks(feature.durationWeeks)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </Card>
        </fieldset>
      </div>

      <aside className="sticky bottom-3 z-30 lg:sticky lg:top-24 lg:bottom-auto lg:col-span-5">
        <Card
          padding="none"
          className="p-4 shadow-md sm:p-6 lg:p-8 lg:shadow-xs"
        >
          <div aria-live="polite" aria-atomic="true" className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-accent">
                  Ringkasan Estimasi
                </p>
                {selectedProjectMeta ? (
                  <p className="mt-1 text-sm font-medium text-muted">
                    {selectedProjectMeta.label}
                  </p>
                ) : null}
              </div>

              {selectedProjectType || userSelectedFeatures.length > 0 ? (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-xs font-semibold text-muted transition-colors duration-150 hover:bg-foreground/5 hover:text-foreground"
                >
                  Reset
                </button>
              ) : null}
            </div>

            {estimate ? (
              <div className="grid grid-cols-2 gap-4 border-y border-border py-3 sm:py-4">
                <div>
                  <p className="text-xs text-muted">Kisaran biaya</p>
                  <p className="mt-0.5 text-lg font-bold text-foreground sm:text-2xl">
                    {formatPriceRangeMillion(estimate.priceMillion)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Perkiraan durasi</p>
                  <p className="mt-0.5 text-lg font-bold text-foreground sm:text-2xl">
                    {formatDurationRangeWeeks(estimate.durationWeeks)}
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-foreground/5 p-4">
                <p className="text-sm leading-relaxed text-foreground">
                  Pilih salah satu jenis proyek untuk melihat kisaran biaya dan
                  durasi pengerjaan.
                </p>
              </div>
            )}

            {estimate ? (
              <div className="hidden space-y-2 sm:block">
                <p className="text-xs font-medium text-muted">
                  Fitur terpilih ({estimate.effectiveFeatures.length})
                </p>
                {estimate.effectiveFeatures.length > 0 ? (
                  <ul className="flex flex-wrap gap-2">
                    {estimate.effectiveFeatures.map((featureId) => {
                      const meta = ADDON_FEATURES.find(
                        (item) => item.id === featureId,
                      );
                      if (!meta) {
                        return null;
                      }
                      return (
                        <li
                          key={featureId}
                          className="rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground"
                        >
                          {meta.label}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-xs text-muted">
                    Belum ada fitur tambahan yang dipilih.
                  </p>
                )}
              </div>
            ) : null}
          </div>

          <div className="mt-4 space-y-3 sm:mt-6">
            {briefUrl ? (
              <Link
                href={briefUrl}
                className={buttonVariants({
                  variant: "primary",
                  size: "lg",
                  className: "w-full",
                })}
              >
                Kirim ke Brief
              </Link>
            ) : (
              <Button disabled size="lg" className="w-full">
                Kirim ke Brief
              </Button>
            )}

            <p className="text-center text-xs text-muted">
              Estimasi awal, bukan penawaran resmi.
            </p>
          </div>
        </Card>
      </aside>
    </div>
  );
}
