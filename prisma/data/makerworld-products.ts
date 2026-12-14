// Retail products exported from the MakerWorld "Printed" collection (37508585).
// `npm run products:makerworld` creates any that don't exist yet as hidden drafts
// (price 0, stock 0, not live) with the exported preview image, and attaches preview
// images to matching price-chart drafts that don't have photos yet.
// It never overwrites existing products or existing photos, so edits in Admin are safe.
//
// Left out on purpose (5 workshop / Bambu Lab A1 printer parts):
//   - E26 E27 Pendant Light Retainer Ring (40mm - 2.6mm)
//   - Measurement for 1.75mm filaments, 10min print
//   - A1, A1 mini square extruder fan protective cover
//   - A1 Bin Minimal Design
//   - Bed Plate Handle V4
//
// Before setting any draft live in Admin:
//   1. Verify the MakerWorld model's license permits commercial sales (and review IP risk).
//   2. Set selling price, stock, and sliced weight (g) for Shiprocket.
//   3. Replace low-res MakerWorld preview thumbnails with your own print photos where possible.

export type MakerWorldProduct = {
  slug: string;
  name: string;
  category: "lamps" | "planters" | "desk-tech" | "keychains" | "wall-art" | "gifts" | "figures" | "masks";
  material: string;
  color?: string;
  dimensions?: string;
  featured?: boolean;
  description: string;
  features: string[];
  image: string;
  sourceUrl: string;
};

const PLA = "PLA+";

