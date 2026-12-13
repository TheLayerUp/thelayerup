import type { Metadata } from "next";
import Link from "next/link";
import CartView from "@/components/checkout/CartView";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buttonVariants } from "@/components/ui/button";
import { contactLinks, site } from "@/config/site";

export const metadata: Metadata = { title: "Your cart", robots: { index: false } };

export default function CartPage() {
  if (!site.features.pricing) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold sm:text-4xl">Order via WhatsApp or Instagram</h1>
        <section className="mt-8 max-w-xl rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-muted-foreground">
            We share pricing and take orders directly on WhatsApp and Instagram DMs. Message us with the products
            you&apos;d like and your delivery pincode for a quick quote.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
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
            <Link href="/products" className={buttonVariants({ variant: "ghost" })}>
              Browse products
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold sm:text-4xl">Your cart</h1>
      <CartView />
    </div>
  );
}
