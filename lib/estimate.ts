import {
  ADDON_FEATURES,
  PROJECT_TYPES,
  type AddonFeatureId,
  type AddonFeaturePricing,
  type EstimateRange,
  type ProjectTypeId,
  type ProjectTypePricing,
} from "@/content/pricing";

export interface FeatureDisplayState {
  readonly id: AddonFeatureId;
  readonly checked: boolean;
  readonly locked: boolean;
  readonly included: boolean;
}

export interface EstimateResult {
  readonly projectType: ProjectTypeId;
  readonly effectiveFeatures: readonly AddonFeatureId[];
  readonly priceMillion: EstimateRange;
  readonly durationWeeks: EstimateRange;
}

const PROJECT_TYPE_MAP: ReadonlyMap<ProjectTypeId, ProjectTypePricing> = new Map(
  PROJECT_TYPES.map((item) => [item.id, item]),
);

const ADDON_FEATURE_MAP: ReadonlyMap<AddonFeatureId, AddonFeaturePricing> =
  new Map(ADDON_FEATURES.map((item) => [item.id, item]));

export function isFeatureIncludedInProject(
  projectType: ProjectTypeId | null,
  featureId: AddonFeatureId,
): boolean {
  return projectType === "ecommerce" && featureId === "payment-gateway";
}

function normalizeUserFeatures(
  userSelectedFeatures: readonly AddonFeatureId[],
): AddonFeatureId[] {
  const selectedSet = new Set(userSelectedFeatures);
  return ADDON_FEATURES.filter((feature) => selectedSet.has(feature.id)).map(
    (feature) => feature.id,
  );
}

export function getFeatureStates(
  projectType: ProjectTypeId | null,
  userSelectedFeatures: readonly AddonFeatureId[],
): FeatureDisplayState[] {
  const selectedSet = new Set(userSelectedFeatures);
  return ADDON_FEATURES.map((feature) => {
    const included = isFeatureIncludedInProject(projectType, feature.id);
    return {
      id: feature.id,
      checked: included || selectedSet.has(feature.id),
      locked: included,
      included,
    };
  });
}

export function toggleUserFeature(
  projectType: ProjectTypeId | null,
  userSelectedFeatures: readonly AddonFeatureId[],
  featureId: AddonFeatureId,
): AddonFeatureId[] {
  // Included features (e.g. Payment Gateway on E-Commerce) cannot be toggled off,
  // preserving the user's prior choice if they switch project types later.
  if (isFeatureIncludedInProject(projectType, featureId)) {
    return normalizeUserFeatures(userSelectedFeatures);
  }

  const normalized = normalizeUserFeatures(userSelectedFeatures);
  if (normalized.includes(featureId)) {
    return normalized.filter((id) => id !== featureId);
  }

  return normalizeUserFeatures([...normalized, featureId]);
}

export function calculateEstimate(
  projectType: ProjectTypeId | null,
  userSelectedFeatures: readonly AddonFeatureId[],
): EstimateResult | null {
  if (!projectType) {
    return null;
  }

  const baseProject = PROJECT_TYPE_MAP.get(projectType);
  if (!baseProject) {
    return null;
  }

  const normalizedUserFeatures = normalizeUserFeatures(userSelectedFeatures);
  const billableFeatures = normalizedUserFeatures.filter(
    (featureId) => !isFeatureIncludedInProject(projectType, featureId),
  );

  let minPrice = baseProject.priceMillion.min;
  let maxPrice = baseProject.priceMillion.max;
  let minWeeks = baseProject.durationWeeks.min;
  let maxWeeks = baseProject.durationWeeks.max;

  for (const featureId of billableFeatures) {
    const feature = ADDON_FEATURE_MAP.get(featureId);
    if (!feature) {
      continue;
    }
    minPrice += feature.priceMillion.min;
    maxPrice += feature.priceMillion.max;
    minWeeks += feature.durationWeeks.min;
    maxWeeks += feature.durationWeeks.max;
  }

  const effectiveFeatures = getFeatureStates(projectType, normalizedUserFeatures)
    .filter((state) => state.checked)
    .map((state) => state.id);

  return {
    projectType,
    effectiveFeatures,
    priceMillion: { min: minPrice, max: maxPrice },
    durationWeeks: { min: minWeeks, max: maxWeeks },
  };
}

export function formatPriceRangeMillion(range: EstimateRange): string {
  return `Rp${range.min}–${range.max} juta`;
}

export function formatDurationRangeWeeks(range: EstimateRange): string {
  return `${range.min}–${range.max} minggu`;
}

export function buildBriefUrl(
  projectType: ProjectTypeId,
  userSelectedFeatures: readonly AddonFeatureId[],
): string {
  const billableFeatures = normalizeUserFeatures(userSelectedFeatures).filter(
    (featureId) => !isFeatureIncludedInProject(projectType, featureId),
  );

  if (billableFeatures.length === 0) {
    return `/contact?type=${projectType}`;
  }

  return `/contact?type=${projectType}&features=${billableFeatures.join(",")}`;
}
