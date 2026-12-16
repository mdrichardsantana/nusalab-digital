import { expect, test } from "@playwright/test";

test.describe("Beranda, Layanan, dan 404", () => {
  test("headline dan kedua CTA hero terlihat tanpa scroll pada 360x640 dan 1280x720", async ({
    page,
  }) => {
    for (const viewport of [
      { width: 360, height: 640 },
      { width: 1280, height: 720 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto("/");

      const headline = page.getByRole("heading", {
        level: 1,
        name: "Produk digital yang bekerja sekeras bisnis Anda.",
      });
      const primaryCta = page
        .locator("main")
        .getByRole("link", { name: "Hitung Estimasi" })
        .first();
      const secondaryCta = page
        .locator("main")
        .getByRole("link", { name: "Lihat Studi Kasus" })
        .first();

      await expect(headline).toBeVisible();
      await expect(primaryCta).toBeVisible();
      await expect(secondaryCta).toBeVisible();

      for (const locator of [headline, primaryCta, secondaryCta]) {
        const box = await locator.boundingBox();
        expect(box).not.toBeNull();
        expect(box!.y).toBeGreaterThanOrEqual(0);
        expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height);
      }
    }
  });

  test("beranda menampilkan 6 wordmark fiktif, 3 layanan bento, 3 proyek unggulan, dan CTA penutup", async ({
    page,
  }) => {
    await page.goto("/");

    const wordmarks = page.getByRole("img", { name: /Wordmark fiktif/ });
    await expect(wordmarks).toHaveCount(6);

    await expect(
      page.getByRole("heading", { name: "Pengembangan Web", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Desain UI/UX", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Produk Digital", exact: true }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: /DompetKita/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /KirimCepat/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Tenun Senja/ }),
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: "Isi Brief Proyek" }),
    ).toBeVisible();
  });

  test("halaman layanan menampilkan layanan, timeline Discovery hingga Launch, dan teknologi terkelompok", async ({
    page,
  }) => {
    await page.goto("/services");

    await expect(
      page.getByRole("heading", { name: "Layanan dan Cara Kerja" }),
    ).toBeVisible();

    for (const phase of ["Discovery", "Design", "Build", "Launch"]) {
      await expect(
        page.getByRole("heading", { name: phase, exact: true }),
      ).toBeVisible();
    }

    for (const group of ["Frontend", "Backend", "Desain", "Infrastruktur"]) {
      await expect(
        page.getByRole("heading", { name: group, exact: true }),
      ).toBeVisible();
    }
  });

  test("halaman 404 kustom muncul untuk rute tidak dikenal dan memiliki navigasi kembali", async ({
    page,
  }) => {
    const response = await page.goto("/rute-tidak-dikenal");
    expect(response?.status()).toBe(404);

    await expect(
      page.getByRole("heading", { name: "Halaman tidak ditemukan" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Kembali ke Beranda" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("tampilan /, /services, dan 404 bebas overflow pada 360px, 768px, dan 1280px", async ({
    page,
  }) => {
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });

      for (const route of ["/", "/services", "/rute-tidak-dikenal"]) {
        await page.goto(route);
        const hasOverflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth,
        );
        expect(hasOverflow).toBe(false);
      }
    }
  });
});
