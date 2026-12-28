// Turns a MakerWorld model into a shop listing. Pure text work with no I/O, so
// it's unit-tested in makerworld.test.ts. Fetching lives in src/server/makerworld.ts.

export type MakerWorldModel = {
  id: string;
  url: string;
  title: string;
  /** Creator's description as HTML. */
  summaryHtml: string;
  tags: string[];
  categories: string[];
  creator: string | null;
  license: string | null;
  photoUrls: string[];
  /** Filament used by the default print profile. */
  weightGrams: number | null;
  material: string | null;
};

export type Copy = { name: string; description: string; features: string[] };

const LINK = /^https?:\/\/(?:www\.)?makerworld\.com\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?models\/(\d{1,12})(?![\d])/i;

/** Model id from a MakerWorld model link, or null if it isn't one. */
export function parseModelId(link: string): string | null {
  return LINK.exec(link.trim())?.[1] ?? null;
}

/** Splits pasted text into links: one per line, or separated by spaces or commas. */
export function splitLinks(text: string): string[] {
  const parts = text
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => (/^(www\.)?makerworld\.com\//i.test(s) ? `https://${s}` : s));
  const seen = new Set<string>();
  return parts.filter((p) => {
    const key = parseModelId(p) ?? p;
    return !seen.has(key) && Boolean(seen.add(key));
  });
}

// ── Licences ────────────────────────────────────────────────────────────────

// Creative Commons licences without the NC (non-commercial) clause. MakerWorld's own
// "Standard Digital File" and "Exclusive" licences forbid selling prints, and anything
// we don't recognise is treated the same way.
const SELLABLE = new Set(["BY", "BY-SA", "BY-ND", "CC0", "CC0-1.0", "PUBLIC DOMAIN"]);

function licenseCode(license: string) {
  return license
    .trim()
    .toUpperCase()
    .replace(/^CC[ -](?=BY)/, "");
}

export function allowsSelling(license: string | null): boolean {
  return license !== null && SELLABLE.has(licenseCode(license));
}

/** The CC BY family requires crediting the designer wherever the work is shared. */
export function requiresCredit(license: string | null): boolean {
  return license !== null && /^BY(-|$)/.test(licenseCode(license));
}

export function licenseLabel(license: string | null): string {
  if (!license) return "Unknown licence";
  return requiresCredit(license) ? `CC ${licenseCode(license)}` : license;
}

// ── Text clean-up ───────────────────────────────────────────────────────────

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decodeEntities(s: string) {
  return s.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? whole;
    const n = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : "";
  });
}

function tidy(s: string) {
  return s
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F3FB}-\u{1F3FF}]/gu, "")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .trim();
}

// Talk meant for people printing the model, not for people buying the print.
const MAKER_TALK =
  /\b(ams|supports?|infill|nozzle|layers?|plates?|filaments?|stl|3mf|step files?|slicer|bambu\w*|makerworld|printables|thingiverse|patreon|youtube|instagram|boost\w*|download\w*|upload\w*|licen[cs]e\w*|remix\w*|profiles?|print|prints|printing|printable|printers?|printed (in|it|this|them|two|without|with|on|at|using)|fdm|perimeters?|adhesion|impression base|digital|claim|vase mode|only do this|important|problems?|lighter|heat|you need to|beginner|glue\w*|tolerances?|brim|raft|walls|0\.\d+ ?mm|points|comments?|like and|follow|rating|resell|redistribut\w*|commercial\w*|copyright|test(ed|ing)?|let me know|feel free|i|i'm|i've|my|me)\b|https?:|www\./i;

function htmlToBlocks(html: string) {
  const items: string[] = [];
  const text = html
    .replace(/<(boostme|script|style|table|h[1-6])\b[\s\S]*?<\/\1>/gi, "\n")
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, li: string) => {
      items.push(tidy(decodeEntities(li.replace(/<[^>]+>/g, " "))));
      return "\n";
    })
    .replace(/<br\s*\/?>|<\/(p|div|ul|ol|blockquote)>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  return { paragraphs: decodeEntities(text).split("\n").map(tidy).filter(Boolean), items: items.filter(Boolean) };
}

/** Rough check that text is English, by its share of very common English words. */
export function looksEnglish(text: string): boolean {
  const words = text.toLowerCase().match(/\p{L}+/gu) ?? [];
  if (words.length === 0) return false;
  const common = words.filter((w) => /^(the|and|with|for|is|a|an|of|to|your|this|it|in|on|or|that|as|you)$/.test(w));
  return common.length / words.length >= 0.12;
}

