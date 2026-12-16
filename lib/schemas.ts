import { z } from "zod";
import type { AddonFeatureId, ProjectTypeId } from "@/content/pricing";
import type { CaseStudyFilterId } from "@/content/case-studies";

export const PROJECT_TYPE_IDS = [
  "company-profile",
  "ecommerce",
  "custom-web-app",
] as const satisfies readonly ProjectTypeId[];

export const ADDON_FEATURE_IDS = [
  "uiux",
  "cms",
  "payment-gateway",
  "seo",
  "multilang",
] as const satisfies readonly AddonFeatureId[];

export const TARGET_START_OPTIONS = [
  { value: "", label: "Belum ditentukan (opsional)" },
  { value: "segera", label: "Secepatnya (1–2 minggu)" },
  { value: "1-bulan", label: "Dalam 1 bulan" },
  { value: "2-3-bulan", label: "2–3 bulan ke depan" },
  { value: "fleksibel", label: "Fleksibel" },
] as const;

export const projectTypeIdSchema = z.enum(PROJECT_TYPE_IDS, {
  error: "Pilih salah satu jenis proyek.",
});

export const projectTypeFieldSchema = z
  .union([projectTypeIdSchema, z.literal("")])
  .refine((value): value is ProjectTypeId => value !== "", {
    error: "Pilih salah satu jenis proyek.",
  });

export const addonFeatureIdSchema = z.enum(ADDON_FEATURE_IDS);

export const targetStartSchema = z.enum([
  "",
  "segera",
  "1-bulan",
  "2-3-bulan",
  "fleksibel",
]);

export const briefStep1Schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Nama minimal 2 karakter." })
    .max(120, { error: "Nama maksimal 120 karakter." }),
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: "Format email tidak valid." })),
  company: z
    .string()
    .trim()
    .max(120, { error: "Nama perusahaan maksimal 120 karakter." }),
  whatsapp: z
    .string()
    .trim()
    .max(30, { error: "Nomor WhatsApp maksimal 30 karakter." }),
});

export const briefStep2Schema = z.object({
  projectType: projectTypeFieldSchema,
  features: z.array(addonFeatureIdSchema),
  targetStart: targetStartSchema,
});

export const briefStep3Schema = z.object({
  description: z
    .string()
    .trim()
    .min(30, { error: "Deskripsi kebutuhan minimal 30 karakter." })
    .max(2000, { error: "Deskripsi kebutuhan maksimal 2000 karakter." }),
  consent: z.boolean().refine((value) => value === true, {
    error: "Anda wajib menyetujui pemrosesan data untuk mengirim brief.",
  }),
});

export const briefFormSchema = z.object({
  ...briefStep1Schema.shape,
  ...briefStep2Schema.shape,
  ...briefStep3Schema.shape,
  // Honeypot field: real users never see or fill this input.
  website: z.string().max(200),
});

export type BriefFormInput = z.input<typeof briefFormSchema>;
export type BriefFormValues = z.infer<typeof briefFormSchema>;

const rawQueryParamSchema = z.union([z.string(), z.array(z.string())]).optional();

const estimateSearchParamsSchema = z.object({
  type: rawQueryParamSchema,
  features: rawQueryParamSchema,
});

export interface ParsedEstimateQuery {
  readonly projectType: ProjectTypeId | null;
  readonly features: AddonFeatureId[];
}

export function parseEstimateSearchParams(
  rawParams: Record<string, string | string[] | undefined>,
): ParsedEstimateQuery {
  const parsedInput = estimateSearchParamsSchema.safeParse(rawParams);
  if (!parsedInput.success) {
    return { projectType: null, features: [] };
  }

  const rawType = Array.isArray(parsedInput.data.type)
    ? parsedInput.data.type[0]
    : parsedInput.data.type;

  const typeResult = projectTypeIdSchema.safeParse(rawType?.trim());
  const projectType = typeResult.success ? typeResult.data : null;

  const rawFeaturesValue = parsedInput.data.features;
  const rawTokens = (
    Array.isArray(rawFeaturesValue)
      ? rawFeaturesValue
      : rawFeaturesValue
        ? [rawFeaturesValue]
        : []
  )
    .flatMap((entry) => entry.split(","))
    .map((token) => token.trim())
    .filter(Boolean);

  const validSet = new Set<AddonFeatureId>();
  for (const token of rawTokens) {
    const featureResult = addonFeatureIdSchema.safeParse(token);
    if (featureResult.success) {
      validSet.add(featureResult.data);
    }
  }

  const features = ADDON_FEATURE_IDS.filter((id) => validSet.has(id));
  return { projectType, features };
}

export const CASE_STUDY_FILTER_IDS = [
  "all",
  "webapp",
  "ecommerce",
  "branding",
] as const satisfies readonly CaseStudyFilterId[];

export const caseStudyFilterSchema = z.enum(CASE_STUDY_FILTER_IDS);

export function parseWorkCategoryParam(
  rawParams: Record<string, string | string[] | undefined>,
): CaseStudyFilterId {
  const rawCategory = Array.isArray(rawParams.category)
    ? rawParams.category[0]
    : rawParams.category;

  const parsed = caseStudyFilterSchema.safeParse(rawCategory?.trim());
  return parsed.success ? parsed.data : "all";
}
