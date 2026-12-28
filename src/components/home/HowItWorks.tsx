import Image from "next/image";
import { Package, Truck, CreditCard, MessageCircle, Sparkles } from "lucide-react";
import { site } from "@/config/site";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    icon: Sparkles,
    title: "Pick or imagine",
    description: "Choose from the collection or send us your own idea or 3D file.",
  },
  site.features.pricing
    ? { icon: CreditCard, title: "Pay securely", description: "UPI, cards, net banking or wallets — all via Razorpay." }
    : {
        icon: MessageCircle,
        title: "Chat & confirm",
        description: "Message us on WhatsApp or Instagram for pricing, colour options and custom touches.",
      },
  {
    icon: Package,
    title: "We print & pack",
    description: "Printed to order, hand-finished, quality-checked and packed with care.",
  },
  {
    icon: Truck,
    title: "Delivered",
    description: "Made in 3–5 days, then Shiprocket adds the courier time for your pincode, with tracking all the way.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-surface py-20 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 xl:px-16">
        <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-surface-2 lg:aspect-auto lg:min-h-[36rem]">
          {/* Printed layers of the Swirl Lamp, up close */}
          <Image
            src="/images/home/swirl-lamp-macro.webp"
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 640px"
            className="object-cover"
          />
        </div>

        <div className="lg:py-6">
          <SectionHeading
            label="How it works"
            title={
              <>
                From filament
                <br />
                to your doorstep
              </>
            }
          />
          <ol>
            {steps.map((step) => (
              <li key={step.title} className="flex gap-6 border-t border-border py-6 last:pb-0">
                <step.icon className="mt-0.5 h-6 w-6 shrink-0 text-primary-strong" strokeWidth={1.4} aria-hidden />
                <div>
                  <h3 className="text-2xl leading-tight font-normal">{step.title}</h3>
                  <p className="mt-1.5 max-w-md leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
