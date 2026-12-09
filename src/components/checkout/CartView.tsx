"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { cartSubtotal, useCartStore, useHydrated } from "@/stores/cart-store";
import { formatPrice } from "@/lib/utils";
import { PINCODE_PATTERN } from "@/config/india";
import { quoteCart } from "@/server/actions/checkout";

export default function CartView() {
  const hydrated = useHydrated();
  const { items, updateQuantity, removeItem, shippingPincode, setShippingPincode } = useCartStore();
  const [pincode, setPincode] = useState(shippingPincode);
  const [estimate, setEstimate] = useState<{ key: string; shipping?: number; subtotal?: number; error?: string }>();
  const [checking, startCheck] = useTransition();

  if (!hydrated) return <div className="mt-8 h-64 animate-pulse rounded-3xl bg-surface-2" />;

  if (items.length === 0) {
    return (
      <div className="mt-8 rounded-3xl border border-dashed border-border py-20 text-center">
        <p className="text-lg font-medium">Your cart is empty</p>
        <Link href="/products" className={buttonVariants({ className: "mt-6" })}>
          Browse products
        </Link>
      </div>
    );
  }

  const subtotal = cartSubtotal(items);
  const estimateKey = JSON.stringify([pincode, items.map((i) => [i.id, i.quantity, i.price])]);
  const currentEstimate = estimate?.key === estimateKey ? estimate : undefined;

  function estimateShipping(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!PINCODE_PATTERN.test(pincode)) {
      setEstimate({ key: estimateKey, error: "Enter a valid 6-digit pincode." });
      return;
    }
    setShippingPincode(pincode);
    startCheck(async () => {
      try {
        const quote = await quoteCart({
          pincode,
          items: items.map((i) => ({ productId: i.id, quantity: i.quantity })),
        });
        if (quote.shipping !== null && !quote.problems.length) {
          setEstimate({ key: estimateKey, shipping: quote.shipping, subtotal: quote.subtotal });
        } else {
          setEstimate({
            key: estimateKey,
            error: quote.problems[0] ?? quote.shippingProblem ?? "Shipping is unavailable.",
          });
        }
      } catch {
        setEstimate({ key: estimateKey, error: "Couldn't calculate shipping. Please try again." });
      }
    });
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
      <ul className="divide-y divide-border rounded-3xl border border-border bg-surface">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4 p-4 sm:p-5">
            <Link
              href={`/products/${item.slug}`}
              className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-surface-2"
            >
              <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
            </Link>
            <div className="flex flex-1 flex-col justify-between">
              <div className="flex justify-between gap-4">
                <Link href={`/products/${item.slug}`} className="font-medium hover:text-primary-strong">
                  {item.name}
                </Link>
                <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center rounded-lg border border-border">
                  <button
                    className="flex h-8 w-8 items-center justify-center"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm tabular-nums">{item.quantity}</span>
                  <button
                    className="flex h-8 w-8 items-center justify-center disabled:opacity-30"
                    disabled={item.quantity >= item.maxStock}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" /> Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-3xl border border-border bg-surface p-6">
        <form onSubmit={estimateShipping} className="mb-4">
          <Label htmlFor="cart-pincode">Delivery pincode</Label>
          <div className="mt-1 flex gap-2">
            <Input
              id="cart-pincode"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={6}
              value={pincode}
              onChange={(e) => {
                setPincode(e.target.value);
                setShippingPincode("");
              }}
            />
            <Button type="submit" variant="outline" isLoading={checking}>
              Check shipping
            </Button>
          </div>
          {currentEstimate?.error && (
            <p className="mt-2 text-sm text-destructive" role="status">
              {currentEstimate.error}
            </p>
          )}
        </form>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="font-medium">{formatPrice(currentEstimate?.subtotal ?? subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Estimated shipping</dt>
            <dd className="font-medium" aria-live="polite">
              {currentEstimate?.shipping === undefined ? "—" : formatPrice(currentEstimate.shipping)}
            </dd>
          </div>
          <div className="flex justify-between border-t border-border pt-3 text-base font-bold">
            <dt>Estimated total</dt>
            <dd>
              {currentEstimate?.shipping === undefined
                ? "—"
                : formatPrice((currentEstimate.subtotal ?? subtotal) + currentEstimate.shipping)}
            </dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">Have a coupon? Apply it at checkout.</p>
        <Link href="/checkout" className={buttonVariants({ variant: "glow", size: "lg", className: "mt-5 w-full" })}>
          Proceed to checkout
        </Link>
      </aside>
    </div>
  );
}
