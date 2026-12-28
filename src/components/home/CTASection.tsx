import Link from "next/link";
import { Check } from "lucide-react";
import SectionHeading from "./SectionHeading";

const perks = [
  "Share a link to your STL / 3MF file — or just images and a description",
  "Quote within 24 hours, no obligation",
  "Single pieces welcome, bulk pricing for teams & events",
];

const specs = [
  { label: "Materials", value: "PLA, PETG, Silk PLA" },
  { label: "Turnaround", value: "As quoted" },
  { label: "Minimum order", value: "Just 1 piece" },
  { label: "Bulk orders", value: "Custom pricing" },
];

export default function CTASection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-20 xl:px-16">
        <div>
          <SectionHeading
            label="Custom prints"
            title={
              <>
                Got an idea?
                <br />
                We&apos;ll print it.
              </>
            }
          />
          <p className="max-w-xl text-lg leading-relaxed text-pretty lg:-mt-4">
            Nameplates, prototypes, replacement parts, cosplay, corporate gifts — if it fits on our print bed, we can
            make it.
          </p>
          <ul className="mt-7 max-w-xl space-y-3 text-muted-foreground">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary-strong" strokeWidth={1.6} aria-hidden />
                {perk}
              </li>
            ))}
          </ul>
          <Link
            href="/customize#custom-print"
            className="mt-10 inline-flex h-13 items-center justify-center rounded-full bg-foreground px-8 font-medium whitespace-nowrap text-background transition-opacity hover:opacity-85 active:opacity-75"
          >
            Request a custom print
          </Link>
        </div>

        {/* A sample quote request */}
        <div className="rounded-lg bg-surface p-6 sm:p-10">
          <div aria-hidden>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p className="font-display text-2xl tracking-[-0.015em]">New quote request</p>
              <p className="text-sm text-muted-foreground">Reply in &lt; 24h</p>
            </div>
            <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p className="font-medium">desk-nameplate-v2.stl</p>
              <p className="text-sm text-muted-foreground">2.4 MB · 120 × 40 × 18 mm</p>
            </div>
            <div className="mt-4 h-0.5 bg-border">
              <div className="animate-progress h-full bg-primary" />
            </div>
          </div>

          <dl className="mt-8">
            {specs.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-6 border-b border-border py-4 last:border-b-0 last:pb-0"
              >
                <dt className="text-muted-foreground">{item.label}</dt>
                <dd className="text-right font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