export const makerworldProducts: MakerWorldProduct[] = [
  // ── Lamps & Lighting ────────────────────────────────────────────────────
  {
    slug: "led-christmas-tree",
    name: "LED Christmas Tree with Star",
    category: "lamps",
    material: PLA,
    color: "Green with gold star",
    featured: true,
    description:
      "A festive 3D-printed Christmas tree topped with a star and built-in ornaments, ready to glow with a tea light or fairy LEDs.",
    features: ["Festive tabletop decor", "Designed for warm LED lighting", "Great seasonal gift"],
    image: "/images/products/led-christmas-tree.webp",
    sourceUrl: "https://makerworld.com/en/models/2000792-christmas-tree-with-star-and-decorations-led",
  },

  // ── Planters & Vases ────────────────────────────────────────────────────
  {
    slug: "fractured-cup",
    name: "The Fractured Cup",
    category: "planters",
    material: PLA,
    description:
      "A modern textured vessel with a dramatic cracked-stone surface — works beautifully as a succulent planter, brush holder or pen cup.",
    features: ["Sculpted fractured-stone texture", "Works as a pen cup, brush holder or small planter"],
    image: "/images/products/fractured-cup.webp",
    sourceUrl: "https://makerworld.com/en/models/1669500-the-fractured-cup",
  },

  // ── Desk & Tech ─────────────────────────────────────────────────────────
  {
    slug: "minimalist-vertical-laptop-stand",
    name: "Minimalist Vertical Laptop Stand",
    category: "desk-tech",
    material: PLA,
    description: "A slim, space-saving vertical stand that holds your laptop upright to free up desk space.",
    features: ["Minimalist low-profile footprint", "Ideal for docked desktop setups"],
    image: "/images/products/minimalist-vertical-laptop-stand.webp",
    sourceUrl: "https://makerworld.com/en/models/1698059-fast-light-minimalist-vertical-laptop-stand",
  },
  {
    slug: "heavy-duty-vertical-laptop-stand",
    name: "Slatted Vertical Laptop Stand",
    category: "desk-tech",
    material: PLA,
    description: "A sturdy ribbed vertical stand that holds a laptop or tablet upright securely on your desk.",
    features: ["Wide ribbed base for extra stability", "Keeps your desk tidy when docked"],
    image: "/images/products/heavy-duty-vertical-laptop-stand.webp",
    sourceUrl: "https://makerworld.com/en/models/1075604-laptop-vertical-stand",
  },
  {
    slug: "galaxy-watch-under-desk-charger",
    name: "Samsung Galaxy Watch Under-Desk Slide-Out Charger Mount",
    category: "desk-tech",
    material: PLA,
    description:
      "A hidden slide-out tray that mounts beneath your desk to hold your Samsung Galaxy Watch charging puck neatly out of sight.",
    features: [
      "Mounts under the desk to clear surface clutter",
      "Slides out smoothly when charging",
      "Charging puck not included",
    ],
    image: "/images/products/galaxy-watch-under-desk-charger.webp",
    sourceUrl: "https://makerworld.com/en/models/1831788-samsung-galaxy-watch-under-desk-slide-out-charger",
  },
  {
    slug: "minimalist-desk-organizer",
    name: "Minimalist Desk Organiser & Phone Stand",
    category: "desk-tech",
    material: PLA,
    featured: true,
    description:
      "A compact all-in-one desk caddy with an angled phone stand, pen cup and catch-all tray for small essentials.",
    features: [
      "Angled phone slot for notifications and calls",
      "Dedicated pen and stationery cup",
      "Clean minimalist look",
    ],
    image: "/images/products/minimalist-desk-organizer.webp",
    sourceUrl: "https://makerworld.com/en/models/3050610-minimalist-desk-organizer-phone-stand-pen-holder",
  },
  {
    slug: "einstein-rosen-bridge-sculpture",
    name: "Einstein–Rosen Bridge Optical Sculpture",
    category: "desk-tech",
    material: PLA,
    color: "White",
    featured: true,
    description:
      "A striking geometric wireframe sculpture illustrating a wormhole grid — an eye-catching conversation piece for desks and bookshelves.",
    features: ["Clean geometric grid structure", "Great gift for physics and sci-fi fans"],
    image: "/images/products/einstein-rosen-bridge-sculpture.webp",
    sourceUrl: "https://makerworld.com/en/models/3075445-einstein-rosen-bridge-geometry-optical-sculpture",
  },

  // ── Keychains ───────────────────────────────────────────────────────────
  {
    slug: "daisy-keychain",
    name: "Daisy Keychain",
    category: "keychains",
    material: PLA,
    color: "White and yellow",
    dimensions: "5.5 × 5.5 cm",
    featured: true,
    description: "A cheerful white daisy keychain with a bright yellow centre for your keys, backpack or tote.",
    features: ["Two-colour print", "Lightweight everyday accessory"],
    image: "/images/products/daisy-keychain.webp",
    sourceUrl: "https://makerworld.com/en/models/3010296-daisy-keychain-no-ams-no-supports",
  },

  // ── Wall Art ────────────────────────────────────────────────────────────
  {
    slug: "spider-man-light-switch-decor",
    name: "Spider-Man Light Switch Decor",
    category: "wall-art",
    material: PLA,
    color: "Black",
    description: "A matte-black Spider-Man silhouette designed to perch right beside your wall switch plate.",
    features: ["Fits standard wall switch plates", "Lightweight — mounts easily with double-sided tape"],
    image: "/images/products/spider-man-light-switch-decor.webp",
    sourceUrl: "https://makerworld.com/en/models/139078-light-switch-decor-spiderman",
  },
  {
    slug: "corner-spider-web-decor",
    name: "Corner Spider Web with Hanging Spider",
    category: "wall-art",
    material: PLA,
    color: "Black",
    description:
      "A dramatic geometric spider web that fits neatly into a shelf or door-frame corner, complete with a dangling spider.",
    features: [
      "Fits 90° shelf or frame corners",
      "Includes hanging spider accent",
      "Great for gaming rooms and Halloween",
    ],
    image: "/images/products/corner-spider-web-decor.webp",
    sourceUrl: "https://makerworld.com/en/models/3371524-corner-spider-web-with-realistic-hanging-spider",
  },

  // ── Gifts & Accessories ─────────────────────────────────────────────────
  {
    slug: "toothbrush-head-case",
    name: "Snap-On Toothbrush Head Case",
    category: "gifts",
    material: PLA,
    description: "A compact clip-on cover that keeps your toothbrush head clean in a backpack or travel pouch.",
    features: ["Hinged snap closure", "Vented cover for quick drying", "Lightweight for travel"],
    image: "/images/products/toothbrush-head-case.webp",
    sourceUrl: "https://makerworld.com/en/models/1188207-toothbrush-case",
  },
  {
    slug: "sliding-toothbrush-travel-box",
    name: "Sliding-Lid Travel Toothbrush Box",
    category: "gifts",
    material: PLA,
    description: "A full-length travel toothbrush storage case with a smooth sliding lid to keep your brush clean.",
    features: ["Full-length protection", "Secure sliding closure", "Compact for carry-on bags"],
    image: "/images/products/sliding-toothbrush-travel-box.webp",
    sourceUrl: "https://makerworld.com/en/models/3160419-storage-toothbrush-box-sliding-closure",
  },
  {
    slug: "thumb-book-page-holder",
    name: "Thumb Book Page Holder",
    category: "gifts",
    material: PLA,
    description:
      "A comfortable thumb ring that holds paperback and hardcover pages open so you can read easily with one hand.",
    features: ["One-handed reading comfort", "Smooth rotating centre ring", "Great gift for book lovers"],
    image: "/images/products/thumb-book-page-holder.webp",
    sourceUrl: "https://makerworld.com/en/models/1687004-book-page-holder-v3",
  },
  {
    slug: "frost-rose-ring",
    name: "Sculpted Rose Ring",
    category: "gifts",
    material: PLA,
    color: "White",
    description: "A delicate 3D-printed statement ring crowned with a finely sculpted blooming rose.",
    features: ["Detailed sculpted rose motif", "Lightweight wear"],
    image: "/images/products/frost-rose-ring.webp",
    sourceUrl: "https://makerworld.com/en/models/3041489-su-shuang-mei-que-frost-rose-sanctum",
  },
  {
    slug: "rose-bookmark",
    name: "Rose Bookmark",
    category: "gifts",
    material: PLA,
    color: "Red",
    description: "An ultra-slim bookmark topped with a sculpted 3D rose that peeks out from the top of your book.",
    features: ["Feather-light slim clip", "Doesn't crease pages", "Thoughtful gift for readers"],
    image: "/images/products/rose-bookmark.webp",
    sourceUrl: "https://makerworld.com/en/models/3188793-rose-bookmark-only-3g-fast-print",
  },
  {
    slug: "owl-moon-hair-brooch",
    name: "Owl & Crescent Moon Hair Brooch",
    category: "gifts",
    material: PLA,
    color: "Black",
    description:
      "An ornate twisted-branch hair bun brooch featuring a perched owl and moon phases, held securely with a matching hair stick.",
    features: ["Includes matching hair pin", "Lightweight gothic-inspired design"],
    image: "/images/products/owl-moon-hair-brooch.webp",
    sourceUrl: "https://makerworld.com/en/models/2445691-hair_brooch_002",
  },
  {
    slug: "butterfly-hair-pin",
    name: "Butterfly Hair Pin",
    category: "gifts",
    material: PLA,
    color: "White",
    description: "A delicate openwork butterfly hair pin that adds a subtle floral accent to buns and half-up styles.",
    features: ["Lightweight and comfortable", "Detailed cutout wing pattern"],
    image: "/images/products/butterfly-hair-pin.webp",
    sourceUrl: "https://makerworld.com/en/models/2380774-butterfly-hair-pin",
  },

  // ── Figures & Toys ──────────────────────────────────────────────────────
  {
    slug: "mini-articulated-shark",
    name: "Mini Articulated Shark",
    category: "figures",
    material: PLA,
    description: "A cute pocket-sized shark with flexible articulated segments that wiggle in your hand.",
    features: ["Print-in-place moving segments", "Fun desk companion and fidget toy"],
    image: "/images/products/mini-articulated-shark.webp",
    sourceUrl: "https://makerworld.com/en/models/2215005-mini-shark-articulated",
  },
  {
    slug: "project-hail-mary-rocky-figure",
    name: "Project Hail Mary Rocky Figure",
    category: "figures",
    material: PLA,
    description:
      "A detailed collectible figure inspired by Rocky from Project Hail Mary, ready for your sci-fi bookshelf or desk.",
    features: ["Textured carapace detail", "Great collectible for sci-fi book fans"],
    image: "/images/products/project-hail-mary-rocky-figure.webp",
    sourceUrl: "https://makerworld.com/en/models/2584372-project-hail-mary-figure-best-print-profile",
  },
  {
    slug: "mini-infinite-cube",
    name: "Mini Infinite Cube",
    category: "figures",
    material: PLA,
    description:
      "A tiny geometric optical-illusion cube that looks impossible from every angle — a fun pocket desk ornament.",
    features: ["Pocket-sized geometric illusion", "Crisp precision-printed edges"],
    image: "/images/products/mini-infinite-cube.webp",
    sourceUrl: "https://makerworld.com/en/models/1109116-mini-infinite-cube",
  },
];

