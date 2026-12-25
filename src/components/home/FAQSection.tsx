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
    <section className="py-20 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }} />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-8">
        <div>
          <SectionHeading index="05" eyebrow="FAQ" title="Good questions" />
          <p className="-mt-6 text-muted-foreground">
            Something else on your mind?{" "}
            <Link href="/about#contact" className="font-semibold text-foreground underline-offset-4 hover:underline">
              Get in touch
            </Link>{" "}
            or message us on WhatsApp.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {faqs.map((item) => (
            <details key={item.q} className="group py-2 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold transition-colors hover:text-primary-strong">
                {item.q}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border transition-all group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-primary-foreground">
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-5 leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
