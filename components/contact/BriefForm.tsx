"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ADDON_FEATURES,
  PROJECT_TYPES,
  type AddonFeatureId,
  type ProjectTypeId,
} from "@/content/pricing";
import {
  calculateEstimate,
  formatDurationRangeWeeks,
  formatPriceRangeMillion,
  getFeatureStates,
  toggleUserFeature,
} from "@/lib/estimate";
import {
  briefFormSchema,
  TARGET_START_OPTIONS,
  type BriefFormInput,
  type BriefFormValues,
} from "@/lib/schemas";
import {
  submitBriefAction,
  type SubmitBriefResult,
} from "@/app/contact/actions";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";

export interface BriefFormProps {
  initialProjectType: ProjectTypeId | null;
  initialFeatures: AddonFeatureId[];
}

type StepNumber = 1 | 2 | 3;

const STEPS: readonly { number: StepNumber; title: string }[] = [
  { number: 1, title: "Kontak" },
  { number: 2, title: "Proyek" },
  { number: 3, title: "Detail" },
];

const STEP_FIELDS: Record<StepNumber, (keyof BriefFormInput)[]> = {
  1: ["name", "email", "company", "whatsapp"],
  2: ["projectType", "features", "targetStart"],
  3: ["description", "consent"],
};

export function BriefForm({
  initialProjectType,
  initialFeatures,
}: BriefFormProps) {
  const [currentStep, setCurrentStep] = useState<StepNumber>(1);
  const [submitResult, setSubmitResult] = useState<SubmitBriefResult | null>(
    null,
  );

  const {
    register,
    control,
    handleSubmit,
    trigger,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BriefFormInput, unknown, BriefFormValues>({
    resolver: zodResolver(briefFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      company: "",
      whatsapp: "",
      projectType: initialProjectType ?? "",
      features: initialFeatures,
      targetStart: "",
      description: "",
      consent: false,
      website: "",
    },
  });

  const watchedProjectType = useWatch({ control, name: "projectType" });
  const watchedFeatures = useWatch({ control, name: "features" });
  const watchedDescription = useWatch({ control, name: "description" });

  const activeProjectType: ProjectTypeId | null =
    watchedProjectType === "" ? null : watchedProjectType;

  // Derived estimate calculated directly during render per domain rules.
  const estimate = calculateEstimate(activeProjectType, watchedFeatures);
  const featureStates = getFeatureStates(activeProjectType, watchedFeatures);
  const featureStateMap = new Map(
    featureStates.map((state) => [state.id, state]),
  );

  const selectedProjectMeta = activeProjectType
    ? PROJECT_TYPES.find((item) => item.id === activeProjectType) ?? null
    : null;

  async function handleNextStep() {
    const isStepValid = await trigger(STEP_FIELDS[currentStep]);
    if (!isStepValid) {
      return;
    }

    if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3);
    }
  }

  function handlePreviousStep() {
    setSubmitResult(null);
    if (currentStep === 3) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(1);
    }
  }

  async function onSubmit(values: BriefFormValues) {
    setSubmitResult(null);

    try {
      const result = await submitBriefAction(values);

      if (!result.ok && result.fieldErrors) {
        for (const [field, message] of Object.entries(result.fieldErrors)) {
          if (message) {
            setError(field as keyof BriefFormInput, { message });
          }
        }
      }

      setSubmitResult(result);
    } catch {
      setSubmitResult({
        ok: false,
        mode: "demo",
        message:
          "Pengiriman brief gagal karena gangguan koneksi atau server. Isian Anda tetap tersimpan dan dapat dicoba kembali.",
      });
    }
  }

  function handleStartNewBrief() {
    reset({
      name: "",
      email: "",
      company: "",
      whatsapp: "",
      projectType: initialProjectType ?? "",
      features: initialFeatures,
      targetStart: "",
      description: "",
      consent: false,
      website: "",
    });
    setCurrentStep(1);
    setSubmitResult(null);
  }

  if (submitResult?.ok) {
    return (
      <Card className="max-w-2xl space-y-5">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-accent">
            {submitResult.mode === "demo"
              ? "Mode Demo Aktif"
              : "Brief Terkirim"}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Terima kasih, brief Anda telah diproses
          </h2>
          <p
            role="status"
            aria-live="polite"
            className="text-base leading-relaxed text-muted"
          >
            {submitResult.message}
          </p>
        </div>

        {estimate && selectedProjectMeta ? (
          <div className="rounded-2xl border border-border bg-foreground/5 p-4 text-sm">
            <p className="font-semibold text-foreground">
              Ringkasan proyek: {selectedProjectMeta.label}
            </p>
            <p className="mt-1 text-muted">
              Estimasi awal: {formatPriceRangeMillion(estimate.priceMillion)} (
              {formatDurationRangeWeeks(estimate.durationWeeks)})
            </p>
          </div>
        ) : null}

        <div className="pt-2">
          <Button variant="secondary" onClick={handleStartNewBrief}>
            Isi brief baru
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <div className="space-y-6 lg:col-span-7">
        <nav aria-label="Progres formulir brief">
          <ol className="grid grid-cols-3 gap-2 sm:gap-3">
            {STEPS.map((step) => {
              const isCurrent = currentStep === step.number;
              const isDone = currentStep > step.number;

              return (
                <li
                  key={step.number}
                  aria-current={isCurrent ? "step" : undefined}
                  className={[
                    "rounded-2xl border px-3 py-2.5 text-sm transition-colors duration-150 sm:px-4",
                    isCurrent
                      ? "border-accent bg-accent/5 text-foreground"
                      : isDone
                        ? "border-foreground/30 bg-background text-foreground"
                        : "border-border bg-background text-muted",
                  ].join(" ")}
                >
                  <span className="block text-xs font-semibold text-accent">
                    Langkah {step.number}
                  </span>
                  <span className="font-medium">{step.title}</span>
                </li>
              );
            })}
          </ol>
        </nav>

        <Card>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-6"
          >
            {/* Honeypot input kept hidden from visual and keyboard navigation */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register("website")}
              />
            </div>

            {currentStep === 1 ? (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-xl font-semibold text-foreground">
                    1. Informasi Kontak
                  </h2>
                  <p className="text-sm text-muted">
                    Isi kontak yang dapat dihubungi untuk membahas ringkasan
                    proyek Anda.
                  </p>
                </div>

                <Input
                  label="Nama lengkap"
                  required
                  placeholder="Nama Anda"
                  error={errors.name?.message}
                  {...register("name")}
                />

                <Input
                  label="Email"
                  type="email"
                  required
                  placeholder="nama@perusahaan.com"
                  error={errors.email?.message}
                  {...register("email")}
                />

                <Input
                  label="Perusahaan / Brand (opsional)"
                  placeholder="Nama usaha atau organisasi"
                  error={errors.company?.message}
                  {...register("company")}
                />

                <Input
                  label="WhatsApp (opsional)"
                  type="tel"
                  placeholder="08xxxxxxxxxx"
                  error={errors.whatsapp?.message}
                  {...register("whatsapp")}
                />

                <div className="flex justify-end pt-2">
                  <Button type="button" size="lg" onClick={handleNextStep}>
                    Lanjut ke Proyek
                  </Button>
                </div>
              </div>
            ) : null}

            {currentStep === 2 ? (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h2 className="text-xl font-semibold text-foreground">
                    2. Ruang Lingkup Proyek
                  </h2>
                  <p className="text-sm text-muted">
                    Sesuaikan jenis proyek, fitur tambahan, dan perkiraan waktu
                    mulai.
                  </p>
                </div>

                <fieldset className="space-y-3">
                  <legend className="text-sm font-medium text-foreground">
                    Jenis proyek{" "}
                    <span className="text-accent" aria-hidden="true">
                      *
                    </span>
                  </legend>

                  <div className="grid grid-cols-1 gap-3">
                    {PROJECT_TYPES.map((project) => {
                      const isSelected = watchedProjectType === project.id;
                      return (
                        <label
                          key={project.id}
                          className={[
                            "flex min-h-11 flex-col justify-between gap-2 rounded-2xl border p-4 transition-colors duration-150 sm:flex-row sm:items-center",
                            isSelected
                              ? "border-accent bg-accent/5"
                              : "border-border bg-background hover:border-foreground/40",
                          ].join(" ")}
                        >
                          <span className="flex items-start gap-3">
                            <input
                              type="radio"
                              value={project.id}
                              checked={isSelected}
                              onChange={() =>
                                setValue("projectType", project.id, {
                                  shouldValidate: true,
                                  shouldDirty: true,
                                })
                              }
                              className="mt-1 h-5 w-5 shrink-0 accent-accent"
                            />
                            <span>
                              <span className="block text-sm font-semibold text-foreground">
                                {project.label}
                              </span>
                              <span className="block text-xs text-muted">
                                {project.description}
                              </span>
                            </span>
                          </span>
                          <span className="shrink-0 pl-8 text-left sm:pl-3 sm:text-right">
                            <span className="block text-xs font-semibold text-foreground">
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

                  {errors.projectType?.message ? (
                    <p role="alert" className="text-xs font-medium text-foreground">
                      {errors.projectType.message}
                    </p>
                  ) : null}
                </fieldset>

                <fieldset className="space-y-3">
                  <legend className="text-sm font-medium text-foreground">
                    Fitur tambahan (opsional)
                  </legend>

                  <div className="divide-y divide-border rounded-2xl border border-border">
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
                          className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 flex-1">
                            <Checkbox
                              label={feature.label}
                              checked={state.checked}
                              disabled={state.locked}
                              onChange={() =>
                                setValue(
                                  "features",
                                  toggleUserFeature(
                                    activeProjectType,
                                    watchedFeatures,
                                    feature.id,
                                  ),
                                  { shouldDirty: true },
                                )
                              }
                            />
                          </div>

                          <div className="pl-14 text-xs sm:pl-0 sm:text-right">
                            {state.included ? (
                              <span className="inline-flex items-center rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 font-semibold text-accent">
                                Termasuk
                              </span>
                            ) : (
                              <span className="font-medium text-muted">
                                {formatPriceRangeMillion(feature.priceMillion)}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="targetStart"
                    className="text-sm font-medium text-foreground"
                  >
                    Target mulai (opsional)
                  </label>
                  <select
                    id="targetStart"
                    className="min-h-11 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors duration-150 hover:border-foreground/40 focus:border-accent"
                    {...register("targetStart")}
                  >
                    {TARGET_START_OPTIONS.map((option) => (
                      <option key={option.value || "empty"} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    onClick={handlePreviousStep}
                  >
                    Kembali
                  </Button>
                  <Button type="button" size="lg" onClick={handleNextStep}>
                    Lanjut ke Detail
                  </Button>
                </div>
              </div>
            ) : null}

            {currentStep === 3 ? (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-xl font-semibold text-foreground">
                    3. Detail Kebutuhan
                  </h2>
                  <p className="text-sm text-muted">
                    Jelaskan tujuan proyek, fitur utama, atau kendala yang ingin
                    diselesaikan.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="description"
                    className="text-sm font-medium text-foreground"
                  >
                    Deskripsi kebutuhan{" "}
                    <span className="text-accent" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    id="description"
                    rows={5}
                    required
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description
                        ? "description-error description-hint"
                        : "description-hint"
                    }
                    placeholder="Tuliskan konteks bisnis, target pengguna, dan hasil yang diharapkan (minimal 30 karakter)..."
                    className={[
                      "w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted transition-colors duration-150",
                      errors.description
                        ? "border-foreground ring-1 ring-foreground"
                        : "border-border hover:border-foreground/40 focus:border-accent",
                    ].join(" ")}
                    {...register("description")}
                  />

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span id="description-hint" className="text-muted">
                      Minimal 30 karakter, maksimal 2000 karakter.
                    </span>
                    <span className="font-medium text-muted">
                      {watchedDescription.trim().length}/2000
                    </span>
                  </div>

                  {errors.description?.message ? (
                    <p
                      id="description-error"
                      role="alert"
                      className="text-xs font-medium text-foreground"
                    >
                      {errors.description.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Checkbox
                    label="Saya menyetujui pemrosesan data pada formulir ini untuk keperluan tinjauan brief."
                    aria-invalid={Boolean(errors.consent)}
                    {...register("consent")}
                  />
                  {errors.consent?.message ? (
                    <p role="alert" className="text-xs font-medium text-foreground">
                      {errors.consent.message}
                    </p>
                  ) : null}
                </div>

                {submitResult && !submitResult.ok ? (
                  <div
                    role="alert"
                    className="rounded-2xl border border-foreground bg-foreground/5 p-4 text-sm text-foreground"
                  >
                    <p className="font-semibold">Pengiriman gagal</p>
                    <p className="mt-1 text-muted">{submitResult.message}</p>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    onClick={handlePreviousStep}
                    disabled={isSubmitting}
                  >
                    Kembali
                  </Button>
                  <Button type="submit" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Mengirim brief..." : "Kirim Brief"}
                  </Button>
                </div>
              </div>
            ) : null}
          </form>
        </Card>
      </div>

      <aside className="lg:sticky lg:top-24 lg:col-span-5">
        <Card className="space-y-4">
          <div aria-live="polite" aria-atomic="true" className="space-y-4">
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

            {estimate ? (
              <div className="grid grid-cols-2 gap-4 border-y border-border py-4">
                <div>
                  <p className="text-xs text-muted">Kisaran biaya</p>
                  <p className="mt-0.5 text-xl font-bold text-foreground sm:text-2xl">
                    {formatPriceRangeMillion(estimate.priceMillion)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Perkiraan durasi</p>
                  <p className="mt-0.5 text-xl font-bold text-foreground sm:text-2xl">
                    {formatDurationRangeWeeks(estimate.durationWeeks)}
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-foreground/5 p-4">
                <p className="text-sm leading-relaxed text-foreground">
                  Pilih jenis proyek pada Langkah 2 untuk melihat kisaran biaya
                  dan durasi pengerjaan.
                </p>
              </div>
            )}

            {estimate ? (
              <div className="space-y-2">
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

          <p className="text-xs text-muted">
            Estimasi awal, bukan penawaran resmi.
          </p>
        </Card>
      </aside>
    </div>
  );
}
