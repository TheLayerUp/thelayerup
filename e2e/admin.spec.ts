import { expect, test } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { ADMIN, login } from "./helpers";

test.describe("admin", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, ADMIN.email, ADMIN.password, "/admin");
    await page.waitForURL("**/admin");
  });

  test("dashboard shows KPIs and the revenue chart", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    await expect(page.getByText("Revenue today")).toBeVisible();
    await expect(page.getByText(/Daily revenue · last 14 days/)).toBeVisible();
  });

  test("product form rejects images from unsupported hosts", async ({ page }) => {
    await page.goto("/admin/products/new");
    await page.getByLabel("Name", { exact: true }).fill("Bad Image Product");
    await page.getByLabel("Category").selectOption({ index: 1 });
    await page.getByLabel("Description", { exact: true }).fill("Checks that unsupported image hosts are refused.");
    await page.getByLabel("Price (₹)", { exact: true }).fill("499");
    await page.getByLabel(/Photos & videos/).fill("https://evil.example.com/x.png");
    await page.getByRole("button", { name: "Create product" }).click();
    await expect(page.getByText(/Unsupported image link/)).toBeVisible();
  });

  // Importing a real model needs MakerWorld itself, so only the offline half is covered here;
  // reading a model is unit-tested in src/lib/makerworld.test.ts.
  test("importer explains a link that isn't a MakerWorld model", async ({ page }) => {
    await page.goto("/admin/products");
    await page.getByLabel("Paste a MakerWorld link").fill("https://example.com/lamp");
    await page.getByRole("button", { name: "Add product" }).click();
    await expect(page.getByText(/isn't a MakerWorld model link/)).toBeVisible();
  });

  test("own photos can be uploaded, and a no-sales licence blocks publishing until confirmed", async ({ page }) => {
    const prisma = new PrismaClient();
    const slug = `e2e-licence-${Date.now()}`;
    try {
      const { id: categoryId } = await prisma.category.findFirstOrThrow();
      const { id } = await prisma.product.create({
        data: {
          name: "Licence Test Print",
          slug,
          description: "A draft imported from a model that forbids selling prints.",
          price: 0,
          isActive: false,
          categoryId,
          sourceModelId: slug,
          sourceUrl: "https://makerworld.com/en/models/1",
          sourceLicense: "Standard Digital File License",
        },
      });

      await page.goto(`/admin/products/${id}`);
      // A file chosen before the page's scripts are ready is ignored.
      await page.waitForLoadState("networkidle");
      await page.getByLabel("Upload photos").setInputFiles("public/images/og/shop.jpg");
      await expect(page.getByLabel(/Photos & videos/)).toHaveValue(/^\/media\/[a-z0-9]+\.webp$/);
      const photo = await page.request.get(await page.getByLabel(/Photos & videos/).inputValue());
      expect(photo.headers()["content-type"]).toBe("image/webp");

      await page.getByLabel("Name", { exact: true }).fill("Licence Test Print Two");
      await page.getByLabel("Live on store").check();
      await page.getByRole("button", { name: "Save changes" }).click();
      await expect(page.getByText(/Tick this to publish/)).toBeVisible();
      await expect(page.getByLabel("Name", { exact: true })).toHaveValue("Licence Test Print Two");
      expect((await prisma.product.findUniqueOrThrow({ where: { id } })).isActive).toBe(false);

      await page.getByLabel(/designer's permission/).check();
      await page.getByRole("button", { name: "Save changes" }).click();
      await page.waitForURL("**/admin/products");
      const saved = await prisma.product.findUniqueOrThrow({ where: { id }, include: { images: true } });
      expect(saved.isActive).toBe(true);
      expect(saved.licenseConfirmedAt).not.toBeNull();
      expect(saved.images).toHaveLength(1);
    } finally {
      await prisma.product.deleteMany({ where: { slug } });
      await prisma.$disconnect();
    }
  });

  test("coupon list shows seeded coupons", async ({ page }) => {
    await page.goto("/admin/coupons");
    await expect(page.getByRole("cell", { name: "WELCOME10" })).toBeVisible();
    await expect(page.getByRole("cell", { name: "FLAT150" })).toBeVisible();
  });
});
