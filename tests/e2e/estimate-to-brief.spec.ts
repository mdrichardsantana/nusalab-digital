import { expect, test } from "@playwright/test";

const VALID_DESCRIPTION =
  "Kami ingin membangun toko online dengan katalog produk lokal, checkout otomatis, dan tampilan yang nyaman di mobile.";

test.describe("Alur Estimasi ke Brief", () => {
  test("mengirim pilihan kalkulator ke brief, menghitung ulang, dan selesai dalam mode demo", async ({
    page,
  }) => {
    await page.goto("/estimate");

    await page.getByLabel(/E-Commerce/).check();
    await page.getByLabel(/Desain UI\/UX/).check();
    await page.getByLabel(/Multi-bahasa/).check();

    const paymentCheckbox = page.getByLabel(/Payment Gateway/);
    await expect(paymentCheckbox).toBeChecked();
    await expect(paymentCheckbox).toBeDisabled();
    await expect(page.getByText("Termasuk")).toBeVisible();

    await expect(page.getByText("Rp32–68 juta")).toBeVisible();
    await expect(page.getByText("8–13 minggu")).toBeVisible();

    await page.getByRole("link", { name: "Kirim ke Brief" }).click();

    await expect(page).toHaveURL(
      /\/contact\?type=ecommerce&features=uiux%2Cmultilang|\/contact\?type=ecommerce&features=uiux,multilang/,
    );
    await expect(page.getByText("Rp32–68 juta")).toBeVisible();
    await expect(page.getByText("8–13 minggu")).toBeVisible();

    await page.getByLabel(/Nama lengkap/).fill("Sinta Wijaya");
    await page.getByLabel(/Email/).fill("sinta@contoh.id");
    await page.getByRole("button", { name: "Lanjut ke Proyek" }).click();

    await expect(
      page.getByRole("radio", { name: /E-Commerce/ }),
    ).toBeChecked();
    await expect(page.getByLabel(/Desain UI\/UX/)).toBeChecked();
    await expect(page.getByLabel(/Multi-bahasa/)).toBeChecked();
    await expect(page.getByLabel(/Payment Gateway/)).toBeDisabled();

    await page.getByLabel(/Target mulai/).selectOption("1-bulan");
    await page.getByRole("button", { name: "Lanjut ke Detail" }).click();

    await page.getByLabel(/Deskripsi kebutuhan/).fill(VALID_DESCRIPTION);
    await page.getByLabel(/Saya menyetujui pemrosesan data/).check();
    await page.getByRole("button", { name: "Kirim Brief" }).click();

    await expect(
      page.getByText("Mode Demo Aktif", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText(/tidak benar-benar terkirim/i)).toBeVisible();
  });

  test("mengabaikan parameter URL ngawur tanpa error dan menghitung ulang parameter valid", async ({
    page,
  }) => {
    await page.goto(
      "/contact?type=ngawur&features=tidak-ada,uiux,xyz&price=999",
    );

    await expect(
      page.getByRole("heading", { name: "Kirim Brief Proyek" }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Pilih jenis proyek pada Langkah 2 untuk melihat kisaran biaya dan durasi pengerjaan.",
      ),
    ).toBeVisible();

    await page.goto(
      "/contact?type=company-profile&features=ngawur,cms,seo&harga=1",
    );
    await expect(page.getByText("Rp13–27 juta")).toBeVisible();
    await expect(page.getByText("3–6 minggu")).toBeVisible();
  });

  test("menolak input tidak valid di setiap langkah dan mempertahankan isian saat klik Kembali", async ({
    page,
  }) => {
    await page.goto("/contact");

    await page.getByLabel(/Nama lengkap/).fill("A");
    await page.getByLabel(/Email/).fill("bukan-email");
    await page.getByRole("button", { name: "Lanjut ke Proyek" }).click();

    await expect(page.getByText("Nama minimal 2 karakter.")).toBeVisible();
    await expect(page.getByText("Format email tidak valid.")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "1. Informasi Kontak" }),
    ).toBeVisible();

    await page.getByLabel(/Nama lengkap/).fill("Bima Nugraha");
    await page.getByLabel(/Email/).fill("bima@contoh.id");
    await page.getByLabel(/Perusahaan \/ Brand/).fill("Karya Nusantara");
    await page.getByLabel(/WhatsApp/).fill("08123456789");
    await page.getByRole("button", { name: "Lanjut ke Proyek" }).click();

    await page.getByRole("button", { name: "Lanjut ke Detail" }).click();
    await expect(page.getByText("Pilih salah satu jenis proyek.")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "2. Ruang Lingkup Proyek" }),
    ).toBeVisible();

    await page.getByRole("radio", { name: /Company Profile/ }).check();
    await page.getByLabel(/CMS/).check();
    await page.getByLabel(/Target mulai/).selectOption("segera");
    await page.getByRole("button", { name: "Lanjut ke Detail" }).click();

    await page.getByLabel(/Deskripsi kebutuhan/).fill("Terlalu pendek");
    await page.getByRole("button", { name: "Kirim Brief" }).click();

    await expect(
      page.getByText("Deskripsi kebutuhan minimal 30 karakter."),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Anda wajib menyetujui pemrosesan data untuk mengirim brief.",
      ),
    ).toBeVisible();

    await page.getByLabel(/Deskripsi kebutuhan/).fill(VALID_DESCRIPTION);
    await page.getByRole("button", { name: "Kembali" }).click();
    await expect(
      page.getByRole("radio", { name: /Company Profile/ }),
    ).toBeChecked();
    await expect(page.getByLabel(/CMS/)).toBeChecked();
    await expect(page.getByLabel(/Target mulai/)).toHaveValue("segera");

    await page.getByRole("button", { name: "Kembali" }).click();
    await expect(page.getByLabel(/Nama lengkap/)).toHaveValue("Bima Nugraha");
    await expect(page.getByLabel(/Email/)).toHaveValue("bima@contoh.id");
    await expect(page.getByLabel(/Perusahaan \/ Brand/)).toHaveValue(
      "Karya Nusantara",
    );
    await expect(page.getByLabel(/WhatsApp/)).toHaveValue("08123456789");

    await page.getByRole("button", { name: "Lanjut ke Proyek" }).click();
    await page.getByRole("button", { name: "Lanjut ke Detail" }).click();
    await expect(page.getByLabel(/Deskripsi kebutuhan/)).toHaveValue(
      VALID_DESCRIPTION,
    );
  });

  test("menangani pengiriman gagal tanpa menghapus isian dan dapat dicoba ulang", async ({
    page,
  }) => {
    await page.goto("/contact?type=company-profile&features=seo");

    await page.getByLabel(/Nama lengkap/).fill("Rina Kusuma");
    await page.getByLabel(/Email/).fill("rina@contoh.id");
    await page.getByRole("button", { name: "Lanjut ke Proyek" }).click();
    await page.getByRole("button", { name: "Lanjut ke Detail" }).click();

    await page.getByLabel(/Deskripsi kebutuhan/).fill(VALID_DESCRIPTION);
    await page.getByLabel(/Saya menyetujui pemrosesan data/).check();

    await page.route("**/contact*", async (route) => {
      if (route.request().method() === "POST") {
        await route.fulfill({
          status: 500,
          contentType: "text/plain",
          body: "Simulated server failure",
        });
        return;
      }
      await route.continue();
    });

    await page.getByRole("button", { name: "Kirim Brief" }).click();

    await expect(page.getByText("Pengiriman gagal")).toBeVisible();
    await expect(page.getByLabel(/Deskripsi kebutuhan/)).toHaveValue(
      VALID_DESCRIPTION,
    );
    await expect(
      page.getByLabel(/Saya menyetujui pemrosesan data/),
    ).toBeChecked();

    await page.unroute("**/contact*");
    await page.getByRole("button", { name: "Kirim Brief" }).click();

    await expect(
      page.getByText("Mode Demo Aktif", { exact: true }),
    ).toBeVisible();
  });

  test("tampilan /estimate dan /contact rapi tanpa overflow horizontal pada 360px, 768px, dan 1280px", async ({
    page,
  }) => {
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });

      await page.goto("/estimate");
      const estimateOverflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      );
      expect(estimateOverflow).toBe(false);

      await page.goto("/contact?type=ecommerce&features=uiux");
      const contactOverflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      );
      expect(contactOverflow).toBe(false);
    }
  });
});
