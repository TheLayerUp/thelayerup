"use server";

import { z } from "zod";
import { prisma } from "@/server/db";
import { getSession } from "@/server/session";
import { createPendingOrder, markOrderPaid, placeCodOrder, priceCart, type PricedCart } from "@/server/services/orders";
import { checkoutPaymentMode, getRazorpay, verifyPaymentSignature } from "@/server/payments/razorpay";
import { cartLineSchema, checkoutSchema, type CheckoutInput } from "@/lib/validators";
import { site } from "@/config/site";
import { PINCODE_PATTERN } from "@/config/india";
import { formatPrice } from "@/lib/utils";
import { codFeeFor, toPaise } from "@/lib/pricing";
import { RATE_LIMITED, rateLimit } from "@/server/security/rate-limit";

const quoteSchema = z.object({
  items: z.array(cartLineSchema).max(50),
  couponCode: z.string().max(100).optional(),
  pincode: z.string().trim().regex(PINCODE_PATTERN).optional(),
  paymentMethod: z.enum(["ONLINE", "COD"]).optional(),
});

export async function quoteCart(input: z.infer<typeof quoteSchema>): Promise<PricedCart> {
  const parsed = quoteSchema.safeParse(input);
  if (!parsed.success) {
    return {
      lines: [],
      subtotal: 0,
      discount: 0,
      shipping: null,
      shippingProblem: null,
      total: 0,
      coupon: null,
      problems: ["Invalid cart or pincode."],
    };
  }
  const { items, couponCode, pincode, paymentMethod } = parsed.data;
  if (pincode && !(await rateLimit("pincode"))) {
    const { priced } = await priceCart(items, { couponCode, cod: false });
    return { ...priced, shippingProblem: RATE_LIMITED };
  }
  const { priced } = await priceCart(items, { couponCode, pincode, cod: site.cod.enabled && paymentMethod === "COD" });
  return priced;
}

export type StartCheckoutResult =
  | {
      ok: true;
      orderId: string;
      orderNumber: string;
      amount: number;
      mode: "razorpay" | "test" | "cod";
      razorpayOrderId?: string;
      razorpayKey?: string;
      prefill: { name: string; email: string; contact: string };
    }
  | { ok: false; error: string; errors?: Record<string, string>; priced?: PricedCart };

/**
 * Who the order belongs to. Signed-in shoppers use their account; guests (most
 * Instagram buyers) give an email, and the order is filed under a passwordless
 * customer for it. They can set a password later with "Forgot password", which
 * proves they own the inbox before any order history is shown.
 */
async function resolveBuyer(
  guestEmail: string | undefined,
  fullName: string,
  locale: string
): Promise<{ userId: string; email: string; guest: boolean } | null> {
  const session = await getSession();
  if (session?.user?.id && session.user.email) {
    await prisma.user.update({ where: { id: session.user.id }, data: { locale } });
    return { userId: session.user.id, email: session.user.email, guest: false };
  }
  if (!guestEmail) return null;
  const user = await prisma.user.upsert({
    where: { email: guestEmail },
    // Never touch an existing account's details from an unauthenticated request.
    update: {},
    create: { email: guestEmail, name: fullName, locale },
  });
  return { userId: user.id, email: user.email, guest: true };
}

const checkoutWithQuoteSchema = checkoutSchema.extend({ expectedTotal: z.number().int().nonnegative() });

