import type { Metadata } from "next";
import Link from "next/link";
import { Printer, Users, Award, Rocket, Heart, Zap, Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/InquiryForms";
import { buttonVariants } from "@/components/ui/button";
import { contactLinks, site } from "@/config/site";

export const metadata: Metadata = {
  title: "About & Contact",
  description: `Learn about ${site.name} — our Chennai 3D printing & resin studio, process, and how to get in touch.`,
};

const values = [
  {
    icon: Heart,
    title: "Passion-Driven",
    description: "Every product is born from our love for design and 3D printing technology.",
  },
  {
    icon: Award,
    title: "Quality First",
    description: "We quality-check every single print before it reaches your doorstep.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Constantly experimenting with new materials, designs, and printing techniques.",
  },
  {
    icon: Users,
    title: "Customer-Centric",
    description: "Your satisfaction is our priority. We listen, adapt, and deliver.",
  },
];

// Facts about how we work — swap in real milestones (orders shipped, rating) once you have them.
const stats = [
  { value: "Chennai", label: "Designed & printed" },
  { value: "1 piece", label: "Minimum custom order" },
  { value: "3", label: "Materials: PLA, PETG, Silk PLA" },
  { value: "24 h", label: "Custom quote turnaround" },
];

const contactDetails = [
  { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
  { icon: Phone, label: "Phone", value: site.contact.phone, href: contactLinks.phone },
  { icon: MapPin, label: "Studio", value: site.contact.city },
  { icon: Clock, label: "Hours", value: "Mon – Sat, 10 AM – 7 PM IST" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-layers relative border-b border-border py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary-strong">
            <Printer className="h-3.5 w-3.5" />
            <span>Our Story</span>
          </div>
          <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
            Crafting the Future,
            <br />
            <span className="text-gradient">One Layer at a Time</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            We started with a simple idea — make beautifully designed, functional products accessible to everyone using
            the power of 3D printing. What began as a hobby is growing into a studio for anyone who wants something made
            just for them.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#contact" className={buttonVariants({ size: "lg" })}>
              <MessageCircle className="h-4 w-4" />
              Contact Us
            </a>
            <Link href="/products" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Browse Products
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold sm:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-bold">What We Stand For</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {values.map((value) => (
              <div key={value.title} className="rounded-3xl border border-border bg-surface p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-border bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-center text-3xl font-bold">Our Process</h2>
          <p className="mb-10 text-center text-muted-foreground">How we go from idea to your doorstep</p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            {[
              {
                step: "01",
                title: "Design",
                desc: "Every product starts as a digital 3D model, carefully designed for both aesthetics and functionality.",
              },
              {
                step: "02",
                title: "Print & QC",
                desc: "We 3D print using premium materials and inspect every piece for quality before packaging.",
              },
              {
                step: "03",
                title: "Ship",
                desc: "Securely packed and shipped across India with real-time tracking so you know exactly when it arrives.",
              },
            ].map((item) => (
              <div key={item.step} className="relative rounded-3xl border border-border bg-background p-6">
                <div className="mb-4 text-5xl font-black text-border">{item.step}</div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-4xl">Say hello</h2>
          <p className="mt-2 text-muted-foreground">
            Questions, custom ideas, bulk orders, collaborations — we usually reply within a day.
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-10">
            <div className="min-w-0 rounded-3xl border border-border bg-surface p-6 sm:p-8">
              <ContactForm />
            </div>

            <div className="min-w-0 space-y-4">
              {contactDetails.map((item) => {
                const content = (
                  <>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary-strong">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{item.label}</p>
                      <p className="truncate text-sm text-muted-foreground">{item.value}</p>
                    </div>
                  </>
                );
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 hover:border-primary/50"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4"
                  >
                    {content}
                  </div>
                );
              })}

              <div className="rounded-3xl bg-foreground p-6 text-background">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <MessageCircle className="h-5 w-5 text-primary" /> Chat on WhatsApp
                </h3>
                <p className="mt-2 text-sm opacity-75">Quickest way to ask about pricing, orders or a custom idea.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={contactLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants()}
                  >
                    Open WhatsApp
                  </a>
                  <a
                    href={contactLinks.instagramDm}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({
                      variant: "outline",
                      className: "border-background/30 bg-transparent text-background hover:bg-background/10",
                    })}
                  >
                    Instagram DM
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Rocket className="mx-auto mb-5 h-11 w-11 text-primary" />
          <h2 className="text-3xl font-bold">Ready to Explore?</h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Check out our 3D prints and resin art collection.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/products" className={buttonVariants({ size: "lg" })}>
              Browse 3D Prints
            </Link>
            <Link href="/resin-art" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Explore Resin Art
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