export function cleanName(title: string): string {
  const name = tidy(
    decodeEntities(title)
      .replace(/_/g, " ")
      .split(/\s*[|｜]\s*|\s+[-–—]\s+(?=(?:no|print|easy|support|ams|3mf|stl|free)\b)/i)[0]
      .replace(
        /[([][^)\]]*\b(ams|supports?|stl|3mf|print\w*|free|remix\w*|v\d+|update\w*|profile\w*)\b[^)\]]*[)\]]/gi,
        ""
      )
      .replace(/\b(no|without) (ams|supports?)\b|\bprint[- ]in[- ]place\b|\b(stl|3mf)\b/gi, "")
  )
    .replace(/^[\s\-–—,:]+|[\s\-–—,:]+$/g, "")
    .slice(0, 80)
    .trim();
  return name || tidy(title).slice(0, 80) || "Untitled print";
}

const MIN_DESCRIPTION = 60;
const MAX_DESCRIPTION = 600;

/**
 * Shop copy from the creator's own text, keeping only the sentences a shopper cares about.
 * `thin` means too little survived and a plain stand-in was used.
 */
export function cleanCopy(model: Pick<MakerWorldModel, "title" | "summaryHtml">): Copy & { thin: boolean } {
  const name = cleanName(model.title);
  const { paragraphs, items } = htmlToBlocks(model.summaryHtml);

  const kept: string[] = [];
  let length = 0;
  for (const p of paragraphs) {
    const sentences = (p.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) ?? []).map((s) => s.trim());
    // Sentences without an ending are headings or fragments, and not worth showing.
    const good = sentences.filter((s) => /[.!?]$/.test(s) && s.length > 20 && !MAKER_TALK.test(s));
    const room = good.filter((s) => (length += s.length + 1) <= MAX_DESCRIPTION);
    if (room.length) kept.push(room.join(" "));
  }
  const description = kept.join("\n\n");
  const features = items
    .filter((f) => f.length >= 6 && f.length <= 90 && !MAKER_TALK.test(f))
    .filter((f) => looksLatin(f))
    .slice(0, 5)
    .map((f) => f.replace(/[.;,]$/, ""));

  const thin = description.length < MIN_DESCRIPTION || !looksEnglish(description);
  return {
    name,
    description: thin ? `${name}, 3D printed to order in Chennai. Message us for sizes and colours.` : description,
    features: thin ? [] : features,
    thin,
  };
}

function looksLatin(s: string) {
  const letters = s.match(/\p{L}/gu) ?? [];
  return letters.length > 0 && letters.filter((c) => /\p{Script=Latin}/u.test(c)).length / letters.length > 0.8;
}

export function isReadableName(name: string) {
  return looksLatin(name);
}

// ── Category ────────────────────────────────────────────────────────────────

// Checked in order, so specific products win over generic words such as "stand".
const CATEGORY_WORDS: [slug: string, words: RegExp][] = [
  ["keychains", /key ?chains?|key ?rings?|bag charms?/i],
  ["masks", /\b(masks?|helmets?|cosplay)\b/i],
  ["lamps", /\b(lamps?|lanterns?|lamp ?shades?|lampshades?|night ?lights?|tea ?lights?|led|lighting)\b/i],
  ["planters", /\b(planters?|vases?|plant pots?|flower ?pots?|succulents?)\b/i],
  ["wall-art", /\bwall[ -]?(art|decor|hanging|mount(ed)?|panels?)\b|\bwall\b/i],
  [
    "desk-tech",
    /\b(desk|laptop|phone|tablet|headphones?|headset|cable|charger|pen|pencil|monitor|keyboard|controller|organi[sz]er|office)\b/i,
  ],
  [
    "figures",
    /\b(figures?|figurines?|statues?|toys?|fidgets?|articulated|flexi|miniatures?|dragon|sculptures?|animals?|characters?)\b/i,
  ],
];

/** Best category among the ones the shop has: title first, then tags, then MakerWorld's own category. */
export function guessCategory(model: Pick<MakerWorldModel, "title" | "tags" | "categories">, available: string[]) {
  for (const text of [model.title, model.tags.join(", "), model.categories.join(", ")]) {
    const hit = CATEGORY_WORDS.find(([slug, words]) => available.includes(slug) && words.test(text));
    if (hit) return hit[0];
  }
  return available.includes("gifts") ? "gifts" : available[0];
}

export function productSlug(name: string, modelId: string) {
  const slug = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/, "");
  return slug || `print-${modelId}`;
}
