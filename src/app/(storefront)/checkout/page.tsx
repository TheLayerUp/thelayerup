import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Lock } from "lucide-react";
import { prisma } from "@/server/db";
import { getSession } from "@/server/session";
import { checkoutPaymentMode } from "@/server/payments/razorpay";
import { contactLinks, site } from "@/config/site";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  const canCheckout = site.features.pricing && (checkoutPaymentMode !== "disabled" || site.cod.enabled);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold sm:text-4xl">
          {site.features.pricing ? "Checkout" : "Order via WhatsApp or Instagram"}
        </h1>
        {canCheckout && (
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Lock className="h-4 w-4" /> Secure checkout
          </span>
        )}
      </div>
      {canCheckout ? (
        <Suspense
          fallback={
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
              <Skeleton className="h-96 rounded-3xl" />
              <Skeleton className="h-72 rounded-3xl" />
            </div>
          }
        >
          <CheckoutLoader />
        </Suspense>
      ) : (
        <section className="mt-8 max-w-xl rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="text-xl font-semibold">
            {site.features.pricing ? "Online checkout is currently unavailable" : "Discuss pricing & place your order"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Send us the products you&apos;d like and your delivery pincode on WhatsApp or Instagram. We&apos;ll share
            pricing, availability and shipping details directly.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "glow" })}
            >
              <WhatsAppIcon className="h-4 w-4" />
              Message on WhatsApp
            </a>
            <a
              href={contactLinks.instagramDm}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline" })}
            >
              <InstagramIcon className="h-4 w-4" />
              DM on Instagram
            </a>
            {site.features.pricing ? (
              <Link href="/cart" className={buttonVariants({ variant: "ghost" })}>
                Back to cart
              </Link>
            ) : (
              <Link href="/products" className={buttonVariants({ variant: "ghost" })}>
                Browse products
              </Link>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

// Guests can check out: most shoppers arrive from Instagram on a phone, and a
// sign-up wall before paying loses them.
async function CheckoutLoader() {
  const user = (await getSession())?.user;
  const addresses = user?.id
    ? await prisma.address.findMany({
        where: { userId: user.id },
        orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
      })
    : [];

  return (
    <CheckoutForm
      guest={!user?.id}
      addresses={addresses.map((a) => ({
        id: a.id,
        fullName: a.fullName,
        phone: a.phone,
        line1: a.line1,
        line2: a.line2 ?? "",
        city: a.city,
        state: a.state,
        pincode: a.pincode,
      }))}
      defaultName={user?.name ?? ""}
      mode={checkoutPaymentMode}
    />
  );
}
