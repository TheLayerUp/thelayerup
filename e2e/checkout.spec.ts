import { expect, test } from "@playwright/test";
import { site } from "@/config/site";
import { ADMIN, fillAddress, login, pay, randomPassword, register, resetRateLimits, uniqueEmail } from "./helpers";

/**
 * The money path, end to end: a customer buys with a coupon, the admin ships
 * and delivers, the customer tracks it and leaves a verified review.
 */
test("purchase → fulfil → track → review", async ({ browser }) => {
  test.skip(!site.features.pricing, "Online pricing & checkout are switched off in site.ts");
  const email = uniqueEmail("buyer");
  const password = randomPassword();

  // Customer buys two items with a coupon.
  const customer = await (await browser.newContext()).newPage();
  await register(customer, { email, password, next: "/products/custom-name-keychain" });
  await customer.getByRole("button", { name: "Add to cart" }).click();
  await customer.goto("/products/ripple-bud-vase");
  await customer.getByRole("button", { name: "Buy now" }).click();

  await customer.waitForURL("**/checkout");
  await fillAddress(customer);
  await customer.getByPlaceholder("Coupon code").fill("WELCOME10");
  await customer.getByRole("button", { name: "Apply" }).click();
  await expect(customer.getByText("WELCOME10 applied")).toBeVisible();

  // ₹299 + ₹549 = ₹848, minus ₹84, plus the local ₹65 test shipping rate gives ₹829.
  const summary = customer.locator("aside dl");
  await expect(summary).toContainText("₹848");
  await expect(summary).toContainText("−₹84");
  const shippingRow = summary.locator("div").filter({ has: customer.getByText("Shipping", { exact: true }) });
  await expect(shippingRow.locator("dd")).toHaveText(/^₹[\d,]+$/);
  const rate = Number((await shippingRow.locator("dd").textContent())!.replace(/[^\d]/g, ""));
  expect(rate).toBeGreaterThan(0);
  await expect(summary.locator("dd").last()).toHaveText(`₹${(764 + rate).toLocaleString("en-IN")}`);

  const orderNumber = await pay(customer);
  await expect(customer.getByText(/Your order is confirmed/)).toBeVisible();
  expect(await customer.evaluate(() => JSON.parse(localStorage.getItem("tlu-cart") ?? "{}").state?.items?.length)).toBe(
    0
  );

  await customer.goto("/account");
  await expect(customer.getByText(orderNumber)).toBeVisible();

  // Admin ships, then delivers.
  const admin = await (await browser.newContext()).newPage();
  await login(admin, ADMIN.email, ADMIN.password, "/admin/orders");
  await admin.waitForURL("**/admin/orders");
  await admin.getByRole("link", { name: orderNumber }).click();
  await admin.getByLabel("Status").selectOption("SHIPPED");
  await admin.getByLabel("Courier").fill("Delhivery");
  await admin.getByLabel("AWB / tracking number").fill("AWB-E2E-123");
  await admin.getByRole("button", { name: "Save" }).click();
  await expect(admin.getByText(/Order marked shipped/)).toBeVisible();
  await admin.getByLabel("Status").selectOption("DELIVERED");
  await admin.getByRole("button", { name: "Save" }).click();
  await expect(admin.getByText(/Order marked delivered/)).toBeVisible();

  // Guest tracking shows progress but not the address.
  const guest = await (await browser.newContext()).newPage();
  await guest.goto(`/track?order=${orderNumber}&email=${encodeURIComponent(email)}`);
  await expect(guest.getByText("AWB-E2E-123")).toBeVisible();
  await expect(guest.getByText("Anna Nagar")).toHaveCount(0);

  // Customer leaves a verified review.
  await customer.goto(`/account/orders/${orderNumber}`);
  await customer.getByRole("button", { name: "Write a review" }).first().click();
  await customer.getByRole("radio", { name: "5 stars" }).click();
  await customer.getByPlaceholder(/What did you like/).fill("Crisp print, lovely colour — exactly as pictured.");
  await customer.getByRole("button", { name: "Submit review" }).click();
  await expect(customer.getByText("Thanks for your review!")).toBeVisible();
});

/**
 * The Instagram path: a shopper on a phone taps a product link and buys without
 * creating an account. Their email is the only identity, and the success page
 * must not expose the address (the link carries just order number + email).
 */
test("guest buys without an account @mobile", async ({ page }) => {
  test.skip(!site.features.pricing, "Online pricing & checkout are switched off in site.ts");
  const email = uniqueEmail("guest");
  await page.goto("/products/ripple-bud-vase");
  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.goto("/cart");
  await page.getByLabel("Delivery pincode").fill("600040");
  await page.getByRole("button", { name: "Check shipping" }).click();
  const estimate = page.locator("aside dl dd").nth(1);
  await expect(estimate).toHaveText(/^₹[\d,]+$/);
  await page.getByRole("link", { name: "Proceed to checkout" }).click();

  // No sign-in wall: straight to checkout.
  await page.waitForURL("**/checkout");
  await expect(page.getByRole("link", { name: "Have an account? Sign in" })).toBeVisible();
  await expect(page.getByText("Save this address for next time")).toHaveCount(0);
  const deliveryPincode = page.getByRole("textbox", { name: "Pincode", exact: true });
  await expect(deliveryPincode).toHaveValue("600040");
  await deliveryPincode.clear();
  await expect(page.getByText("Enter pincode", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: /^(Place test order|Pay)/ })).toBeDisabled();

  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByLabel("Full name").fill("Insta Guest");
  await fillAddress(page);

  const orderNumber = await pay(page);
  await expect(page.getByRole("heading", { name: "Thank you, Insta!" })).toBeVisible();
  await expect(page.getByText(email)).toBeVisible();
  await expect(page.getByText("Anna Nagar")).toHaveCount(0);

  // The same email can't be registered over the guest's orders; it must go through the reset email.
  // (Sign-up is limited to 5 an hour per IP, and the suite registers many accounts.)
  await resetRateLimits();
  await page.goto("/register");
  await page.getByLabel("Name").fill("Insta Guest");
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByLabel("Password").fill(randomPassword());
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByText(/Use “Forgot password”/)).toBeVisible();

  // And the order is trackable as before.
  await page.goto(`/track?order=${orderNumber}&email=${encodeURIComponent(email)}`);
  await expect(page.getByText(orderNumber).first()).toBeVisible();
});

test("a customer cannot open the admin area", async ({ page }) => {
  await register(page, { email: uniqueEmail("nosy"), password: randomPassword() });
  await page.goto("/admin");
  await expect(page.getByText("This page fell off the print bed.")).toBeVisible();
});
