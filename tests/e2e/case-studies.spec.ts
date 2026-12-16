import { expect, test } from "@playwright/test";

test.describe("Studi Kasus (/work dan /work/[slug])", () => {
  test("filter tersimpan di URL, bertahan setelah refresh, dan tombol Back berfungsi", async ({
    page,
  }) => {
    await page.goto("/work");

    await expect(
      page.getByRole("heading", { name: /DompetKita/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /KirimCepat/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Tenun Senja/ }),
    ).toBeVisible();

    await page.getByRole("button", { name: "E-commerce" }).click();
    await expect(page).toHaveURL(/\/work\?category=ecommerce/);

    await expect(
      page.getByRole("heading", { name: /Tenun Senja/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /DompetKita/ }),
    ).toHaveCount(0);

    await page.reload();
    await expect(page).toHaveURL(/\/work\?category=ecommerce/);
    await expect(
      page.getByRole("button", { name: "E-commerce" }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByRole("heading", { name: /Tenun Senja/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /DompetKita/ }),
    ).toHaveCount(0);

    await page.goBack();
    await expect(page).toHaveURL(/\/work$/);
    await expect(
      page.getByRole("heading", { name: /DompetKita/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /KirimCepat/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Tenun Senja/ }),
    ).toBeVisible();
  });

  test("mengabaikan parameter category tidak valid dan membuka halaman detail dengan slider before-after serta grafik", async ({
    page,
  }) => {
    await page.goto("/work?category=tidak-valid");
    await expect(
      page.getByRole("button", { name: "Semua" }),
    ).toHaveAttribute("aria-pressed", "true");

    await page.getByRole("link", { name: "Lihat detail Tenun Senja" }).click();
    await expect(page).toHaveURL(/\/work\/tenun-senja/);

    await expect(
      page.getByText("Penjualan bergantung pada DM media sosial"),
    ).toBeVisible();
    await expect(
      page.getByText("Toko online, pembayaran otomatis, identitas visual"),
    ).toBeVisible();
    await expect(page.getByText("1,2%")).toBeVisible();
    await expect(page.getByText("1,7% (naik ±42%)")).toBeVisible();
    await expect(page.getByText("5,4 detik")).toBeVisible();
    await expect(page.getByText("1,8 detik")).toBeVisible();

    const slider = page.getByLabel(/Posisi slider perbandingan Tenun Senja/);
    await expect(slider).toHaveValue("50");
    await slider.focus();
    await slider.press("ArrowRight");
    await expect(slider).toHaveValue("51");
    await expect(
      page.getByText("Kiri: Sesudah redesign (51%)"),
    ).toBeVisible();
  });

  test("tampilan /work dan /work/[slug] bebas overflow pada 360px, 768px, dan 1280px", async ({
    page,
  }) => {
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });

      await page.goto("/work");
      const workOverflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      );
      expect(workOverflow).toBe(false);

      await page.goto("/work/dompetkita");
      const detailOverflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      );
      expect(detailOverflow).toBe(false);
    }
  });
});