export async function startCheckout(input: CheckoutInput & { expectedTotal: number }): Promise<StartCheckoutResult> {
  const session = await getSession();
  if (!(await rateLimit("checkout", session?.user?.id))) {
    return { ok: false, error: RATE_LIMITED };
  }
  const parsed = checkoutWithQuoteSchema.safeParse(input);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[issue.path.join(".")] ??= issue.message;
    return { ok: false, error: "Please fix the highlighted fields.", errors };
  }
  const data = parsed.data;
  if (!session?.user?.id && !data.email) {
    return { ok: false, error: "Please fix the highlighted fields.", errors: { email: "Enter your email" } };
  }
  const cod = data.paymentMethod === "COD";
  if (cod && !site.cod.enabled) {
    return { ok: false, error: "Cash on delivery isn't available right now. Please pay online." };
  }
  if (!cod && checkoutPaymentMode === "disabled") {
    return { ok: false, error: "Online checkout is currently unavailable. Contact us on Instagram to order." };
  }

  const { priced, parcel } = await priceCart(data.items, {
    couponCode: data.couponCode,
    pincode: data.address.pincode,
    cod,
  });
  if (priced.lines.length === 0) {
    return { ok: false, error: "Your cart is empty.", priced };
  }
  // If anything changed since the shopper last saw the totals, show them first.
  const changed =
    priced.problems.length > 0 ||
    priced.lines.length !== data.items.length ||
    priced.lines.some((l) => data.items.find((i) => i.productId === l.productId)?.quantity !== l.quantity);
  if (changed) {
    return { ok: false, error: priced.problems[0] ?? "Your cart was updated. Please review it.", priced };
  }
  if (priced.shipping === null) {
    return { ok: false, error: priced.shippingProblem ?? "Shipping is unavailable for this order.", priced };
  }

  // Re-checked on the server: the fee and cap come from config, never the browser.
  const codFee = cod ? codFeeFor(priced.total, site.cod) : 0;
  if (codFee === null) {
    return {
      ok: false,
      error: `Cash on delivery is available on orders up to ${formatPrice(site.cod.maxOrder)}. Please pay online.`,
      priced,
    };
  }
  if (data.expectedTotal !== priced.total + codFee) {
    return { ok: false, error: "Your order total changed. Check the updated amount before paying.", priced };
  }

  const buyer = await resolveBuyer(data.email, data.address.fullName, data.locale);
  if (!buyer) return { ok: false, error: "Please enter your email." };
  const { userId } = buyer;
  // Guests can't see saved addresses, so there's nothing to save them into.
  if (data.saveAddress && !buyer.guest) {
    const count = await prisma.address.count({ where: { userId } });
    await prisma.address.create({
      data: { ...data.address, line2: data.address.line2 || null, userId, isDefault: count === 0 },
    });
  }

  const order = await createPendingOrder(
    userId,
    buyer.email,
    data,
    { ...priced, shipping: priced.shipping },
    parcel,
    codFee
  );

  const prefill = {
    name: data.address.fullName,
    email: buyer.email,
    // Razorpay only prefills the contact field when it includes the country code.
    contact: `+91${data.address.phone}`,
  };

  if (cod) {
    await placeCodOrder(order.id);
    return { ok: true, orderId: order.id, orderNumber: order.orderNumber, amount: order.total, mode: "cod", prefill };
  }

  if (checkoutPaymentMode === "test") {
    return { ok: true, orderId: order.id, orderNumber: order.orderNumber, amount: order.total, mode: "test", prefill };
  }

  const rzpOrder = await getRazorpay().orders.create({
    amount: toPaise(order.total),
    currency: "INR",
    receipt: order.orderNumber,
    notes: { orderId: order.id },
  });
  await prisma.order.update({ where: { id: order.id }, data: { razorpayOrderId: rzpOrder.id } });

  return {
    ok: true,
    orderId: order.id,
    orderNumber: order.orderNumber,
    amount: order.total,
    mode: "razorpay",
    razorpayOrderId: rzpOrder.id,
    razorpayKey: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    prefill,
  };
}

const confirmSchema = z.object({
  orderId: z.string().min(1),
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
});

export async function confirmRazorpayPayment(
  input: z.infer<typeof confirmSchema>
): Promise<{ ok: true; orderNumber: string } | { ok: false; error: string }> {
  const parsed = confirmSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid request" };
  const p = parsed.data;

  // No session check: guests pay too. The Razorpay signature below can only be
  // produced by Razorpay for this exact order, so it is the proof of payment.
  const order = await prisma.order.findFirst({
    where: { id: p.orderId, razorpayOrderId: p.razorpay_order_id },
  });
  if (!order) return { ok: false, error: "Order not found" };

  if (!verifyPaymentSignature(p.razorpay_order_id, p.razorpay_payment_id, p.razorpay_signature)) {
    return {
      ok: false,
      error: "Payment could not be verified. If money was deducted, it will be refunded automatically.",
    };
  }

  await markOrderPaid(order.id, { razorpayPaymentId: p.razorpay_payment_id, method: "RAZORPAY" });
  return { ok: true, orderNumber: order.orderNumber };
}

export async function confirmTestPayment(
  orderId: string
): Promise<{ ok: true; orderNumber: string } | { ok: false; error: string }> {
  if (checkoutPaymentMode !== "test") return { ok: false, error: "Test payments are disabled." };

  const order = await prisma.order.findFirst({ where: { id: orderId } });
  if (!order) return { ok: false, error: "Order not found" };

  await markOrderPaid(order.id, { method: "TEST" });
  return { ok: true, orderNumber: order.orderNumber };
}
