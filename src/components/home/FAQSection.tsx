import Link from "next/link";
import { Plus } from "lucide-react";
import { site } from "@/config/site";
import { serializeJsonLd } from "@/lib/seo";
import SectionHeading from "./SectionHeading";

const faqs = [
  {
    q: "How long does delivery take?",
    a: "Everything is printed to order: we dispatch within 3–5 business days, then Shiprocket estimates courier delivery with live tracking. Enter your pincode on any product page for an estimate.",
  },
  {
    q: "How much is shipping?",
    a: site.features.pricing
      ? "Shipping depends on your delivery pincode and what’s in your parcel. Enter your pincode in the cart to see the Shiprocket rate."
      : "Shipping depends on your delivery pincode and parcel weight. Share your pincode on WhatsApp or Instagram when you enquire and we’ll include the exact courier rate.",
  },
  {
    q: "What materials do you print with?",
    a: "PLA and PLA+ (plant-based and durable), silk PLA for a glossy finish, and PETG for strength and outdoor use. Each product page lists its material.",
  },
  {
    q: "Can you print my own design?",
    a: "Yes — share a link to your 3D file (STL, OBJ, STEP, 3MF) or reference images, or just describe what you need on the custom print page. We'll reply with a quote within 24 hours.",
  },
  {
    q: site.features.pricing ? "How do I pay?" : "How do I check prices and order?",
    a: site.features.pricing
      ? "Checkout is handled securely by Razorpay — UPI, credit and debit cards, net banking and wallets are all supported."
      : "Message us on WhatsApp or Instagram DMs with the product you like (and any colour or size preferences). We’ll confirm pricing, shipping and payment details directly.",
  },
];

export default function FAQSection() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section className="py-20 lg:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }} />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 xl:px-16">
        <div className="mb-10">
          <SectionHeading label="FAQ" title="Good questions" />
          <p className="-mt-4 max-w-sm leading-relaxed text-muted-foreground lg:-mt-8">
            Something else on your mind?{" "}
            <Link
              href="/about#contact"
              className="font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-primary"
            >
              Get in touch
            </Link>{" "}
            or message us on WhatsApp.
          </p>
        </div>

        <div className="border-t border-border">
          {faqs.map((item) => (
            <details key={item.q} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl leading-tight tracking-[-0.01em] sm:text-2xl">
                {item.q}
                <Plus
                  className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
                  strokeWidth={1.4}
                  aria-hidden
                />
              </summary>
              <p className="max-w-[62ch] pb-7 leading-relaxed text-pretty text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
