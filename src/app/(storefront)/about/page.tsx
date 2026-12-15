import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, MapPin, Moon, Printer, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { contactLinks, site } from "@/config/site";
import { teamMembers } from "@/config/team";
import { breadcrumbJsonLd, createPageMetadata, OG_BANNERS, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us | Born at 2 AM in Chennai",
  description: `How ${site.name} began at 2 AM in Chennai: five friends, one Bambu Lab A1, and a mission built on human emotions over money.`,
  path: "/about",
  banner: "about",
  keywords: [
    "About TheLayerUp",
    "Chennai 3D printing studio",
    "Bambu Lab A1 India",
    "custom 3D prints Chennai",
    "TheLayerUp founders",
  ],
});

const timeline = [
  {
    time: "Oct 10, 2026 · 2:00 AM",
    title: "The 2 AM spark and our first printer",
    body: 'Early morning on October 10, Dino (Pragathiswar) casually asked, "Can we start a 3D printing business?" Kavin and Mohan Kumar didn\'t hesitate for a second. We decided on the name TheLayerUp within a couple of hours and bought our very first 3D printer right away.',
  },
  {
    time: "Oct 10, 2026 · Still 2:00 AM",
    title: "The co-founder who slept through it",
    body: "Aravind wasn't even awake. He was sleeping peacefully while we drafted him into the company anyway because we knew he's our guy. He woke up a partner.",
  },
  {
    time: "Oct 11, 2026",
    title: "Domain bought, website built",
    body: "No waiting around for the 'perfect' moment. The very next day, October 11, Kavin bought the domain and built the website from scratch.",
  },
  {
    time: "Oct 13, 2026",
    title: "Live on Instagram & YouTube",
    body: "We officially started posting our prints online on Instagram and YouTube on October 13, 2026. Customers quickly started reaching out and loving the print quality.",
  },
  {
    time: "Dec 3, 2026",
    title: "Monisha joins & Resin Art merges in",
    body: "Monisha had already been helping us through our early days while running her own resin art and craft work. On December 3, she officially joined the team and merged her brand into TheLayerUp. Because of her, we now craft custom resin art, gifts, and keepsakes alongside 3D printing.",
  },
];

const promises = [
  {
    num: "01",
    title: "Human emotions first",
    body: "Money is always secondary. Whether it's a gift, a custom keepsake, or a desk piece, we print for the feeling when someone opens the box.",
  },
  {
    num: "02",
    title: "Best-in-class quality",
    body: "No factory conveyor belts. Every single piece is sliced with care, printed cleanly, and checked by hand before it ever gets packed.",
  },
  {
    num: "03",
    title: "Reasonable, honest pricing",
    body: "Great 3D prints shouldn't feel out of reach. We keep our prices fair and transparent so anyone can bring an idea to life.",
  },
];

