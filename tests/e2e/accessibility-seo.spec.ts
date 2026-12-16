import { expect, test } from "@playwright/test";

test.describe("Aksesibilitas, Reduced Motion, dan SEO", () => {
  test("menu mobile dapat dibuka dan ditutup dengan keyboard serta mengembalikan fokus", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto("/");

    const toggleButton = page.getByRole("button", {
      name: "Buka menu navigasi",
    });
    await toggleButton.focus();
    await expect(toggleButton).toBeFocused();
    await expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    await toggleButton.press("Enter");
    await expect(
      page.getByRole("button", { name: "Tutup menu navigasi" }),
    ).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#mobile-navigation")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-navigation")).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Buka menu navigasi" }),
    ).toBeFocused();
  });

  test("semua kontrol form memiliki label aksesibel dan prefers-reduced-motion menjaga visibilitas tanpa hydration error", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "Proyek unggulan" }),
    ).toBeVisible();

    await page.goto("/contact");
    await expect(page.getByLabel(/Nama lengkap/)).toBeVisible();
    await expect(page.getByLabel(/Email/)).toBeVisible();
    await expect(page.getByLabel(/Perusahaan \/ Brand/)).toBeVisible();
    await expect(page.getByLabel(/WhatsApp/)).toBeVisible();
    expect(consoleErrors).toEqual([]);
  });

  test("metadata Open Graph, sitemap.xml, dan robots.txt tersedia", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      /NusaLab Digital/,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /opengraph-image/,
    );

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("/work/dompetkita");
    expect(sitemapText).toContain("/work/kirimcepat");
    expect(sitemapText).toContain("/work/tenun-senja");
    expect(sitemapText).toContain("/estimate");
    expect(sitemapText).toContain("/services");
    expect(sitemapText).toContain("/contact");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Sitemap:");
    expect(robotsText).toContain("/sitemap.xml");
  });
});
