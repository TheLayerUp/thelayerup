import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Heart,
  Layers,
  MapPin,
  Moon,
  PackageCheck,
  Palette,
  PenTool,
  Printer,
  ShieldCheck,
  Sparkles,
  Sun,
  Tag,
  Users,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { contactLinks, site } from "@/config/site";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { teamMembers } from "@/config/team";

export const metadata: Metadata = {
  title: "About & Contact",
  description: `The story behind ${site.name} — born from a 2 AM conversation in Chennai, driven by human emotions over money, and dedicated to quality 3D prints at fair prices.`,
};

const studioHighlights = [
  { value: "Chennai", label: "Home studio, shipping across India" },
  { value: "Bambu Lab A1", label: "With AMS Combo multi-color setup" },
  { value: "PLA & PETG", label: "Calibrated for detail & durability" },
  { value: "100%", label: "Hand-inspected before shipping" },
];

const originChapters = [
  {
    time: "1:00 – 2:00 AM",
    chapter: "01",
    title: "The Late-Night Spark",
    icon: Moon,
    description:
      'In the middle of the night, Dino (Pragathiswar) tossed out a simple question: "Can we start a 3D printing business?" Kavin and Mohan Kumar did not hesitate for a second — they were immediately in.',
  },
  {
    time: "2:00 AM",
    chapter: "02",
    title: "The Sleeping Co-Founder",
    icon: Users,
    description:
      "Aravind wasn't even awake — he was peacefully sleeping through the entire conversation. Knowing he'd back the idea wholeheartedly, the friends drafted him in as a partner anyway. He woke up a co-founder.",
  },
  {
    time: "3:30 AM",
    chapter: "03",
    title: "Named TheLayerUp",
    icon: Layers,
    description:
      "Within a couple of hours that very same night, the team landed on a name that captured both the craft of 3D printing and the way we wanted to grow — one thoughtful layer at a time.",
  },
  {
    time: "The Next Day",
    chapter: "04",
    title: "Domain, Website & First Videos",
    icon: Sun,
    description:
      "No endless waiting. The very next day, Kavin bought the domain, built the website, and started posting videos online. Customers began discovering our work — and fell in love with the print quality.",
  },
];

const coreValues = [
  {
    icon: Heart,
    title: "Human Emotions First",
    description:
      "Money is always secondary to the person receiving the piece. Whether it's a gift, a keepsake, or a personal idea, we build for the smile when the box opens.",
  },
  {
    icon: Award,
    title: "Quality Without Compromise",
    description:
      "Clean layer lines, dialed-in tolerances, and smooth finishes. If a print isn't good enough for our own desk, it never leaves our studio.",
  },
  {
    icon: Tag,
    title: "Fair & Affordable Pricing",
    description:
      "Great custom 3D prints shouldn't feel out of reach. We keep our pricing honest and reasonable so thoughtful, made-for-you pieces stay accessible to everyone.",
  },
  {
    icon: ShieldCheck,
    title: "Crafted with Care",
    description:
      "We are a small team that personally slices, prints, checks, and packs every order. Every parcel carries our names and our pride.",
  },
];

