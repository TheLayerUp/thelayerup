"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Download, Minus, Plus, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { contactLinks, site, whatsappLink } from "@/config/site";
import { cn, formatPrice } from "@/lib/utils";
import {
  customizerColors,
  customizerDesigns,
  customizerFonts,
  fontUrl,
  CUSTOM_TEXT_PATTERN,
} from "@/config/customizer";
import {
  customKey,
  customPrice,
  customSpecSchema,
  describeCustom,
  designById,
  designerUrl,
  standText,
  standsUp,
  type CustomSpec,
} from "@/lib/customizer";
import { useCartStore } from "@/stores/cart-store";
import Preview3D, { type PreviewHandle } from "./Preview3D";

type Props = { initial: CustomSpec; canDownload: boolean };

export default function NameDesigner({ initial, canDownload }: Props) {
  const [spec, setSpec] = useState<CustomSpec>(initial);
  // What the shopper is typing; the preview follows it once it's valid.
  const [draft, setDraft] = useState(initial.text);
  const [qty, setQty] = useState(1);
  const [built, setBuilt] = useState<{ size: { x: number; y: number; z: number }; shrunk: boolean } | null>(null);
  const preview = useRef<PreviewHandle>(null);
  const { addItem, openCart } = useCartStore();
  const router = useRouter();

  const design = designById(spec.design);
  const showPricing = site.features.pricing;
  const price = customPrice(spec);
  const customShareUrl = `${site.url}${designerUrl(spec)}`;
  const customWhatsappHref = whatsappLink(
    `Hi ${site.name}! I designed a custom piece: ${describeCustom(spec)} (Qty: ${qty}). Preview: ${customShareUrl}. Could you share the price?`
  );
  const textError = (() => {
    const t = draft.replace(/\s+/g, " ").trim();
    if (!t) return "Type a name";
    if (!CUSTOM_TEXT_PATTERN.test(t)) return "Letters, numbers, spaces and & ' ! . - only";
    if (t.length > design.maxChars) return `Up to ${design.maxChars} characters`;
    return null;
  })();

  // Debounce typing so the preview isn't rebuilt on every key.
  useEffect(() => {
    if (textError) return;
    const t = setTimeout(() => setSpec((s) => ({ ...s, text: draft.replace(/\s+/g, " ").trim() })), 250);
    return () => clearTimeout(t);
  }, [draft, textError]);

  // Keep the URL shareable ("send me this design") without adding history entries.
  useEffect(() => {
    window.history.replaceState(null, "", designerUrl(spec));
  }, [spec]);

  // Load the fonts for the picker labels.
  useEffect(() => {
    for (const f of customizerFonts) {
      const face = new FontFace(`designer-${f.id}`, `url(${fontUrl(f.id)})`);
      face
        .load()
        .then((loaded) => document.fonts.add(loaded))
        .catch(() => {});
    }
  }, []);

  const update = (patch: Partial<CustomSpec>) => setSpec((s) => ({ ...s, ...patch }));

  const pickDesign = (id: CustomSpec["design"]) => {
    const next = designById(id);
    let text = draft.slice(0, next.maxChars);
    if (standsUp(id)) text = standText(text);
    setDraft(text);
    update({
      design: id,
      size: next.sizes.find((s) => s.id === spec.size)?.id ?? next.sizes[0].id,
      text: text.trim() || spec.text,
    });
  };

  const ready = !textError && draft.replace(/\s+/g, " ").trim() === spec.text;

  function add(buyNow: boolean) {
    const parsed = customSpecSchema.safeParse(spec);
    if (!parsed.success || !ready) {
      toast.error(parsed.success ? (textError ?? "Check your design") : parsed.error.issues[0].message);
      return;
    }
    const final = parsed.data as CustomSpec;
    addItem(
      {
        id: customKey(final),
        slug: "",
        name: describeCustom(final),
        price,
        image: preview.current?.snapshot() ?? "/images/placeholder-product.svg",
        maxStock: 20,
        custom: final,
      },
      qty
    );
    if (buyNow) {
      router.push("/checkout");
    } else {
      toast.success("Added to cart");
      openCart();
    }
  }

  function downloadStl() {
    const blob = preview.current?.exportStl();
    if (!blob) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${spec.design}-${spec.size}-${spec.text.replace(/[^A-Za-z0-9]+/g, "_")}.stl`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
      <div className="lg:sticky lg:top-28 lg:h-fit">
        <Preview3D ref={preview} spec={spec} onBuilt={setBuilt} />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
          <span>
            {built
              ? `Finished size about ${(built.size.x / 10).toFixed(1)} × ${(built.size.y / 10).toFixed(1)} × ${(built.size.z / 10).toFixed(1)} cm`
              : " "}
          </span>
          {built?.shrunk && <span className="text-warning">Long name: letters made smaller to fit</span>}
        </div>
        {canDownload && (
          <Button variant="outline" className="mt-3" onClick={downloadStl}>
            <Download className="h-4 w-4" /> Download STL (admin)
          </Button>
        )}
      </div>

      <div className="space-y-7">
        <Step n={1} title="Choose a design">
          <div className="grid grid-cols-2 gap-3">
            {customizerDesigns.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => pickDesign(d.id)}
                aria-pressed={spec.design === d.id}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-colors",
                  spec.design === d.id ? "border-primary bg-primary/10" : "border-border hover:border-foreground/30"
                )}
              >
                <span className="block font-semibold">{d.name}</span>
                {showPricing && (
                  <span className="mt-1 block text-xs text-muted-foreground">From {formatPrice(d.sizes[0].price)}</span>
                )}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{design.blurb}</p>
        </Step>

        <Step n={2} title="Type the name">
          <Input
            value={draft}
            onChange={(e) => setDraft(standsUp(spec.design) ? standText(e.target.value) : e.target.value)}
            maxLength={design.maxChars}
            placeholder="Your name"
            aria-label="Name to print"
            aria-invalid={Boolean(textError)}
            className="h-12 text-lg"
          />
          <p className={cn("mt-2 text-xs", textError ? "text-destructive" : "text-muted-foreground")}>
            {textError ??
              `${draft.trim().length}/${design.maxChars} characters${standsUp(spec.design) ? " · stands print in capitals so every letter stands on its own" : ""}`}
          </p>
        </Step>

        <Step n={3} title="Pick a font">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {customizerFonts.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => update({ font: f.id })}
                aria-pressed={spec.font === f.id}
                className={cn(
                  "truncate rounded-xl border px-3 py-3 text-lg transition-colors",
                  spec.font === f.id ? "border-primary bg-primary/10" : "border-border hover:border-foreground/30"
                )}
                style={{ fontFamily: `designer-${f.id}, sans-serif` }}
                title={f.name}
              >
                {spec.text || f.name}
              </button>
            ))}
          </div>
        </Step>

        <Step n={4} title="Choose colours">
          <ColorRow label="Letters" value={spec.textColor} onChange={(textColor) => update({ textColor })} />
          <ColorRow
            label={spec.design === "keychain" ? "Backing" : "Base"}
            value={spec.baseColor}
            onChange={(baseColor) => update({ baseColor })}
          />
        </Step>

        <Step n={5} title="Size">
          <div className="flex flex-wrap gap-2">
            {design.sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => update({ size: s.id })}
                aria-pressed={spec.size === s.id}
                className={cn(
                  "rounded-xl border px-4 py-2.5 text-left text-sm transition-colors",
                  spec.size === s.id ? "border-primary bg-primary/10" : "border-border hover:border-foreground/30"
                )}
              >
                <span className="block font-semibold">{s.label}</span>
                <span className="block text-xs text-muted-foreground">
                  {s.letterMm} mm letters{showPricing ? ` · ${formatPrice(s.price)}` : ""}
                </span>
              </button>
            ))}
          </div>
        </Step>

        <div className="rounded-3xl border border-border bg-surface p-5">
          {showPricing ? (
            <>
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Price</span>
                <span className="text-2xl font-bold">{formatPrice(price * qty)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                PLA+ · printed to order in 2–4 days · shipping calculated at checkout
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <div className="flex h-12 items-center justify-between rounded-xl border border-border sm:w-32">
                  <button
                    className="flex h-full w-10 items-center justify-center disabled:opacity-30"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-semibold tabular-nums">{qty}</span>
                  <button
                    className="flex h-full w-10 items-center justify-center disabled:opacity-30"
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    disabled={qty >= 20}
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button size="lg" className="flex-1" onClick={() => add(false)} disabled={!ready}>
                  <ShoppingBag className="h-4 w-4" /> Add to cart
                </Button>
              </div>
              <Button size="lg" variant="outline" className="mt-3 w-full" onClick={() => add(true)} disabled={!ready}>
                Buy now
              </Button>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold">Ask for pricing on WhatsApp or Instagram</p>
              <p className="mt-1 text-xs text-muted-foreground">
                PLA+ · printed to order in 2–4 days · we&apos;ll quote based on your design and delivery pincode
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <div className="flex h-12 items-center justify-between rounded-xl border border-border sm:w-32">
                  <button
                    className="flex h-full w-10 items-center justify-center disabled:opacity-30"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-semibold tabular-nums">{qty}</span>
                  <button
                    className="flex h-full w-10 items-center justify-center disabled:opacity-30"
                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                    disabled={qty >= 20}
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                {ready ? (
                  <a
                    href={customWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "glow", size: "lg", className: "flex-1" })}
                  >
                    <WhatsAppIcon className="h-4 w-4" /> Ask price on WhatsApp
                  </a>
                ) : (
                  <Button size="lg" variant="glow" className="flex-1" disabled>
                    <WhatsAppIcon className="h-4 w-4" /> Ask price on WhatsApp
                  </Button>
                )}
              </div>
              <a
                href={contactLinks.instagramDm}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline", size: "lg", className: "mt-3 w-full" })}
              >
                <InstagramIcon className="h-4 w-4" /> DM on Instagram
              </a>
            </>
          )}
          <ul className="mt-4 space-y-1.5 text-xs text-muted-foreground">
            {["We print exactly the name, font and colours you see", "Need a logo or a different design? "].map(
              (line, i) => (
                <li key={line} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                  <span>
                    {line}
                    {i === 1 && (
                      <Link href="/custom-order" className="font-medium text-primary-strong underline">
                        Request a custom print
                      </Link>
                    )}
                  </span>
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2 font-semibold">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-xs text-background">
          {n}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function ColorRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: CustomSpec["textColor"];
  onChange: (id: CustomSpec["textColor"]) => void;
}) {
  const current = customizerColors.find((c) => c.id === value);
  return (
    <div className="mb-3">
      <p className="mb-2 text-sm">
        {label}: <span className="font-medium">{current?.name}</span>
      </p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={`${label} colour`}>
        {customizerColors.map((c) => (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={value === c.id}
            aria-label={c.name}
            title={c.name}
            onClick={() => onChange(c.id)}
            className={cn(
              "h-9 w-9 rounded-full border-2 transition-transform",
              value === c.id ? "scale-110 border-primary ring-2 ring-primary/30" : "border-border"
            )}
            style={{ background: c.hex }}
          />
        ))}
      </div>
    </div>
  );
}
