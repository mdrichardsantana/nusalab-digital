import { describe, expect, it } from "vitest";
import {
  buildBriefUrl,
  calculateEstimate,
  formatDurationRangeWeeks,
  formatPriceRangeMillion,
  getFeatureStates,
  toggleUserFeature,
} from "@/lib/estimate";
import type { AddonFeatureId } from "@/content/pricing";

describe("PRD 6.4 estimate examples", () => {
  it("calculates Company Profile without features", () => {
    const result = calculateEstimate("company-profile", []);

    expect(result).not.toBeNull();
    expect(result?.priceMillion).toEqual({ min: 8, max: 15 });
    expect(result?.durationWeeks).toEqual({ min: 2, max: 4 });
    expect(formatPriceRangeMillion(result!.priceMillion)).toBe("Rp8–15 juta");
    expect(formatDurationRangeWeeks(result!.durationWeeks)).toBe("2–4 minggu");
  });

  it("calculates Company Profile + CMS + SEO", () => {
    const result = calculateEstimate("company-profile", ["cms", "seo"]);

    expect(result).not.toBeNull();
    expect(result?.priceMillion).toEqual({ min: 13, max: 27 });
    expect(result?.durationWeeks).toEqual({ min: 3, max: 6 });
    expect(formatPriceRangeMillion(result!.priceMillion)).toBe("Rp13–27 juta");
    expect(formatDurationRangeWeeks(result!.durationWeeks)).toBe("3–6 minggu");
  });

  it("calculates E-Commerce + UI/UX + Multi-bahasa with Payment Gateway included at no extra cost", () => {
    const result = calculateEstimate("ecommerce", ["uiux", "multilang"]);

    expect(result).not.toBeNull();
    expect(result?.priceMillion).toEqual({ min: 32, max: 68 });
    expect(result?.durationWeeks).toEqual({ min: 8, max: 13 });
    expect(result?.effectiveFeatures).toContain("payment-gateway");
    expect(formatPriceRangeMillion(result!.priceMillion)).toBe("Rp32–68 juta");
    expect(formatDurationRangeWeeks(result!.durationWeeks)).toBe("8–13 minggu");
  });

  it("calculates Custom Web App + all features", () => {
    const allFeatures: AddonFeatureId[] = [
      "uiux",
      "cms",
      "payment-gateway",
      "seo",
      "multilang",
    ];
    const result = calculateEstimate("custom-web-app", allFeatures);

    expect(result).not.toBeNull();
    expect(result?.priceMillion).toEqual({ min: 67, max: 160 });
    expect(result?.durationWeeks).toEqual({ min: 14, max: 23 });
    expect(formatPriceRangeMillion(result!.priceMillion)).toBe("Rp67–160 juta");
    expect(formatDurationRangeWeeks(result!.durationWeeks)).toBe(
      "14–23 minggu",
    );
  });
});

describe("PRD 6.3 Payment Gateway behavior across project types", () => {
  it("marks Payment Gateway as checked, locked, and included on E-Commerce", () => {
    const states = getFeatureStates("ecommerce", []);
    const paymentState = states.find((item) => item.id === "payment-gateway");

    expect(paymentState).toEqual({
      id: "payment-gateway",
      checked: true,
      locked: true,
      included: true,
    });

    const afterToggle = toggleUserFeature("ecommerce", [], "payment-gateway");
    expect(afterToggle).toEqual([]);
  });

  it("does not double-charge Payment Gateway on E-Commerce even if previously selected", () => {
    const result = calculateEstimate("ecommerce", [
      "uiux",
      "payment-gateway",
      "multilang",
    ]);

    expect(result?.priceMillion).toEqual({ min: 32, max: 68 });
    expect(result?.durationWeeks).toEqual({ min: 8, max: 13 });
  });

  it("restores user-checked Payment Gateway when switching away from E-Commerce", () => {
    let userFeatures: AddonFeatureId[] = [];
    userFeatures = toggleUserFeature(
      "company-profile",
      userFeatures,
      "payment-gateway",
    );
    expect(userFeatures).toEqual(["payment-gateway"]);

    // Switching to E-Commerce locks Payment Gateway without erasing user choice.
    const onEcommerce = calculateEstimate("ecommerce", userFeatures);
    expect(onEcommerce?.priceMillion).toEqual({ min: 25, max: 50 });

    const attemptToggleOnEcommerce = toggleUserFeature(
      "ecommerce",
      userFeatures,
      "payment-gateway",
    );
    expect(attemptToggleOnEcommerce).toEqual(["payment-gateway"]);

    // Switching to Custom Web App restores the previously checked Payment Gateway.
    const statesAfterSwitch = getFeatureStates(
      "custom-web-app",
      attemptToggleOnEcommerce,
    );
    expect(
      statesAfterSwitch.find((item) => item.id === "payment-gateway"),
    ).toEqual({
      id: "payment-gateway",
      checked: true,
      locked: false,
      included: false,
    });

    const onCustomApp = calculateEstimate(
      "custom-web-app",
      attemptToggleOnEcommerce,
    );
    expect(onCustomApp?.priceMillion).toEqual({ min: 55, max: 130 });
    expect(onCustomApp?.durationWeeks).toEqual({ min: 11, max: 18 });
  });

  it("restores unchecked Payment Gateway when switching away from E-Commerce if not previously selected", () => {
    const userFeatures: AddonFeatureId[] = ["cms"];

    const ecommerceStates = getFeatureStates("ecommerce", userFeatures);
    expect(
      ecommerceStates.find((item) => item.id === "payment-gateway"),
    ).toEqual({
      id: "payment-gateway",
      checked: true,
      locked: true,
      included: true,
    });

    const customAppStates = getFeatureStates("custom-web-app", userFeatures);
    expect(
      customAppStates.find((item) => item.id === "payment-gateway"),
    ).toEqual({
      id: "payment-gateway",
      checked: false,
      locked: false,
      included: false,
    });

    const onCustomApp = calculateEstimate("custom-web-app", userFeatures);
    expect(onCustomApp?.priceMillion).toEqual({ min: 53, max: 127 });
    expect(onCustomApp?.durationWeeks).toEqual({ min: 11, max: 17 });
  });
});

describe("Pre-selection state and brief URL", () => {
  it("returns null before a project type is selected", () => {
    expect(calculateEstimate(null, ["uiux", "seo"])).toBeNull();
  });

  it("builds brief query URL matching PRD 6.5", () => {
    expect(buildBriefUrl("company-profile", [])).toBe(
      "/contact?type=company-profile",
    );
    expect(buildBriefUrl("ecommerce", ["uiux", "multilang"])).toBe(
      "/contact?type=ecommerce&features=uiux,multilang",
    );
    expect(
      buildBriefUrl("ecommerce", ["uiux", "payment-gateway", "multilang"]),
    ).toBe("/contact?type=ecommerce&features=uiux,multilang");
  });
});
