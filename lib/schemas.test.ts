import { describe, expect, it } from "vitest";
import {
  briefFormSchema,
  parseEstimateSearchParams,
  parseWorkCategoryParam,
  type BriefFormValues,
} from "@/lib/schemas";
import { calculateEstimate } from "@/lib/estimate";

const VALID_BRIEF: BriefFormValues = {
  name: "Raka Pratama",
  email: "raka@contoh.id",
  company: "Studio Contoh",
  whatsapp: "081234567890",
  projectType: "ecommerce",
  features: ["uiux", "multilang"],
  targetStart: "1-bulan",
  description:
    "Kami membutuhkan toko online untuk brand lokal dengan katalog 120 produk dan checkout otomatis.",
  consent: true,
  website: "",
};

describe("parseEstimateSearchParams", () => {
  it("parses valid PRD 6.5 query parameters and recalculates estimate", () => {
    const parsed = parseEstimateSearchParams({
      type: "ecommerce",
      features: "uiux,multilang",
    });

    expect(parsed).toEqual({
      projectType: "ecommerce",
      features: ["uiux", "multilang"],
    });

    const estimate = calculateEstimate(parsed.projectType, parsed.features);
    expect(estimate?.priceMillion).toEqual({ min: 32, max: 68 });
    expect(estimate?.durationWeeks).toEqual({ min: 8, max: 13 });
  });

  it("ignores invalid type and invalid features without throwing", () => {
    const parsed = parseEstimateSearchParams({
      type: "ngawur-sekali",
      features: "abc,uiux,xyz,seo,uiux",
      extra: "ignored",
    });

    expect(parsed).toEqual({
      projectType: null,
      features: ["uiux", "seo"],
    });
  });

  it("handles array query parameters gracefully", () => {
    const parsed = parseEstimateSearchParams({
      type: ["company-profile", "ecommerce"],
      features: ["cms", "invalid,seo"],
    });

    expect(parsed).toEqual({
      projectType: "company-profile",
      features: ["cms", "seo"],
    });
  });
});

describe("briefFormSchema", () => {
  it("accepts valid brief submission", () => {
    const result = briefFormSchema.safeParse(VALID_BRIEF);
    expect(result.success).toBe(true);
  });

  it("rejects short name and invalid email", () => {
    const result = briefFormSchema.safeParse({
      ...VALID_BRIEF,
      name: "A",
      email: "bukan-email",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path[0]);
      expect(paths).toContain("name");
      expect(paths).toContain("email");
    }
  });

  it("rejects missing projectType, short description, and unchecked consent", () => {
    const result = briefFormSchema.safeParse({
      ...VALID_BRIEF,
      projectType: "",
      description: "Terlalu pendek",
      consent: false,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path[0]);
      expect(paths).toContain("projectType");
      expect(paths).toContain("description");
      expect(paths).toContain("consent");
    }
  });

  it("rejects description exceeding 2000 characters", () => {
    const result = briefFormSchema.safeParse({
      ...VALID_BRIEF,
      description: "a".repeat(2001),
    });

    expect(result.success).toBe(false);
  });
});

describe("parseWorkCategoryParam", () => {
  it("parses valid category parameters", () => {
    expect(parseWorkCategoryParam({ category: "ecommerce" })).toBe("ecommerce");
    expect(parseWorkCategoryParam({ category: "webapp" })).toBe("webapp");
    expect(parseWorkCategoryParam({ category: "branding" })).toBe("branding");
    expect(parseWorkCategoryParam({ category: "all" })).toBe("all");
  });

  it("falls back to all for missing or invalid category parameters", () => {
    expect(parseWorkCategoryParam({})).toBe("all");
    expect(parseWorkCategoryParam({ category: "ngawur" })).toBe("all");
    expect(parseWorkCategoryParam({ category: ["invalid", "webapp"] })).toBe(
      "all",
    );
  });
});
