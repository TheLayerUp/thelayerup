// Pure rules for personalised name prints: validation, price, label, cart key.
// No I/O, so the browser and the server agree, and it's unit-tested in customizer.test.ts.
import { z } from "zod";
import {
  CUSTOM_TEXT_PATTERN,
  customizerColors,
  customizerDesigns,
  customizerFonts,
  type CustomizerColorId,
  type CustomizerDesign,
  type CustomizerDesignId,
  type CustomizerFontId,
} from "@/config/customizer";

const ids = <T extends readonly { id: string }[]>(list: T) =>
  list.map((x) => x.id) as unknown as [T[number]["id"], ...T[number]["id"][]];

export const customSpecSchema = z
  .object({
    design: z.enum(ids(customizerDesigns)),
    size: z.string().min(1).max(4),
    text: z
      .string()
      .transform((v) => v.replace(/\s+/g, " ").trim())
      .pipe(
        z
          .string()
          .min(1, "Type a name")
          .max(20)
          .regex(CUSTOM_TEXT_PATTERN, "Letters, numbers, spaces and & ' ! . - only")
      ),
    font: z.enum(ids(customizerFonts)),
    textColor: z.enum(ids(customizerColors)),
    baseColor: z.enum(ids(customizerColors)),
  })
  .superRefine((spec, ctx) => {
    const design = designById(spec.design);
    if (!design.sizes.some((s) => s.id === spec.size)) {
      ctx.addIssue({ code: "custom", path: ["size"], message: "Pick a size" });
    }
    if (spec.text.length > design.maxChars) {
      ctx.addIssue({ code: "custom", path: ["text"], message: `Up to ${design.maxChars} characters` });
    }
    if (standsUp(spec.design) && spec.text !== standText(spec.text)) {
      ctx.addIssue({ code: "custom", path: ["text"], message: "Stands use capital letters (no !)" });
    }
  });

export type CustomSpec = {
  design: CustomizerDesignId;
  size: string;
  text: string;
  font: CustomizerFontId;
  textColor: CustomizerColorId;
  baseColor: CustomizerColorId;
};

/**
 * Free-standing letters can't have floating parts (the dot on an i or !), so stands
 * print in capitals. Keychains have a backing plate that holds every piece.
 */
export const standsUp = (design: CustomizerDesignId) => design === "stand";
export const standText = (text: string) => text.toUpperCase().replace(/!/g, "");

export function designById(id: CustomizerDesignId): CustomizerDesign {
  return customizerDesigns.find((d) => d.id === id) ?? customizerDesigns[0];
}

export function sizeOf(spec: Pick<CustomSpec, "design" | "size">) {
  const design = designById(spec.design);
  return design.sizes.find((s) => s.id === spec.size) ?? design.sizes[0];
}

const nameOf = <T extends readonly { id: string; name: string }[]>(list: T, id: string) =>
  list.find((x) => x.id === id)?.name ?? id;

/** Unit price in rupees, from config only. */
export const customPrice = (spec: CustomSpec) => sizeOf(spec).price;

export const customWeightGrams = (spec: CustomSpec) => sizeOf(spec).weightGrams;

/**
 * One line that tells the printer everything, stored as the order item's name so it
 * shows in emails, the admin, Shiprocket and store notifications without extra work.
 */
export function describeCustom(spec: CustomSpec): string {
  const design = designById(spec.design);
  const colours =
    spec.textColor === spec.baseColor
      ? nameOf(customizerColors, spec.textColor)
      : `${nameOf(customizerColors, spec.textColor)} letters on ${nameOf(customizerColors, spec.baseColor)}`;
  return `${design.name} (${sizeOf(spec).label}) · “${spec.text}” · ${nameOf(customizerFonts, spec.font)} · ${colours}`;
}

/** Same design → same cart line, so adding it twice bumps the quantity. */
export function customKey(spec: CustomSpec): string {
  return `custom:${[spec.design, spec.size, spec.font, spec.textColor, spec.baseColor, spec.text].join("|")}`;
}

/** Opens the designer with this exact design loaded (cart links, order pages, admin). */
export function designerUrl(spec: CustomSpec): string {
  const q = new URLSearchParams({
    design: spec.design,
    size: spec.size,
    text: spec.text,
    font: spec.font,
    text_color: spec.textColor,
    base_color: spec.baseColor,
  });
  return `/customize?${q}`;
}

/** Reads a design from the designer's URL, falling back to defaults for anything missing or invalid. */
export function specFromParams(params: Record<string, string | string[] | undefined>): CustomSpec {
  const get = (k: string) => {
    const v = params[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const design = customizerDesigns.find((d) => d.id === get("design")) ?? customizerDesigns[0];
  const fallback: CustomSpec = {
    design: design.id,
    size: design.sizes[0].id,
    text: standsUp(design.id) ? "PRIYA" : "Priya",
    font: customizerFonts[0].id,
    textColor: "white",
    baseColor: "pink",
  };
  const pick = <T extends string>(value: string | undefined, allowed: readonly { id: string }[], dflt: T): T =>
    allowed.some((x) => x.id === value) ? (value as T) : dflt;
  const raw = get("text");
  const text = raw && standsUp(design.id) ? standText(raw) : raw;
  return {
    design: design.id,
    size: pick(get("size"), design.sizes, fallback.size),
    text: text && text.length <= design.maxChars && CUSTOM_TEXT_PATTERN.test(text) ? text : fallback.text,
    font: pick(get("font"), customizerFonts, fallback.font),
    textColor: pick(get("text_color"), customizerColors, fallback.textColor),
    baseColor: pick(get("base_color"), customizerColors, fallback.baseColor),
  };
}