const processSteps = [
  {
    step: "01",
    icon: PenTool,
    title: "Design",
    description:
      "We prepare and calibrate the 3D model — whether from our catalog or your custom idea — tuning orientation, colors, and layer settings for the cleanest finish.",
  },
  {
    step: "02",
    icon: Printer,
    title: "Print & Inspect",
    description:
      "Printed on our Bambu Lab A1 + AMS Combo in PLA or PETG, then carefully hand-checked for surface smoothness, strength, and multi-color crispness.",
  },
  {
    step: "03",
    icon: PackageCheck,
    title: "Pack & Ship",
    description:
      "Cushioned and securely packed in our Chennai studio, then shipped across India with tracking so it arrives safe and ready to enjoy.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-layers relative border-b border-border py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary-strong">
            <Heart className="h-3.5 w-3.5" />
            <span>Our Story &amp; Mission</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Built on Human Connection,
            <br />
            <span className="text-gradient">Printed Layer by Layer</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {site.name} started as a spontaneous 2 AM idea among friends in Chennai — united by one simple belief: human
            emotions come before margins, and everyone deserves beautifully crafted 3D prints at a fair, affordable
            price.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/products" className={buttonVariants({ size: "lg" })}>
              Explore Our Prints
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/customize" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Bring a Custom Idea
            </Link>
          </div>
        </div>
      </section>

      {/* Studio Highlights */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            {studioHighlights.map((item) => (
              <div key={item.label} className="text-center">
                <div className="text-xl font-bold sm:text-2xl lg:text-3xl">{item.value}</div>
                <div className="mt-1 text-xs text-muted-foreground sm:text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Origin Story: The 2 AM Spark */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-wider text-primary-strong uppercase">How It Started</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">The 2 AM Spark</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Most companies begin with a pitch deck. Ours began past midnight with four friends, an impulsive question,
              and one teammate who slept straight through becoming a co-founder.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {originChapters.map((item) => (
              <article
                key={item.chapter}
                className="relative flex flex-col rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-primary/40"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-strong">
                    <item.icon className="h-3.5 w-3.5" />
                    {item.time}
                  </span>
                  <span className="font-mono text-2xl font-black text-border">{item.chapter}</span>
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-border bg-surface-2/70 p-6 text-center sm:p-8">
            <p className="text-sm leading-relaxed text-foreground sm:text-base">
              What started as a late-night spark turned into a real studio overnight. The moment our first customers
              held our prints and told us how much they loved the quality, we knew {site.name} was here to stay.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Core Values: Human Emotions Over Money */}
      <section className="border-y border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-3xl bg-foreground p-8 text-center text-background sm:p-12">
            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-1.5 text-xs font-semibold tracking-wider text-primary uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Our Guiding Mission
            </div>
            <h2 className="text-2xl font-bold sm:text-4xl">Human Emotions Come First. Money Is Secondary.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed opacity-85 sm:text-base">
              We didn&apos;t start {site.name} just to chase profits. We built it on a mission: to deliver the best
              quality 3D prints at an affordable, reasonable cost — so heartfelt gifts, custom keepsakes, and clever
              everyday designs are within everyone&apos;s reach.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-3xl border border-border bg-background p-6 text-center transition-colors hover:border-primary/40"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary-strong">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wider text-primary-strong uppercase">The People Behind It</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Meet the Team</h2>
            <p className="mt-3 text-base text-muted-foreground">
              Five people in Chennai who care deeply about the craft, the details, and every person we print for.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {teamMembers.map((member) => (
              <article
                key={member.slug}
                className="flex w-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-colors hover:border-primary/40 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                {/* Portrait frame */}
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-gradient-to-br ${member.accentClass}`}
                >
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.role} at ${site.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="bg-dots flex h-full w-full flex-col items-center justify-center p-6">
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-primary/30 bg-surface/90 shadow-sm backdrop-blur-xs">
                        {member.privacyStylized ? (
                          <div className="flex flex-col items-center justify-center">
                            <Palette className="mb-0.5 h-5 w-5 text-primary-strong" />
                            <span className="font-display text-xl font-bold tracking-tight text-foreground">
                              {member.initials}
                            </span>
                          </div>
                        ) : (
                          <span className="font-display text-2xl font-bold tracking-tight text-foreground">
                            {member.initials}
                          </span>
                        )}
                      </div>
                      <span className="mt-3 rounded-full border border-border bg-surface/85 px-3 py-0.5 text-[11px] font-medium text-muted-foreground backdrop-blur-xs">
                        {member.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold">{member.name}</h3>
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary-strong">
                      {member.role}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {member.focus}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Workshop / Printing Setup */}
      <section className="border-y border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary-strong">
                <MapPin className="h-3.5 w-3.5" />
                <span>Our Chennai Workshop</span>
              </div>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Small Setup. Serious Precision.</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                We believe in being completely transparent about how your pieces are made. Right now, we run a focused,
                carefully tuned single-printer studio — which means every single job gets our undivided attention from
                first layer to final inspection.
              </p>

              <div className="mt-8 rounded-3xl border border-border bg-background p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary-strong">
                    <Printer className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold">Bambu Lab A1 with AMS Combo</h3>
                      <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                        1 Core Printer
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Equipped with the Automatic Material System (AMS), our Bambu Lab A1 delivers crisp multi-color
                      prints, reliable dimensional accuracy, and remarkably smooth surface finishes.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-3xl border border-border bg-background p-6">
                <h3 className="flex items-center gap-2 text-base font-bold">
                  <Layers className="h-5 w-5 text-primary-strong" />
                  Materials We Print With
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-surface p-4">
                    <p className="text-sm font-bold text-foreground">PLA</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Vibrant colors, crisp fine details, and a clean matte-to-satin finish — ideal for lamps, gifts,
                      keychains, and desk decor.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border bg-surface p-4">
                    <p className="text-sm font-bold text-foreground">PETG</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Tougher, impact-resistant, and more heat-tolerant — calibrated for everyday functional mounts,
                      stands, and durable accessories.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-background p-6">
                <h3 className="flex items-center gap-2 text-base font-bold">
                  <CheckCircle2 className="h-5 w-5 text-primary-strong" />
                  Hand-Checked Quality Control
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Before any print leaves Chennai, we personally inspect it under light for clean seams, color
                  sharpness, fit, and finish. If anything looks off, we reprint it — no shortcuts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wider text-primary-strong uppercase">From Idea to Doorstep</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Our Process</h2>
            <p className="mt-3 text-base text-muted-foreground">Three careful steps behind every parcel we send.</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            {processSteps.map((item) => (
              <div key={item.step} className="relative rounded-3xl border border-border bg-surface p-6 sm:p-7">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary-strong">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-4xl font-black text-border">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 border-t border-border bg-surface py-14 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold tracking-wider text-primary-strong uppercase">About &amp; Contact</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Have a question or custom idea?</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Message us with the product name, colour, quantity and delivery pincode. We&apos;ll confirm the price and
              timeline before you place the order.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "lg" })}
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
            </a>
            <a
              href={contactLinks.instagramDm}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              <InstagramIcon className="h-4 w-4" /> Instagram DM
            </a>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-layers border-t border-border py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">Let&apos;s Make Something Meaningful</h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground sm:text-lg">
            Browse our ready-to-print favorites or share a custom idea — we&apos;ll print it with care at a fair price.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/products" className={buttonVariants({ size: "lg" })}>
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/customize" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Custom 3D Print
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Have a question or just want to say hello?{" "}
            <Link href="#contact" className="font-semibold text-primary-strong underline-offset-4 hover:underline">
              Reach out to us
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