// Existing price-chart drafts that correspond to models in this MakerWorld export.
// The import script only attaches these preview images when the product has no photos yet.
// `publish: true` marks unique non-duplicate entries visible in the shop when `--publish` is passed.
export const makerworldMatchedImages: { slug: string; image: string; publish?: boolean; dimensions?: string }[] = [
  { slug: "santa-toy", image: "/images/products/santa-toy.webp", publish: true },
  { slug: "santa-toy-small", image: "/images/products/santa-toy.webp" },
  { slug: "robot-fidget", image: "/images/products/robot-fidget.webp", publish: true },
  { slug: "temple-frame", image: "/images/products/temple-frame.webp", publish: true },
  { slug: "one-piece-coaster-single", image: "/images/products/one-piece-coaster-set.webp" },
  { slug: "one-piece-coasters-set-of-2", image: "/images/products/one-piece-coaster-set.webp" },
  { slug: "one-piece-coasters-set-of-4", image: "/images/products/one-piece-coaster-set.webp" },
  { slug: "one-piece-coasters-full-set", image: "/images/products/one-piece-coaster-set.webp" },
  { slug: "goku-wall-art", image: "/images/products/goku-wall-art.webp", publish: true },
  { slug: "angel-wings", image: "/images/products/angel-wings.webp", publish: true },
  { slug: "ninja-pen-holder", image: "/images/products/ninja-pen-holder.webp", publish: true },
  { slug: "batarang", image: "/images/products/batarang.webp", publish: true, dimensions: "14 × 5 cm" },
];

// Homepage reel products (already have real photos + full reel videos) to publish alongside MakerWorld items.
export const reelPublishSlugs: { slug: string; featured?: boolean }[] = [
  { slug: "swirl-lamp", featured: true },
  { slug: "gopuram-glow", featured: true },
  { slug: "one-piece-coasters" },
  { slug: "wavy-clock", featured: true },
  { slug: "name-sign", featured: true },
];
