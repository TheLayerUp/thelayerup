import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowDown, Box, Building2, Cog, Gift, KeyRound, Palette, Shapes, Truck, Upload, Wrench } from "lucide-react";
import NameDesigner from "@/components/customizer/NameDesigner";
import { CustomOrderForm } from "@/components/forms/InquiryForms";
import QuoteCalculator from "@/components/forms/QuoteCalculator";
import { getSession } from "@/server/session";
import { specFromParams } from "@/lib/customizer";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Design Your Own & Custom 3D Printing",
  description:
    "Design your own 3D printed name keychain or desk stand with live 3D preview, or upload your own STL file for a custom 3D print quote in Chennai.",
  path: "/customize",
  banner: "customize",
  keywords: [
    "custom 3D printing Chennai",
    "3D print STL file India",
    "custom name keychain 3D printed",
    "3D printing service India",
    "personalised 3D print gift",
  ],
});

const perks = [
  { icon: Box, text: "Live 3D preview" },
  { icon: Palette, text: "10 PLA+ colours, 5 fonts" },
  { icon: Truck, text: "Printed in 3–5 days" },
];

const ideas = [
  { icon: KeyRound, text: "Name keychains & nameplates" },
  { icon: Cog, text: "Prototypes & functional parts" },
  { icon: Shapes, text: "Figurines, cosplay & decor" },
  { icon: Wrench, text: "Replacement parts" },
  { icon: Gift, text: "Personalised gifts" },
  { icon: Building2, text: "Corporate gifts & bulk orders" },
];

const timeline = [
  { label: "Quote", time: "Within 24 hours" },
  { label: "Design review", time: "1–2 days" },
  { label: "Printing", time: "3–5 days" },
  { label: "Shipping", time: "Shiprocket estimate" },
];

export default function CustomizePage({ searchParams }: PageProps<"/customize">) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold sm:text-5xl">Design your own</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Create a personalised name keychain or desk stand in 3D, or scroll down to request a custom 3D print from
            your own file or idea.
          </p>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Share a reference-image link or 3D file link and your WhatsApp number. We&apos;ll confirm the material,
            price and delivery timeline before printing.
          </p>
        </div>
        <a
          href="#custom-print"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary-strong"
        >
          <Upload className="h-4 w-4 text-primary" />
          Upload STL / Custom Print
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {perks.map((p) => (
          <li key={p.text} className="flex items-center gap-2">
            <p.icon className="h-4 w-4 text-primary" /> {p.text}
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Suspense
          fallback={<div className="aspect-[4/3] animate-pulse rounded-3xl bg-surface-2 lg:w-[calc(100%-452px)]" />}
        >
          <Designer searchParams={searchParams} />
        </Suspense>
      </div>

      {/* Custom 3D printing section */}
      <section id="custom-print" className="mt-16 scroll-mt-24 border-t border-border pt-14 sm:mt-20 sm:pt-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary-strong">
          <Upload className="h-3.5 w-3.5" /> Custom 3D printing
        </div>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">Bring your idea. We&apos;ll print it.</h2>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Share a 3D file or just describe what you need — we&apos;ll reply with a quote and material recommendation
          within 24 hours. No minimum order.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px] lg:gap-10">
          <div className="min-w-0 space-y-8">
            <QuoteCalculator />
            <div id="request" className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
              <h3 className="mb-6 text-xl font-semibold">Request a quote</h3>
              <CustomOrderForm />
            </div>
          </div>

          <aside className="min-w-0 space-y-6">
            <div className="rounded-3xl border border-border bg-surface p-6">
              <h3 className="font-semibold">What we can print</h3>
              <ul className="mt-4 space-y-3">
                {ideas.map((item) => (
                  <li key={item.text} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <item.icon className="h-4 w-4 shrink-0 text-primary" /> {item.text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-border bg-surface p-6">
              <h3 className="font-semibold">Typical timeline</h3>
              <dl className="mt-4 space-y-3">
                {timeline.map((item) => (
                  <div key={item.label} className="flex justify-between gap-4 text-sm">
                    <dt className="text-muted-foreground">{item.label}</dt>
                    <dd className="text-right font-medium">{item.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

async function Designer({ searchParams }: Pick<PageProps<"/customize">, "searchParams">) {
  const [params, session] = await Promise.all([searchParams, getSession()]);
  // The STL download is for the store: open an order's design and print it.
  const canDownload = session?.user?.role === "ADMIN";
  return <NameDesigner initial={specFromParams(params)} canDownload={canDownload} />;
}