export default function AboutPage() {
  const aboutJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: `About ${site.name}`,
      url: `${site.url}/about`,
      description: `How ${site.name} began at 2 AM in Chennai: five friends, one Bambu Lab A1, and a mission built on human emotions over money.`,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${site.url}${OG_BANNERS.about.url}`,
        width: OG_BANNERS.about.width,
        height: OG_BANNERS.about.height,
      },
      mainEntity: {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        founder: teamMembers
          .filter((m) => m.role === "Co-Founder")
          .map((m) => ({
            "@type": "Person",
            name: m.name,
            jobTitle: `${m.role}, ${m.focus}`,
            description: m.bio,
            image: `${site.url}${m.image}`,
          })),
        member: teamMembers.map((m) => ({
          "@type": "Person",
          name: m.name,
          jobTitle: `${m.role}, ${m.focus}`,
          description: m.bio,
          image: `${site.url}${m.image}`,
        })),
      },
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
    ]),
  ];

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutJsonLd) }} />
      {/* Editorial Hero + Collectible Crew Strip */}
      <section className="bg-layers relative overflow-hidden border-b border-border pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-muted-foreground shadow-xs backdrop-blur-xs">
              <Moon className="h-3.5 w-3.5 text-primary-strong" />
              <span>Est. Oct 10, 2026 · 2:00 AM · Chennai, India</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
              Born at 2 AM.
              <br />
              <span className="text-gradient">Printed with Heart.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Five friends, one dialed-in Bambu Lab A1, and a simple conviction: human emotions matter more than money.
            </p>
          </div>

          {/* Staggered Clay Figurine Parade */}
          <div className="mt-12 sm:mt-16">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5">
              {teamMembers.map((member, index) => (
                <a
                  key={member.slug}
                  href={`#member-${member.slug}`}
                  className={`group flex flex-col overflow-hidden rounded-[1.75rem] border border-border/80 bg-[#f6e6d7] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-md dark:border-border dark:bg-[#f1dfce] ${
                    index % 2 === 1 ? "lg:translate-y-4" : ""
                  } ${index === 4 ? "col-span-2 mx-auto w-[calc(50%-0.375rem)] sm:col-span-1 sm:w-full" : ""}`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <Image
                      src={member.image}
                      alt={`${member.name} clay figurine portrait`}
                      fill
                      priority={index < 3}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover object-bottom transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-black/5 bg-surface px-3.5 py-2.5 dark:border-border">
                    <span className="font-hand text-xl leading-none font-bold text-foreground">{member.shortName}</span>
                    <span className="text-[11px] font-medium text-muted-foreground">{member.tag}</span>
                  </div>
                </a>
              ))}
            </div>
            <p className="mt-6 text-center font-hand text-lg text-muted-foreground sm:mt-10">
              ↑ yep, that&apos;s all five of us. Click any figurine to meet the human behind it.
            </p>
          </div>
        </div>
      </section>

      {/* The 2 AM Origin Story Sticky Editorial Split */}
      <section className="py-16 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sticky Left Narrative Column */}
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <p className="text-xs font-semibold tracking-[0.18em] text-primary-strong uppercase">Our Origin Story</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.08]">
                No pitch deck.
                <br />
                Just a 2 AM spark.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Most businesses start with spreadsheets and investor slides. {site.name} started past midnight with
                friends talking big, moving fast, and pulling their sleeping buddy onto the founding roster before
                sunrise.
              </p>

              <blockquote className="mt-8 rounded-3xl border border-border bg-surface p-6">
                <p className="font-hand text-2xl leading-snug text-foreground sm:text-[1.65rem]">
                  &ldquo;Aravind had zero idea. He was sleeping peacefully, and we just decided he&apos;s our partner
                  anyway.&rdquo;
                </p>
                <footer className="mt-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  The night {site.name} was born
                </footer>
              </blockquote>
            </div>

            {/* Right Connected Storyline */}
            <div className="lg:col-span-7">
              <ol className="relative space-y-6 border-l border-border pl-6 sm:space-y-8 sm:pl-10">
                {timeline.map((step, i) => (
                  <li key={step.time} className="relative">
                    <span className="absolute top-6 -left-[calc(1.5rem+5px)] flex h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background sm:-left-[calc(2.5rem+5px)]" />
                    <div className="rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-primary/40 sm:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary-strong">
                          {step.time}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          0{i + 1} / 0{timeline.length}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold sm:text-2xl">{step.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto Band Human Emotions Over Money */}
      <section className="relative overflow-hidden bg-foreground py-16 text-background sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 14px)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Why We Exist
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.1]">
              Human emotions come first.
              <span className="block text-primary">Money is secondary.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-background/75 sm:text-lg">
              We&apos;re here on a mission to put genuinely great, finely finished 3D prints in your hands at an
              affordable, reasonable cost. Not inflated boutique prices, not rushed mass-market plastic.
            </p>
          </div>

          <div className="mt-12 grid gap-8 border-t border-background/15 pt-10 md:grid-cols-3 md:gap-10">
            {promises.map((item) => (
              <div key={item.num}>
                <span className="font-mono text-xs font-semibold tracking-widest text-primary">{item.num}</span>
                <h3 className="mt-2 font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-background/75">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Crew Full-Height 3:4 Clay Figurine Profiles */}
      <section className="py-16 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-primary-strong uppercase">The Crew</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Five people. One small studio.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Every message, slicer profile, and carefully wrapped parcel passes through these five pairs of hands in
              Chennai.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {teamMembers.map((member) => (
              <article
                id={`member-${member.slug}`}
                key={member.slug}
                className="group flex w-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-border/60 bg-[#f6e6d7]">
                  <Image
                    src={member.image}
                    alt={`${member.name} ${member.role} at ${site.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-bottom transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 rounded-full border border-black/10 bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#1c120c] shadow-xs backdrop-blur-xs">
                    {member.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold">{member.name}</h3>
                      <p className="mt-0.5 text-xs font-medium tracking-wide text-primary-strong uppercase">
                        {member.focus}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-surface-2 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                      {member.role}
                    </span>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Honest Single-Printer Workshop Spec Bento */}
      <section className="border-y border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary-strong uppercase">Our Setup</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              One printer. Zero shortcuts.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              We don&apos;t pretend to be a giant warehouse. Right now, we run a single, finely calibrated machine and
              that means every order gets real attention from first layer to final check.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* Main Machine Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-border bg-background p-7 sm:p-9 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary-strong">
                    <Printer className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary-strong">
                    01 Active Printer
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold sm:text-3xl">Bambu Lab A1 with AMS Combo</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Paired with the Automatic Material System (AMS), our A1 lets us print crisp multi-color designs,
                  smooth curves, and tight tolerances, tuned and watched over personally for every single customer
                  order.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6 text-xs font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary-strong" /> Multi-color AMS prints
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary-strong" /> Hand-checked before dispatch
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary-strong" /> {site.contact.city}
                </span>
              </div>
            </div>

            {/* Materials Column */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="rounded-3xl border border-border bg-background p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-display text-xl font-bold">
                    <Layers className="h-5 w-5 text-primary-strong" />
                    PLA Filament
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">Detail & Finish</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Plant-based and clean-printing, it&apos;s our go-to for lamps, gifts, figurines, desk decor, and sharp
                  everyday detail.
                </p>
              </div>

              <div className="rounded-3xl border border-border bg-background p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-display text-xl font-bold">
                    <Layers className="h-5 w-5 text-primary-strong" />
                    PETG Filament
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">Strength & Heat</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Impact-resistant and tougher against heat, it&apos;s chosen for functional brackets, everyday
                  organizers, and hard-working custom parts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Warm Closing CTA + Contact anchor (/contact redirects to /about#contact) */}
      <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-hand text-2xl text-primary-strong sm:text-3xl">Want something made just for you?</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s print something meaningful.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Browse our ready-to-order 3D prints and handmade resin art, customize your own idea, or message us directly
            on WhatsApp or Instagram anytime.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/products" className={buttonVariants({ size: "lg" })}>
              Explore 3D Prints
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/customize" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Bring a Custom Idea
            </Link>
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "ghost", size: "lg" })}
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
