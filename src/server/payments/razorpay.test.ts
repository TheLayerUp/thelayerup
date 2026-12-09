import crypto from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let mod: typeof import("./razorpay");

beforeEach(async () => {
  vi.resetModules();
  vi.stubEnv("VERCEL_ENV", undefined);
  vi.stubEnv("NEXT_PUBLIC_RAZORPAY_KEY_ID", "rzp_test_unit");
  vi.stubEnv("RAZORPAY_KEY_SECRET", "unit-secret");
  vi.stubEnv("RAZORPAY_WEBHOOK_SECRET", "unit-webhook-secret");
  mod = await import("./razorpay");
});

afterEach(() => vi.unstubAllEnvs());

const hmac = (secret: string, data: string) => crypto.createHmac("sha256", secret).update(data).digest("hex");

describe("verifyPaymentSignature", () => {
  it("accepts Razorpay's order|payment HMAC", () => {
    expect(mod.verifyPaymentSignature("order_1", "pay_1", hmac("unit-secret", "order_1|pay_1"))).toBe(true);
  });
  it("rejects a signature for a different order", () => {
    expect(mod.verifyPaymentSignature("order_2", "pay_1", hmac("unit-secret", "order_1|pay_1"))).toBe(false);
  });
  it("rejects garbage without throwing", () => {
    expect(mod.verifyPaymentSignature("order_1", "pay_1", "nope")).toBe(false);
  });
});

describe("verifyWebhookSignature", () => {
  it("accepts the raw-body HMAC and rejects tampering", () => {
    const body = JSON.stringify({ event: "payment.captured" });
    expect(mod.verifyWebhookSignature(body, hmac("unit-webhook-secret", body))).toBe(true);
    expect(mod.verifyWebhookSignature(body + " ", hmac("unit-webhook-secret", body))).toBe(false);
  });
});

describe("checkout payment mode", () => {
  it.each([
    ["production", "production", "rzp_test_unit", "disabled"],
    ["production", "production", "rzp_live_unit", "razorpay"],
    ["production", "production", undefined, "disabled"],
    ["preview", "production", "rzp_test_unit", "razorpay"],
    ["preview", "production", undefined, "disabled"],
    [undefined, "development", "rzp_test_unit", "razorpay"],
    [undefined, "development", undefined, "test"],
  ] as const)("selects the mode for Vercel %s, Node %s, key %s", async (vercelEnv, nodeEnv, key, expected) => {
    vi.stubEnv("VERCEL_ENV", vercelEnv);
    vi.stubEnv("NODE_ENV", nodeEnv);
    vi.stubEnv("NEXT_PUBLIC_RAZORPAY_KEY_ID", key);
    vi.resetModules();
    expect((await import("./razorpay")).checkoutPaymentMode).toBe(expected);
  });
});
