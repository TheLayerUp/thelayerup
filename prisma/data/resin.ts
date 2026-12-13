// Real resin art products. Unlike the sample catalogue, these are always seeded.
// Photos live in public/images/resin-art/<folder>/, kept apart from the 3D print photos.
// Each section (category) has its own folder: see FOLDERS at the bottom of this file.
// Which section a product is in is decided by SECTION_OF at the bottom.
//
// A product with `photos: 0` is not seeded (no blank placeholder on the site).
//
// A product with `price: null` shows its size instead of a price, with an "Ask on WhatsApp"
// button, and can't be added to the cart. Fill in the price (in ₹) and re-run the seed,
// or set it in the admin panel, to start selling it.

export type ResinCategory = keyof typeof FOLDERS;

export type ResinProduct = {
  name: string;
  nameHi?: string;
  slug: string;
  category: ResinCategory | "resin-art" | "resin-rose-frames" | "resin-photo-frames" | "resin-plaques";
  /** Folder under public/images/resin-art/ (set from the category at the bottom of this file). */
  folder: string;
  /** Number of photos, named <slug>-1.jpg, <slug>-2.jpg, … The first is the cover. */
  photos: number;
  price: number | null;
  compareAtPrice?: number;
  stock: number;
  color: string;
  dimensions: string;
  weightGrams: number;
  featured?: boolean;
  description: string;
  features: string[];
};

// The sizes we make (from the owner, 2026-12-13). Use these for `dimensions`.
export const SIZES = {
  circleFrame: "Circle frame: 15 cm",
  crystalFrame: "Crystal frame: 10.5 cm",
  flowerFrame: "Flower frame: 11.5 cm",
  circleBig: "Circle big: 20 cm · 2 cm thick",
  hexagon: "Hexagon: 10.5 cm",
  heartWithStand: "Heart with stand: 13 cm · 2 cm wide",
  kuttySquare: "Kutty square: 5.5 cm",
  kolanthaKaal: "Kolantha kaal: 6.5 cm",
  spotify: "Spotify: 5.5 cm",
  spotifyBig: "Spotify big: 8.5 cm",
  bookmarkLarge: "Bookmark large: 20 cm",
  bookmarkMedium: "Bookmark medium: 15.5 cm",
  bookmarkSmall: "Bookmark small: 11 cm",
  bookmarkFeather: "Bookmark feather: 15.5 cm",
  smallHeartHeight: "Small heart: 4.5 cm high",
  alphabet: "Alphabet: 4 cm",
  smallAlphabet: "Small alphabet: 1.5 cm",
  heart: "Heart: 3.5 cm",
  circle: "Circle: 4 cm",
} as const;

// Move a design into another section (and its photo folder).
const NAME = { category: "resin-name-keychains", folder: "name-keychains" } as const;
const DOUBLE = { category: "resin-double-decker", folder: "double-decker" } as const;
const FRAME = { category: "resin-rose-frames", folder: "rose-frames" } as const;

export const resinProducts: ResinProduct[] = [
  // ── Keychains ────────────────────────────────────────────────
  {
    name: "Letter A – Ocean Keychain",
    nameHi: "ओशन लेटर कीचेन",
    slug: "letter-a-ocean-blue-starfish-keychain",
    category: "resin-keychains",
    folder: "keychains",
    photos: 0, // photo removed by owner 2026-12-13; hidden until a new one is added
    price: null,
    stock: 20,
    color: "Ocean blue & white",
    dimensions: SIZES.alphabet,
    weightGrams: 20,
    description:
      "Your initial in hand-poured ocean-blue resin, with real starfish, shells and a tiny gold seahorse set inside. Any letter A–Z: write your letter when you order.",
    features: ["Any letter A–Z", "Real starfish & shells inside", "Gold-tone ring & chain", "Approx. 4 cm letter"],
  },

  // ── Keychains with charms ────────────────────────────────────
  {
    name: "Letter M – Lilac Glitter Keychain with Zodiac Charm",
    nameHi: "ज़ोडिएक चार्म के साथ लाइलैक ग्लिटर लेटर कीचेन",
    slug: "letter-m-lilac-silver-glitter-zodiac-charm-keychain",
    category: "resin-charm-keychains",
    folder: "keychains-with-charms",
    photos: 1,
    price: null,
    stock: 20,
    color: "Lilac & silver glitter",
    dimensions: `${SIZES.alphabet} · 6 mm thick`,
    weightGrams: 25,
    description:
      "A lilac swirl letter fading into silver glitter, with a matching zodiac charm. Write your letter and zodiac sign when you order.",
    features: ["Any letter A–Z", "Zodiac charm of your choice", "Silver-tone ring & chain", "Approx. 4 cm letter"],
  },

  // ── Rose preservation ────────────────────────────────────────
  {
    name: "Rose Petal Name Keychain",
    nameHi: "गुलाब की पंखुड़ी वाला नाम कीचेन",
    slug: "rose-petal-name-charm-keychain",
    category: "resin-rose-keychains",
    folder: "rose-preservation",
    photos: 1,
    price: null,
    stock: 20,
    color: "Rose red & gold",
    dimensions: `${SIZES.circle} · 2.25 cm chain`,
    weightGrams: 25,
    description:
      "Real rose petals and gold flakes sealed in a round resin disc with your name in gold, plus a small tag charm for a date or number. Write the name and tag text when you order.",
    features: [
      "Real rose petals & gold flakes",
      "Your name in gold",
      "Tag charm with date or number",
      "Gold-tone ring & chain",
    ],
  },

  // ⚠️ Added 2026-12-13 from photos in Downloads, waiting for the owner to confirm each
  // photo is their own work before the site goes live. Remove any that aren't.
  ...[
    plain("Letter K – Clear Gold Leaf Keychain", "letter-k-clear-gold-leaf-keychain", "Crystal clear & gold leaf"),
    plain("Letter A – Pearl White & Gold Keychain", "letter-a-pearl-white-gold-keychain", "Pearl white & gold"),
    plain("Letter A – Ocean Blue & Gold Keychain", "letter-a-ocean-blue-gold-keychain", "Ocean blue, clear & gold"),
    plain(
      "Letters C, A, N, R, M, S – Pink Pearl & Gold Keychains",
      "letters-c-a-n-r-m-s-pink-pearl-gold-keychains",
      "Pink pearl, white & gold"
    ),
    plain("Letter A – Black & Gold Flake Keychain", "letter-a-black-gold-flake-keychain", "Black, clear & gold leaf", {
      photos: 0,
    }), // photo removed by owner
    plain(
      "Letters A & S – Double Initial Keychain",
      "letters-a-s-terracotta-white-gold-double-decker-keychain",
      "Terracotta, white & gold",
      {
        ...DOUBLE,
        description:
          "Two initials on one ring: perfect for couples or best friends. Write both letters when you order.",
        features: ["Any two letters A–Z", "Gold flakes", "Gold-tone ring & chains", "Approx. 4 cm letters"],
      }
    ),
    plain(
      "Letter R – Marble White & Gold Keychain",
      "letter-r-marble-white-gold-keychain",
      "Marble white, clear & gold"
    ),
    plain(
      "Letter Z – Black Glitter & Gold Keychain",
      "letter-z-black-glitter-gold-keychain",
      "Black glitter & gold leaf"
    ),
    plain(
      "Letter A – Crystal Clear Gold Keychain",
      "letter-a-crystal-clear-gold-keychain",
      "Crystal clear & gold leaf"
    ),
    plain(
      "Letter N – Black, Gold & Pearl Ombre Keychain",
      "letter-n-black-gold-pearl-ombre-keychain",
      "Black glitter, gold & pearl"
    ),
    plain("Letter M – Black Marble & Gold Keychain", "letter-m-black-marble-gold-keychain", "Black marble & gold leaf"),
    plain("Letter N – Golden Glitter Keychain", "letter-n-golden-glitter-keychain", "Clear & gold glitter"),
    plain(
      "Letter A – Black & Clear Gold Keychain",
      "letter-a-black-clear-gold-keychain",
      "Black glitter, clear & gold"
    ),
    plain(
      "Letters M, R, S, L – Maroon & Gold Keychains",
      "letters-m-r-s-l-maroon-gold-keychains",
      "Maroon & gold flakes"
    ),
    plain("Letter M – Rose Pink & Gold Keychain", "letter-m-rose-pink-gold-keychain", "Rose pink, clear & gold leaf"),
    plain("Letter B – Pearl Shimmer & Gold Keychain", "letter-b-pearl-shimmer-gold-keychain", "Pearl shimmer & gold"),
    plain(
      "Letter A – Black & Copper Gold Keychain",
      "letter-a-black-copper-gold-keychain",
      "Black & copper-gold flakes"
    ),
    plain(
      "Letter S – Silver Shimmer & Gold Keychain",
      "letter-s-silver-shimmer-gold-keychain",
      "Silver shimmer, clear & gold"
    ),
    plain(
      "Letter R – Gold Fade Black Glitter Keychain",
      "letter-r-gold-black-glitter-keychain",
      "Gold flakes & black glitter"
    ),
    plain("Letter Y – Blush & Gold Keychain", "letter-y-blush-pink-gold-keychain", "Blush pink & gold leaf"),

    charm(
      "Letter H – Pearl Charm Keychain",
      "letter-h-white-gold-pearl-charm-keychain",
      "White & gold leaf",
      "a pearl bead"
    ),
    charm(
      "Letter D – Pearl White Name Keychain with Heart Charm",
      "letter-d-pearl-white-gold-name-heart-charm-keychain",
      "Pearl white & gold",
      "a heart charm and a lobster clasp",
      {
        ...NAME,
        description:
          "A pearl-white letter with gold flakes, your name written in gold, a matching heart charm and a lobster clasp for bags. Write your letter and name when you order.",
      }
    ),
    charm(
      "Letter N – Ruby Swirl Keychain with Leaf Charm",
      "letter-n-ruby-red-white-leaf-charm-keychain",
      "Ruby red & white swirl",
      "a silver leaf charm"
    ),
    charm(
      "Letters M & A – Pink & Gold Keychain with Heart & Number Charms",
      "letters-m-a-pink-gold-heart-number-charm-keychain",
      "Pink, pearl & gold",
      "a heart charm and a number charm",
      {
        photos: 2,
        description:
          "A pink and pearl letter with gold flakes, a matching heart charm and an oval number charm (birthday, date or lucky number). Write your letter and number when you order.",
      }
    ),
    charm(
      "Letter S – Gold Ombre Keychain with Heart Charm",
      "letter-s-gold-black-heart-charm-keychain",
      "Gold glitter & black",
      "a gold-flake heart charm"
    ),
    charm(
      "Letter B – Pink Name Keychain with Heart Charm",
      "letter-b-pink-gold-name-heart-charm-keychain",
      "Pink marble",
      "a heart charm and a lobster clasp",
      {
        ...NAME,
        description:
          "A pink marble letter with your name written in gold, a matching heart charm and a lobster clasp for bags. Write your letter and name when you order.",
      }
    ),
    charm(
      "Letter V – Emerald Keychain with Star Charm",
      "letter-v-emerald-green-gold-star-charm-keychain",
      "Emerald green, clear & gold",
      "a star charm and a lobster clasp"
    ),
    charm(
      "Letter A – Black & Clear Keychain with Crystal Heart Charm",
      "letter-a-black-clear-gold-heart-charm-keychain",
      "Black, clear & gold leaf",
      "a clear gold-leaf heart charm"
    ),
    charm(
      "Letter J – Rose Gold Flake Keychain with Zodiac Charm",
      "letter-j-clear-rose-gold-zodiac-charm-keychain",
      "Clear & rose-gold flakes",
      "a round zodiac charm"
    ),
    charm(
      "Letter S – Black & Gold Keychain with Mini Initial Charm",
      "letter-s-black-gold-mini-initial-charm-keychain",
      "Black & gold leaf",
      "a mini initial charm and a gold bead",
      {
        dimensions: `${SIZES.alphabet} · ${SIZES.smallAlphabet}`,
      }
    ),
    charm(
      "Letter A – Black & Gold Keychain with Moon & Heart Charms",
      "letter-a-black-gold-moon-heart-charm-keychain",
      "Black, clear & gold leaf",
      "a moon charm, a heart charm and a bead"
    ),
    charm(
      "Letter A – Cream, Gold & Black Keychain with Heart Charm",
      "letter-a-cream-gold-black-heart-charm-keychain",
      "Cream, gold & black",
      "a matching heart charm"
    ),
    charm(
      "Letter R – Navy & Silver Keychain with Crystal Heart Charm",
      "letter-r-navy-silver-heart-charm-keychain",
      "Navy, clear & silver leaf",
      "a clear silver-leaf heart charm"
    ),
    charm(
      "Letter A – Silver Shimmer Keychain with Moon Charm",
      "letter-a-silver-gold-moon-charm-keychain",
      "Silver shimmer & gold",
      "a matching moon charm"
    ),
    charm(
      "Letter A – Midnight Gold Keychain with Black Heart Charm",
      "letter-a-midnight-black-gold-heart-charm-keychain",
      "Black & gold leaf",
      "a black & gold heart charm",
      {
        photos: 0, // photo removed by owner 2026-12-13
      }
    ),
  ],

  // ⚠️ Added 2026-12-13 from "WhatsApp Unknown 2026-12-13 at 3.36.28 PM.zip", same check as above.
  ...[
    plain("Black & White Name Letter Keychain", "black-white-name-letter-keychain", "Black or white with gold flakes", {
      ...NAME,
      description:
        "Your initial in black or pearl white resin with gold flakes, with your name written in gold on the letter. Write your letter, colour and name when you order.",
      features: ["Any letter A–Z", "Your name in gold", "Black or white", "Approx. 4 cm letter"],
    }),
    plain("Couple Half-Heart Keychains", "couple-half-heart-keychains", "Clear gold & purple", {
      category: "resin-couple-keychains",
      folder: "couple-keychains",
      description:
        "A pair of half-heart keychains that fit together, one for each of you, with initials or names inside. Write both names when you order.",
      features: ["Set of 2", "Hearts fit together", "Names or initials", "Gold-tone rings"],
      dimensions: SIZES.heart,
    }),
    charm(
      "Pearl White Name Letter Keychain with Leaf Charm",
      "pearl-white-name-letter-leaf-charm-keychain",
      "Pearl white & gold",
      "a gold leaf charm",
      {
        ...NAME,
        description:
          "A pearl-white letter with gold flakes and your name written in gold, finished with a gold leaf charm. Write your letter and name when you order.",
      }
    ),
    charm(
      "Letter A – Blue Glitter Double Decker Keychain",
      "letter-a-blue-glitter-double-decker-keychain",
      "Blue glitter & clear",
      "a round name disc",
      {
        ...DOUBLE,
      }
    ),
    charm(
      "Letter N – Clear Gold Double Decker Keychain",
      "letter-n-clear-gold-double-decker-keychain",
      "Clear & gold leaf",
      "a round name disc",
      {
        ...DOUBLE,
      }
    ),

    rose("Letters S & A – Rose Preservation Alphabet Keychain", "letters-s-a-rose-red-gold-keychain", {
      description:
        "Real rose petals sealed inside your initial, with a gold-tone ring. Any letter A–Z: write your letter when you order.",
      features: ["Any letter A–Z", "Real rose petals", "Gold-tone ring & chain", "Size: 4 cm"],
      dimensions: SIZES.alphabet,
    }),
    rose("Letter A – Rose Double Decker Keychain", "letter-a-ruby-red-rose-double-decker-keychain", {
      ...DOUBLE,
      description:
        "A ruby-red letter with real rose petals and gold flakes, plus a round disc with your name in gold. Write your letter and name when you order.",
      features: ["Any letter A–Z", "Name disc in gold", "Real rose petals", "Gold-tone ring"],
      dimensions: `${SIZES.alphabet} · ${SIZES.circle}`,
    }),
    rose("Rose & Gold Couple Name Keychain", "rose-gold-couple-name-keychain", {
      photos: 2,
      description:
        "A round keychain with rose petals, gold flakes and your two names in gold script. A sweet gift for couples. Write both names when you order.",
      features: ["Two names in gold", "Real rose petals & gold flakes", "Gold rim", "Size: 4 cm"],
      dimensions: SIZES.circle,
    }),
    rose("Rose Petal Wavy Name Keychain", "rose-petal-wavy-name-keychain", {
      description:
        "Real rose petals and gold flakes in a wavy-edged resin disc, with your name in gold (any language). Write the name when you order.",
      features: ["Name in any language", "Real rose petals & gold flakes", "Wavy edge", "Gold-tone ring & chain"],
    }),
    rose("Rose Heart Name & Date Keychain", "rose-heart-name-date-keychain", {
      description:
        "A heart or round keychain with real rose petals, your name and a special date in gold. Write the name and date when you order.",
      features: ["Name & date in gold", "Real rose petals", "Heart or round shape", "Size: 4 cm"],
      dimensions: "Keychain: 4 cm",
    }),

    // ── Rose preservation frames ──
    rose("Preserved Rose Circle Frame (15 cm)", "preserved-rose-circle-frame", {
      ...FRAME,
      description:
        "A real rose preserved forever in a 15 cm circle frame with a gold rim, your names and a special date. Tell us the names and date when you order.",
      features: ["Circle frame: 15 cm", "Real preserved rose", "Names & date in gold", "Gold rim"],
      dimensions: SIZES.circleFrame,
      weightGrams: 300,
    }),
    rose("Rose Petal Anniversary Crystal Frame (21 cm)", "rose-petal-anniversary-crystal-frame", {
      ...FRAME,
      description:
        "Pink rose petals, pearls and gold flakes in a 21 cm circle crystal frame, with your names, anniversary and date. Tell us the text when you order.",
      features: ["Circle crystal frame: 21 cm", "Real rose petals", "Pearl border", "Names, years & date in gold"],
      dimensions: "Circle crystal frame: 21 cm",
      weightGrams: 500,
    }),
    rose("Preserved Rose Pearl Crystal Frame (21 cm)", "preserved-rose-pearl-crystal-frame", {
      ...FRAME,
      description:
        "Preserved red roses in a 21 cm circle crystal frame with a pearl border, gold edge and your special date. Tell us the date when you order.",
      features: ["Circle crystal frame: 21 cm", "Real preserved roses", "Pearl border & gold edge", "Date in gold"],
      dimensions: "Circle crystal frame: 21 cm",
      weightGrams: 500,
    }),
    rose("Rose Petal Birthday Calendar Frame with Photo", "rose-petal-birthday-calendar-frame", {
      ...FRAME,
      description:
        "Rose petals around a calendar of the special month, with the date marked, a name, and your photo. Send the photo on WhatsApp after you order and write the name and date when you order.",
      features: ["Your photo inside", "Calendar with date marked", "Real rose petals", "Name in gold"],
      dimensions: "Circle frame (size coming soon)",
      weightGrams: 300,
    }),

    {
      name: "Gold Leaf Feather Bookmark",
      slug: "gold-leaf-feather-bookmark",
      category: "resin-art" as const,
      folder: "bookmarks" as const,
      photos: 1,
      price: null,
      stock: 20,
      color: "Clear & gold leaf",
      dimensions: SIZES.bookmarkFeather,
      weightGrams: 20,
      description: "A clear resin feather bookmark full of gold flakes, with a golden tassel.",
      features: ["Hand-poured resin", "Gold leaf flakes", "Golden tassel"],
    },
  ],
];

// ⚠️ Rose alphabet keychains pasted in chat 2026-12-13, waiting for the owner's photo check.
resinProducts.push(
  roseLetter(
    "Letters S & D – Pearl White Rose Petal Keychains",
    "letters-s-d-pearl-white-rose-petal-keychains",
    "Pearl white, clear & rose petals"
  ),
  roseLetter(
    "Letter J – Rose & Gold Keychain with Heart Charm",
    "letter-j-rose-gold-heart-charm-keychain",
    "Clear, rose petals & gold",
    {
      features: ["Any letter A–Z", "Real rose petals & gold flakes", "Matching heart charm", "Size: 4 cm"],
    }
  ),
  roseLetter(
    "Letter S – Clear Rose Petal & Gold Keychain",
    "letter-s-clear-rose-petal-gold-keychain",
    "Clear, rose petals & gold"
  ),
  roseLetter(
    "Letter A – Clear Rose, Pearl & Gold Keychain",
    "letter-a-clear-rose-pearl-gold-keychain",
    "Clear, rose petals, pearls & gold"
  ),
  roseLetter(
    "Letter R – Pearl White Rose Name Keychain",
    "letter-r-pearl-white-rose-name-keychain",
    "Pearl white, rose petals & gold",
    {
      description:
        "Your initial, half pearl white with your name and half real rose petals with gold flakes. Write your letter and name when you order.",
      features: ["Any letter A–Z", "Your name on the letter", "Real rose petals & gold flakes", "Size: 4 cm"],
    }
  ),
  roseLetter("Letter B – Rose Red & Gold Keychain", "letter-b-rose-red-gold-keychain", "Rose red & gold"),
  roseLetter(
    "Letters N, S, R, A – Maroon Rose & Gold Keychains",
    "letters-n-s-r-a-maroon-rose-gold-keychains",
    "Maroon rose petals & gold"
  ),
  roseLetter("Letter A – Clear Rose Petal Keychain", "letter-a-clear-rose-petal-keychain", "Clear & rose petals"),
  roseLetter(
    "Letter A – Ruby Rose & Gold Name Keychain with Heart Charm",
    "letter-a-ruby-rose-gold-name-heart-charm-keychain",
    "Ruby rose petals & gold",
    {
      description:
        "Your initial full of ruby rose petals and gold flakes, with your name written in gold and a matching heart charm. Write your letter and name when you order.",
      features: ["Any letter A–Z", "Your name in gold", "Matching heart charm", "Size: 4 cm"],
    }
  )
);

function roseLetter(name: string, slug: string, color: string, extra: Extra = {}): ResinProduct {
  const product = rose(name, slug, {
    dimensions: SIZES.alphabet,
    description: `Real rose petals sealed inside your initial, in ${color.toLowerCase()}. Any letter A–Z: write your letter when you order.`,
    features: ["Any letter A–Z", "Real rose petals", "Ring & chain included", "Size: 4 cm"],
    ...extra,
  });
  return { ...product, color };
}

// ⚠️ Bookmarks from "WhatsApp Unknown 2026-12-13 at 4.01.52 PM.zip", waiting for the owner's photo check.
const BOOKMARK_SIZES = `${SIZES.bookmarkLarge} · ${SIZES.bookmarkMedium} · ${SIZES.bookmarkSmall}`;
resinProducts.push(
  bookmark(
    "Name Bookmark – Gold Leaf",
    "name-bookmarks-gold-leaf",
    "Brown, peach, purple or pink with gold leaf",
    BOOKMARK_SIZES,
    {
      description:
        "A bookmark with your name in gold, half clear with gold leaf and half in the colour you choose (brown, peach, purple or pink). Tell us the name, colour and size when you order.",
      features: ["Your name in gold", "Choose your colour", "Gold leaf flakes", "Large, medium or small"],
    }
  ),
  bookmark(
    "Wine & Gold Ombre Bookmark with Tassel",
    "wine-gold-ombre-tassel-bookmark",
    "Pearl white, wine & gold",
    BOOKMARK_SIZES,
    {
      features: ["Pearl white to wine ombre", "Gold leaf flakes", "Gold tassel", "Large, medium or small"],
    }
  ),
  bookmark(
    "White Name Bookmark with Silver Tassel",
    "white-name-tassel-bookmark",
    "White, clear & gold",
    BOOKMARK_SIZES,
    {
      description:
        "A white and clear bookmark with your name in gold script, gold leaf flakes and a silver tassel. Tell us the name and size when you order.",
      features: ["Your name in gold", "Gold leaf flakes", "Silver tassel", "Large, medium or small"],
    }
  ),
  bookmark(
    "Believe Quote Bookmark – White & Gold",
    "believe-quote-white-gold-bookmark",
    "White & gold",
    BOOKMARK_SIZES,
    {
      description:
        'A white bookmark with "Believe" (or any word you like) in gold and gold leaf at both ends. Tell us the word and size when you order.',
      features: ["Any word or quote in gold", "Gold leaf flakes", "Large, medium or small"],
    }
  ),
  bookmark(
    "Clear & White Gold Leaf Feather Bookmarks",
    "clear-white-gold-feather-bookmarks",
    "Clear or white with gold leaf",
    SIZES.bookmarkFeather,
    {
      features: ["Feather shape", "Clear or white", "Gold leaf flakes", "Size: 15.5 cm"],
    }
  ),
  bookmark("Pink & Gold Feather Bookmark", "pink-gold-feather-bookmark", "Pink glitter & gold", SIZES.bookmarkFeather, {
    features: ["Feather shape", "Pink glitter fade", "Gold leaf flakes", "Size: 15.5 cm"],
  })
);

function bookmark(
  name: string,
  slug: string,
  color: string,
  dimensions: string,
  extra: Partial<Pick<ResinProduct, "description" | "features">> = {}
): ResinProduct {
  return {
    name,
    slug,
    category: "resin-bookmarks",
    folder: "bookmarks",
    photos: 1,
    price: null,
    stock: 20,
    color,
    dimensions,
    weightGrams: 20,
    description: `A hand-poured resin bookmark in ${color.toLowerCase()}. Tell us the size you want when you order.`,
    features: ["Hand-poured resin", "Gold leaf flakes"],
    ...extra,
  };
}

// Frames, clocks and plaques from Daffodil_Product_Photos.zip (2026-12-13).
resinProducts.push(
  decor("resin-photo-frames", "photo-frames", "Ocean Baby Birth Frame", "ocean-baby-birth-frame", 1, {
    color: "Ocean blue, sand & gold",
    dimensions: SIZES.circleBig,
    weightGrams: 900,
    description:
      "An ocean-wave frame with real shells and sand for your baby's birth details: name, photos, date, time, weight and blood group. Send the photos on WhatsApp after you order and write the details when you order.",
    features: ["3 photos of your baby", "Birth date, time, weight & blood group", "Real shells & sand", "Size: 20 cm"],
  }),
  decor("resin-photo-frames", "photo-frames", "Hanging Heart Birthday Frame", "hanging-heart-birthday-frame", 1, {
    color: "Pink & gold",
    dimensions: "Heart (size coming soon)",
    weightGrams: 500,
    description:
      "A pink heart frame with 3 photos, a birthday message and dried flowers, on a gold hanging chain. Send the photos on WhatsApp after you order and write the name and date when you order.",
    features: ["3 photos", "Birthday message & date", "Dried flowers", "Gold hanging chain"],
  }),
  decor("resin-photo-frames", "photo-frames", "Baby Announcement Heart Frame", "baby-announcement-heart-frame", 1, {
    color: "Pink, white & glitter",
    dimensions: "Heart: 15 cm high · 15 cm wide",
    weightGrams: 600,
    description:
      "A heart frame with the real pregnancy test sealed inside, the baby's name, date, weight, length and time of birth. Write the details when you order, and we'll message you on WhatsApp to collect the test.",
    features: ["Your pregnancy test inside", "Name & birth details", "Stand included", "Size: 15 cm"],
  }),
  decor("resin-photo-frames", "photo-frames", "Heart Timeline Frame", "heart-timeline-frame", 1, {
    color: "Purple, pearl & gold",
    dimensions: "Heart: 15 cm × 15 cm",
    weightGrams: 600,
    description:
      "A heart frame with 2 photos and your love story timeline: first meet, first chat, first photo, proposal and wedding day. Send the photos on WhatsApp after you order and write the dates when you order.",
    features: ["2 photos", "Your story timeline with dates", "Gold flakes", "Clear stand · 15 cm"],
  }),
  decor("resin-clocks", "clocks", "Photo Memory Wall Clock", "photo-memory-wall-clock", 1, {
    color: "Navy blue & gold",
    dimensions: "Wall clock (size coming soon)",
    weightGrams: 1200,
    description:
      "A navy wall clock with 12 of your photos in place of the numbers, plus names and a special date in gold. Send the 12 photos on WhatsApp after you order and write the names and date when you order.",
    features: ["12 photos", "Names & date in gold", "Silent clock movement", "Ready to hang"],
  }),
  decor("resin-plaques", "plaques", "Pearl Couple Name Plaque", "pearl-couple-name-plaque", 1, {
    color: "Pink pearl & gold",
    dimensions: "Plaque (size coming soon)",
    weightGrams: 700,
    description:
      "A pink pearl plaque with your two names joined by an infinity sign, pearls and dried flowers, on a wooden stand. Write both names when you order.",
    features: ["Two names", "Pearls & dried flowers", "Infinity heart design", "Stand included"],
  }),
  decor("resin-plaques", "plaques", "Strong Woman Plaque for Mum", "strong-woman-plaque-for-mum", 1, {
    color: "Pink, white & gold",
    dimensions: `${SIZES.circleBig.split(" · ")[0]} · 6 mm thick · 21.5 cm on stand`,
    weightGrams: 700,
    description:
      "\"I am a strong woman because [Mum's name] raised me. Love you Mum.\" A pink and white plaque with dried flowers and gold, on a white acrylic stand. Write Mum's name when you order.",
    features: ["Mum's name in gold", "Dried flowers", "White acrylic stand", "Size: 20 cm"],
  })
);

// From Daffodil_Product_Photos_All.zip (2026-12-13). The number is the photo's S.No in that zip;
// DAFFODIL_SOURCE is used to copy each photo into the site. Only photos that look like the
// owner's own work were added; Pinterest-style photos, screenshots, photos with another maker's
// mark, and the QR stands (real phone numbers) were left out.
const AGATE_SIZE = "Agate frame (size coming soon)";
const SQUARE_SIZE = "Square crystal frame: 21 cm";
const CLOCK_SIZE = "Wall clock (size coming soon)";
const DAFFODIL: [number, ResinCategory, string, string, string, string, string, string[]][] = [
  // [S.No, section, name, slug, colour, size, description, features]
  // ── Keychains
  [
    1,
    "resin-keychains",
    "Letters P, N, R, M, C, S – Swirl Keychains",
    "letters-p-n-r-m-c-s-swirl-keychains",
    "Teal, blue, pink & copper swirl",
    SIZES.alphabet,
    "Initials in swirled teal, blue, pink and copper glitter resin. Any letter A–Z: write your letter and colour when you order.",
    ["Any letter A–Z", "Many colours", "Silver-tone ring & chain", "Size: 4 cm"],
  ],
  [
    2,
    "resin-keychains",
    "Letter S – Ocean Wave Keychain",
    "letter-s-ocean-wave-keychain",
    "Ocean blue & white",
    SIZES.alphabet,
    "Your initial poured like an ocean wave in blue and white. Any letter A–Z: write your letter when you order.",
    ["Any letter A–Z", "Ocean wave design", "Silver-tone ring & chain", "Size: 4 cm"],
  ],
  [
    3,
    "resin-keychains",
    "Letters A, C, S, B, R, H, M – Colour & Gold Flake Keychains",
    "letters-a-c-s-b-r-h-m-colour-gold-flake-keychains",
    "Red, black, grey, green & copper flakes",
    SIZES.alphabet,
    "Half colour, half clear initials with copper-gold flakes. Any letter A–Z: write your letter and colour when you order.",
    ["Any letter A–Z", "Choose your colour", "Copper-gold flakes", "Size: 4 cm"],
  ],
  [
    4,
    "resin-keychains",
    "Letters J, L, G, R, S – Blue & Purple Swirl Keychains",
    "letters-j-l-g-r-s-blue-purple-swirl-keychains",
    "Blue, white & purple swirl",
    SIZES.alphabet,
    "Initials in blue-and-white or purple swirl resin. Any letter A–Z: write your letter and colour when you order.",
    ["Any letter A–Z", "Blue or purple swirl", "Silver-tone ring & chain", "Size: 4 cm"],
  ],
  [
    5,
    "resin-keychains",
    "Letters A & S – Copper Glitter & Ocean Keychains",
    "letters-a-s-copper-glitter-ocean-keychains",
    "Copper glitter, ocean blue & white",
    SIZES.alphabet,
    "Initials in copper glitter or ocean-wave blue. Any letter A–Z: write your letter and style when you order.",
    ["Any letter A–Z", "Copper glitter or ocean wave", "Ring & chain included", "Size: 4 cm"],
  ],
  [
    7,
    "resin-name-keychains",
    "Letter P – Emerald Swirl Name Keychain",
    "letter-p-emerald-swirl-keychain",
    "Emerald green & white swirl",
    SIZES.alphabet,
    "Your initial in emerald green and white swirl resin, with your name written on it. Any letter A–Z: write your letter and name when you order.",
    ["Any letter A–Z", "Your name on it", "Emerald swirl", "Silver-tone ring & chain", "Size: 4 cm"],
  ],
  [
    29,
    "resin-embossed-keychains",
    "Letters A & B – Blue Floral Initial Keychains",
    "letters-a-b-blue-gold-floral-initial-keychains",
    "Blue & gold",
    SIZES.circle,
    "A wavy-edged blue disc with your initial and flowers in gold. Any letter A–Z: write your letter when you order.",
    ["Any letter A–Z", "Gold floral initial", "Wavy edge", "Size: 4 cm"],
  ],
  [
    35,
    "resin-embossed-keychains",
    "Letter M – Purple Heart Floral Initial Keychain",
    "letter-m-purple-gold-heart-floral-initial-keychain",
    "Purple & gold",
    SIZES.heart,
    "A purple heart with your initial and flowers in gold. Any letter A–Z: write your letter when you order.",
    ["Any letter A–Z", "Gold floral initial", "Heart shape", "Size: 3.5 cm"],
  ],
  // ── Keychains with charms
  [
    30,
    "resin-embossed-keychains",
    "Letters V & M – Coral Floral Initial Keychains with Letter Charms",
    "letters-v-m-coral-gold-floral-initial-letter-charm-keychains",
    "Coral pink & gold",
    `${SIZES.circle} · ${SIZES.smallAlphabet}`,
    "A coral disc with your floral initial in gold, plus mini letter charms. Write your initial and the charm letters when you order.",
    ["Any letter A–Z", "Mini letter charms", "Gold-tone ring", "Size: 4 cm"],
  ],
  [
    31,
    "resin-embossed-keychains",
    "Letters A & R – Pink Floral Initial Keychains with Letter Charms",
    "letters-a-r-pink-gold-floral-initial-letter-charm-keychains",
    "Pink & gold",
    `${SIZES.circle} · ${SIZES.smallAlphabet}`,
    "A pink disc with your floral initial in gold, plus mini letter charms. Write your initial and the charm letters when you order.",
    ["Any letter A–Z", "Mini letter charms", "Gold-tone ring", "Size: 4 cm"],
  ],
  [
    32,
    "resin-embossed-keychains",
    "Letters N & S – Coral & Blue Floral Initial Keychains with Letter Charms",
    "letters-n-s-coral-blue-gold-floral-initial-letter-charm-keychains",
    "Coral or blue & gold",
    `${SIZES.circle} · ${SIZES.smallAlphabet}`,
    "A coral or blue disc with your floral initial in gold, plus mini letter charms. Write your initial, colour and charm letters when you order.",
    ["Any letter A–Z", "Coral or blue", "Mini letter charms", "Size: 4 cm"],
  ],
  [
    33,
    "resin-embossed-keychains",
    "Letter P – Plum Floral Initial Keychain with Heart Charm",
    "letter-p-plum-gold-floral-initial-heart-charm-keychain",
    "Plum & gold",
    SIZES.circle,
    "A wavy plum disc with your floral initial in gold and a matching heart charm. Write your letter when you order.",
    ["Any letter A–Z", "Matching heart charm", "Wavy edge", "Size: 4 cm"],
  ],
  [
    34,
    "resin-embossed-keychains",
    "Letters V, R, H – Floral Initial Keychains with Charms",
    "letters-v-r-h-red-plum-blue-gold-floral-initial-charm-keychains",
    "Red, plum or blue & gold",
    SIZES.circle,
    "Red, plum or blue discs with your floral initial in gold and a small charm. Write your letter, colour and charm when you order.",
    ["Any letter A–Z", "Choose your colour", "Charm included", "Size: 4 cm"],
  ],
  // ── Keychains with names
  [
    77,
    "resin-name-keychains",
    "Red Wavy Name Keychain",
    "red-gold-wavy-name-keychain",
    "Red & gold",
    SIZES.circle,
    "A red wavy-edged keychain with a gold rim and your name in white. Write the name when you order.",
    ["Your name", "Wavy edge", "Gold rim", "Size: 4 cm"],
  ],
  [
    81,
    "resin-name-keychains",
    "Red & White Gold-Rim Name Keychain",
    "red-white-gold-rim-name-keychain",
    "Red, white & gold",
    SIZES.circle,
    "A red and white keychain with a gold rim, gold flakes and your name in gold. Write the name when you order.",
    ["Your name in gold", "Gold flakes", "Gold rim", "Size: 4 cm"],
  ],
  // ── Keychains with names & charms
  [
    21,
    "resin-name-charm-keychains",
    "Red & Gold Wavy Name Keychain with Letter Charms",
    "red-gold-wavy-name-letter-charm-keychain",
    "Red, clear & gold",
    `${SIZES.circle} · ${SIZES.smallAlphabet}`,
    "A wavy red and clear keychain with gold flakes, your name in gold and red letter charms. Write the name and charm letters when you order.",
    ["Your name in gold", "Letter charms", "Gold flakes", "Size: 4 cm"],
  ],
  [
    46,
    "resin-name-charm-keychains",
    "Magenta Name Keychains with Letter Charm",
    "magenta-gold-name-letter-charm-keychains",
    "Magenta & gold",
    SIZES.circle,
    "Round magenta keychains with gold flakes, your name or a fun word, and a small letter charm. Write the text and letter when you order.",
    ["Any name or word", "Letter charm", "Gold flakes", "Size: 4 cm"],
  ],
  [
    80,
    "resin-name-charm-keychains",
    "Pink Wavy Couple Name Keychain with Heart Charm",
    "pink-gold-wavy-couple-name-heart-charm-keychain",
    "Pink & gold",
    SIZES.circle,
    "A pink wavy keychain with a gold rim, two names joined by an infinity heart, and a pink heart charm. Write both names when you order.",
    ["Two names", "Infinity heart design", "Heart charm", "Size: 4 cm"],
  ],
  // ── Photo keychains
  [
    17,
    "resin-photo-keychains",
    "Photo & Name Keychain Gift Set",
    "navy-purple-photo-name-keychain-gift-set",
    "Navy, purple & white",
    SIZES.circle,
    "Round photo keychains with a coloured rim, plus a matching name keychain. Send the photos on WhatsApp after you order and write the name when you order.",
    ["Your photos", "Matching name keychain", "Coloured rim", "Size: 4 cm"],
  ],
  [
    20,
    "resin-photo-keychains",
    "God Photo Keychain",
    "green-gold-god-photo-keychain",
    "Green rim & gold",
    SIZES.circle,
    "A round keychain with your favourite god's picture sealed in resin. Tell us the picture you want when you order.",
    ["Any god picture", "Coloured rim", "Silver-tone ring & chain", "Size: 4 cm"],
  ],
  [
    63,
    "resin-photo-keychains",
    "Blue Rim Photo Keychain",
    "blue-rim-photo-keychain",
    "Blue rim & clear",
    SIZES.circle,
    "Your photo sealed in a round keychain with a blue rim and your text. Send the photo on WhatsApp after you order.",
    ["Your photo", "Your text", "Blue rim", "Size: 4 cm"],
  ],
  [
    64,
    "resin-photo-keychains",
    "Lilac Photo Keychain with Letter Charm",
    "lilac-photo-letter-charm-keychain",
    "Lilac & gold",
    `${SIZES.circle} · ${SIZES.smallAlphabet}`,
    "Your photo in a lilac-rimmed keychain with a letter charm and a ribbon charm. Send the photo on WhatsApp after you order and write the letter when you order.",
    ["Your photo", "Letter charm", "Lilac rim", "Size: 4 cm"],
  ],
  [
    65,
    "resin-photo-keychains",
    "Family Photo Keychains – Round & Heart",
    "family-photo-round-heart-keychains",
    "Many rim colours",
    `${SIZES.circle} · ${SIZES.heart}`,
    "Round or heart photo keychains with a coloured rim, one for each person in the family. Send the photos on WhatsApp after you order.",
    ["Your photos", "Round or heart", "Choose the rim colour", "Great as a family set"],
  ],
  [
    66,
    "resin-photo-keychains",
    "Green Square Photo Keychain",
    "green-silver-square-photo-keychain",
    "Green & silver flakes",
    SIZES.kuttySquare,
    "Your photo in a square keychain with a green border and silver flakes. Send the photo on WhatsApp after you order.",
    ["Your photo", "Square shape", "Silver flakes", "Size: 5.5 cm"],
  ],
  [
    67,
    "resin-photo-keychains",
    "Heart & Square Photo Keychains",
    "purple-gold-heart-square-photo-keychains",
    "Purple, clear & gold",
    `${SIZES.heart} · ${SIZES.kuttySquare}`,
    "Your photo in a purple heart or a clear square keychain with gold flakes. Send the photo on WhatsApp after you order.",
    ["Your photo", "Heart or square", "Gold flakes", "Ring & chain included"],
  ],
  [
    79,
    "resin-photo-keychains",
    "Photo Keychains with Heart Charm",
    "photo-cartoon-heart-charm-keychains",
    "Clear, pink & gold",
    SIZES.circle,
    "Your photo or a cute couple picture in a round keychain, with a pink heart charm. Send the photo on WhatsApp after you order.",
    ["Your photo or a cartoon", "Heart charm", "Gold-tone ring", "Size: 4 cm"],
  ],
  [
    83,
    "resin-photo-keychains",
    "Round Kids Photo Keychains",
    "round-kids-photo-keychains",
    "Blue or white rim",
    SIZES.circle,
    "Your child's photo sealed in a round resin keychain. Send the photo on WhatsApp after you order.",
    ["Your photo", "Coloured rim", "Ring & chain included", "Size: 4 cm"],
  ],
  // ── Heart frames
  [
    16,
    "resin-heart-frames",
    "Heart Frame & Photo Keychain Combo",
    "pink-heart-frame-photo-keychain-combo",
    "Pink & white",
    SIZES.heartWithStand,
    "A pink heart anniversary frame with 3 photos, names and date, plus a matching round photo keychain. Send the photos on WhatsApp after you order and write the names and date when you order.",
    ["Heart frame + keychain", "3 photos", "Names & date", "Stand included"],
  ],
  [
    18,
    "resin-heart-frames",
    "Pink Heart Anniversary Photo Frame",
    "pink-heart-anniversary-photo-frame",
    "Pink & white",
    SIZES.heartWithStand,
    "A pink heart frame with 3 photos, your names and anniversary date. Send the photos on WhatsApp after you order and write the names and date when you order.",
    ["3 photos", "Names & date", "Heart shape", "Stand included"],
  ],
  [
    22,
    "resin-heart-frames",
    "Happy Married Life Red Heart Frame",
    "red-gold-heart-married-life-frame",
    "Red & gold",
    SIZES.heartWithStand,
    "A red heart frame with 3 photos and your names in gold. Send the photos on WhatsApp after you order and write the names when you order.",
    ["3 photos", "Names in gold", "Wooden easel stand", "Heart shape"],
  ],
  [
    37,
    "resin-heart-frames",
    "Preserved Rose Heart with Stand",
    "preserved-rose-gold-heart-stand",
    "Clear, rose & gold",
    SIZES.heartWithStand,
    "Your real roses preserved forever in a clear heart with gold flakes and a date, on a stand. Write the date when you order.",
    ["Real preserved roses", "Date in gold", "Gold flakes", "Stand included"],
  ],
  [
    43,
    "resin-heart-frames",
    "Sweet Memories Blue Heart Frame",
    "blue-sweet-memories-heart-frame",
    "Blue & white",
    SIZES.heartWithStand,
    "A blue heart frame with 3 photos and a quote of your choice. Send the photos on WhatsApp after you order and write the quote when you order.",
    ["3 photos", "Any quote", "Heart shape", "Stand included"],
  ],
  [
    44,
    "resin-heart-frames",
    "Pink Heart Birthday Photo Frame",
    "pink-heart-birthday-photo-frame",
    "Pink & black",
    SIZES.heartWithStand,
    "A bright pink heart frame with 3 photos, a birthday wish, name and date. Send the photos on WhatsApp after you order and write the name and date when you order.",
    ["3 photos", "Name & date", "Heart shape", "Stand included"],
  ],
  [
    51,
    "resin-heart-frames",
    "Blue & White Heart Anniversary Frame",
    "blue-white-gold-heart-anniversary-frame",
    "Blue, white & gold",
    SIZES.heartWithStand,
    "A blue and white heart frame with 3 photos, gold flakes and your love story dates. Send the photos on WhatsApp after you order and write the dates when you order.",
    ["3 photos", "Your story dates", "Gold flakes", "Heart shape"],
  ],
  [
    54,
    "resin-heart-frames",
    "Teal Heart Mini Photo Frame",
    "teal-gold-heart-mini-photo-frame",
    "Teal & gold",
    SIZES.heartWithStand,
    "A teal heart frame with one photo and a short message in gold. Send the photo on WhatsApp after you order and write the message when you order.",
    ["1 photo", "Your message", "Heart shape", "Gold rim"],
  ],
  // ── Agate frames
  [
    14,
    "resin-agate-frames",
    "Baby Birth Details Agate Frame",
    "pink-blue-baby-birth-agate-frame",
    "Pink, blue & gold",
    AGATE_SIZE,
    "A pink agate frame with the baby's name, photos, scan picture, birth date, time, weight, blood group and place. Send the photos on WhatsApp after you order and write the details when you order.",
    ["Photos & scan picture", "Full birth details", "Dried flowers", "Stand included"],
  ],
  [
    38,
    "resin-agate-frames",
    "Pink Birthday Photo Frame",
    "pink-white-birthday-calendar-photo-frame",
    "Pink, white & gold",
    AGATE_SIZE,
    "A white and pink frame with 3 photos, a birthday wish and the birthday month calendar, on a gold chain. Send the photos on WhatsApp after you order and write the name and date when you order.",
    ["3 photos", "Month calendar", "Gold hanging chain", "Name & date"],
  ],
  [
    39,
    "resin-agate-frames",
    "White Round Birthday Photo Frame",
    "white-gold-agate-birthday-photo-frame",
    "Pearl white & gold",
    AGATE_SIZE,
    "A pearl-white agate frame with 6 photos, gold flakes and a birthday wish with the name. Send the photos on WhatsApp after you order and write the name when you order.",
    ["6 photos", "Name in gold", "Gold flakes", "Gold rim"],
  ],
  [
    40,
    "resin-agate-frames",
    "Graduation Photo Frame",
    "blue-agate-graduation-photo-frame",
    "Ocean blue & gold",
    AGATE_SIZE,
    "A blue agate frame with 3 photos, the college logo, name, degree and graduation date. Send the photos and logo on WhatsApp after you order.",
    ["3 photos & logo", "Name & graduation date", "Butterflies", "Wavy edge"],
  ],
  [
    52,
    "resin-agate-frames",
    "Couple Name Agate Photo Frame",
    "purple-white-couple-name-agate-frame",
    "Purple, white & gold",
    AGATE_SIZE,
    "A purple and white agate frame with your wedding photo, two names and date. Send the photo on WhatsApp after you order and write the names and date when you order.",
    ["1 photo", "Two names & date", "Gold rim", "Wavy edge"],
  ],
  [
    53,
    "resin-agate-frames",
    "Birthday Photo Frame on Stand",
    "pink-purple-birthday-photo-frame-stand",
    "Pink, purple & clear",
    AGATE_SIZE,
    "A clear agate frame with pink and purple edges, your photo and a birthday message, on a gold stand. Send the photo on WhatsApp after you order and write the message when you order.",
    ["1 photo", "Birthday message", "Gold stand", "Wavy edge"],
  ],
  // ── Circle frames
  [
    49,
    "resin-circle-frames",
    "Round Wedding Photo Frame",
    "pink-gold-round-wedding-photo-frame",
    "Pink, rose & gold",
    SIZES.circleFrame,
    "A pink round frame with 4 wedding photos, rose petals, pearls, a gold infinity sign, your names and date. Send the photos on WhatsApp after you order and write the names and date when you order.",
    ["4 photos", "Names & date", "Rose petals & pearls", "Size: 20 cm"],
  ],
  [
    50,
    "resin-circle-frames",
    "Memorial Keepsake Frame",
    "maroon-gold-memorial-keepsake-frame",
    "Maroon & gold",
    SIZES.circleFrame,
    "A round frame to remember a loved one, with their photo, name and date in gold, and a small keepsake sealed inside. Send the photo on WhatsApp after you order.",
    ["1 photo", "Name & date in gold", "Keepsake sealed inside", "Gold stand"],
  ],
  // ── Square & rectangle frames
  [
    9,
    "resin-square-frames",
    "25th Anniversary Gold Frame",
    "gold-silver-25th-anniversary-square-frame",
    "Gold & silver",
    SQUARE_SIZE,
    "A golden frame with a wavy silver edge, your photo, names, years and date. Send the photo on WhatsApp after you order and write the names and date when you order.",
    ["1 photo", "Names, years & date", "Wavy silver edge", "Any anniversary"],
  ],
  [
    15,
    "resin-square-frames",
    "Rose Petal Wedding Photo Frame",
    "pink-rose-petal-wedding-photo-frame",
    "Pink & rose petals",
    SQUARE_SIZE,
    "A pink rectangle frame bordered with real rose petals, with your wedding photo, names and date. Send the photo on WhatsApp after you order and write the names and date when you order.",
    ["1 photo", "Real rose petals", "Names & date", "Rectangle shape"],
  ],
  [
    55,
    "resin-square-frames",
    "Wedding Garland Rose Petal Wooden Frame",
    "wooden-rose-petal-garland-frame",
    "Wood & rose petals",
    SQUARE_SIZE,
    "Preserve your wedding garland: the dried petals fill a wooden frame around your photo. Contact us on WhatsApp to send your garland and photo after you order.",
    ["Your own garland petals", "1 photo", "Wooden frame", "Keepsake for life"],
  ],
  [
    70,
    "resin-square-frames",
    "Square Birthday Frame",
    "white-gold-square-birthday-frame",
    "Pearl white & gold",
    SQUARE_SIZE,
    "A pearl-white square frame with gold flakes, a birthday wish and a photo or drawing in the middle. Send the picture on WhatsApp after you order.",
    ["1 photo or drawing", "Birthday wish in gold", "Gold flakes", "Easel stand"],
  ],
  [
    73,
    "resin-square-frames",
    "Birthday Calendar Photo Frame",
    "purple-gold-birthday-calendar-square-frame",
    "Purple & gold",
    SQUARE_SIZE,
    "A purple square frame with gold flakes, butterflies, the birthday month calendar and 5 photos. Send the photos on WhatsApp after you order and write the name and date when you order.",
    ["5 photos", "Month calendar", "Gold flakes", "Name & date"],
  ],
  // ── Clocks
  [
    41,
    "resin-clocks",
    "Ocean Wave Wall Clock",
    "ocean-blue-gold-wave-wall-clock",
    "Ocean blue, white & gold",
    CLOCK_SIZE,
    "A round wall clock with a hand-poured ocean wave, sand and gold numbers.",
    ["Ocean wave design", "Gold numbers & hands", "Silent clock movement", "Ready to hang"],
  ],
  [
    74,
    "resin-clocks",
    "Business Name Wall Clock – Orange & White",
    "orange-white-gold-name-wall-clock",
    "Pearl white, orange & gold",
    CLOCK_SIZE,
    "A pearl-white wall clock with orange streaks, gold Roman numerals and your shop or family name in gold. Write the name when you order.",
    ["Your name or shop name", "Gold Roman numerals", "Silent clock movement", "Ready to hang"],
  ],
  [
    75,
    "resin-clocks",
    "Name Wall Clocks – Set of 2",
    "white-gold-name-wall-clock-pair",
    "Pearl white, orange or brown & gold",
    CLOCK_SIZE,
    "A pair of pearl-white name wall clocks with gold Roman numerals, in orange or brown streaks. Write the names when you order.",
    ["Set of 2", "Your names", "Gold Roman numerals", "Silent clock movement"],
  ],
  [
    76,
    "resin-clocks",
    "White & Gold Name Wall Clock",
    "white-brown-gold-name-wall-clock",
    "Pearl white, brown & gold",
    CLOCK_SIZE,
    "A pearl-white wall clock with brown marble streaks, gold Roman numerals and your name in gold. Write the name when you order.",
    ["Your name", "Gold Roman numerals", "Silent clock movement", "Ready to hang"],
  ],
  // ── Bulk orders
  [
    11,
    "resin-bulk",
    "Event Photo Keychains – Bulk Order",
    "event-photo-keychains-bulk",
    "Clear with your photo",
    SIZES.circle,
    "Round photo keychains made in bulk for school, college, office or friends' events, all with your group photo and text. Tell us the quantity, photo and text on WhatsApp after you order.",
    ["Any quantity", "Your group photo & text", "Great for farewells & reunions", "Size: 4 cm"],
  ],
  [
    23,
    "resin-bulk",
    "Festival Return Gift Keychains – Bulk Order",
    "festival-return-gift-keychains-bulk",
    "Many colours",
    SIZES.circle,
    "Round return-gift keychains for Diwali, weddings or any function, in mixed colours with your greeting. Tell us the quantity, festival and text on WhatsApp after you order.",
    ["Any quantity", "Mixed colours", "Your greeting or logo", "Size: 4 cm"],
  ],
];

// Photos the owner deleted from the site: these products are hidden (photos: 0).
const REMOVED_BY_OWNER = new Set([
  "pink-heart-birthday-photo-frame",
  "pink-heart-frame-photo-keychain-combo",
  "white-gold-name-wall-clock-pair",
  "pink-rose-petal-wedding-photo-frame",
  "wooden-rose-petal-garland-frame",
  "letters-p-n-r-m-c-s-swirl-keychains",
  "letter-s-ocean-wave-keychain",
  "letters-a-s-copper-glitter-ocean-keychains",
  "pastel-glitter-a-z-tassel-keychains",
  "letter-p-pink-flower-clear-gold-keychain",
  "letters-j-l-g-r-s-blue-purple-swirl-keychains",
  "letters-a-n-clear-dried-flower-keychains",
  "letter-n-pink-blossom-clear-keychain",
  "lilac-gold-wavy-name-keychains",
  "purple-clear-gold-round-keychains",
  "white-gold-flower-hexagon-coasters",
  "clear-flower-led-hexagon-photo-frame",
]);

export const DAFFODIL_SOURCE: Record<string, number> = {};
for (const [no, category, name, slug, color, dimensions, description, features] of DAFFODIL) {
  DAFFODIL_SOURCE[slug] = no;
  resinProducts.push({
    name,
    slug,
    category,
    folder: "",
    photos: REMOVED_BY_OWNER.has(slug) ? 0 : 1,
    price: null, // folder is set from FOLDERS at the bottom
    stock: category === "resin-bulk" ? 500 : 20,
    color,
    dimensions,
    weightGrams:
      category.includes("keychain") || category === "resin-bulk" ? 25 : category === "resin-clocks" ? 1200 : 500,
    description,
    features,
  });
}

// From C:\Users\VC\Downloads\resin (2026-12-13): the owner's phone photos (IMG_2026…) and their
// AI product pictures (file_….png). The Pinterest saves in that folder were not added.
resinProducts.push(
  plain(
    "Letter M – Black & Copper Flake Keychain",
    "letter-m-black-clear-copper-flake-keychain",
    "Black, clear & copper flakes"
  ),
  {
    name: "Name & Letter Double Decker Keychain",
    slug: "name-letter-gold-flake-double-decker-keychain",
    category: "resin-double-decker",
    folder: "",
    photos: 4, // owner deleted one
    price: null,
    stock: 20,
    color: "Purple, orange, red or pink with gold flakes",
    dimensions: `${SIZES.alphabet} · ${SIZES.circle}`,
    weightGrams: 30,
    description:
      "Your initial plus a round disc with your name in gold, both with gold flakes, on one ring. Choose purple, orange, red or pink. Write your letter, name and colour when you order.",
    features: ["Any letter A–Z", "Your name in gold", "Choose your colour", "Letter 4 cm · disc 4 cm"],
  },
  {
    name: "Rose Circle Couple Name Keychain with Heart & Number Charms",
    slug: "rose-circle-couple-name-heart-number-charm-keychain",
    category: "resin-rose-circle-charm-keychains",
    folder: "",
    photos: 1, // owner kept only the Manasa ♥ Siva picture
    price: null,
    stock: 20,
    color: "Rose petals, gold & clear",
    dimensions: SIZES.circle,
    weightGrams: 30,
    description:
      "Real rose petals and gold flakes in a round disc with your names in gold, plus a rose heart charm and a clear tag with your special number or date. Write the names and number when you order.",
    features: ["Real rose petals & gold flakes", "Names in gold", "Rose heart charm", "Number or date tag"],
  },
  {
    name: "Forever In Heart – Rose Petal Keychain",
    slug: "forever-in-heart-rose-petal-keychain",
    category: "resin-rose-circle-keychains",
    folder: "",
    photos: 1, // owner's own picture, pasted in chat
    price: null,
    stock: 20,
    color: "Rose petals & gold",
    dimensions: SIZES.circle,
    weightGrams: 30,
    description:
      'Real rose petals sealed in a round disc with "Forever In Heart" in gold, or any short words you like. Write your words when you order.',
    features: ["Real rose petals", "Your words in gold", "Gold-tone ring & chain", "Size: 4 cm"],
  },
  // Owner asked to add these (2026-12-13). The QR stands show real customers' names, phone
  // numbers and payment QR codes: the owner should have those customers' OK, or swap in a sample.
  {
    name: "QR Payment Stand – Grey Marble",
    slug: "grey-marble-qr-payment-stand",
    category: "resin-square-frames",
    folder: "",
    photos: 1,
    price: null,
    stock: 20,
    color: "Grey & white marble",
    dimensions: SQUARE_SIZE,
    weightGrams: 500,
    description:
      "A wavy-edged grey marble square with your shop name, your payment QR code, your name and phone number, on a wooden easel. Send your QR code on WhatsApp after you order.",
    features: ["Your payment QR code", "Shop name & phone number", "Marble finish", "Wooden easel"],
  },
  {
    name: "QR Payment Stand – White & Gold",
    slug: "white-gold-qr-payment-stand",
    category: "resin-square-frames",
    folder: "",
    photos: 1,
    price: null,
    stock: 20,
    color: "White, gold flakes & gold edge",
    dimensions: SQUARE_SIZE,
    weightGrams: 500,
    description:
      "A wavy-edged white square with a gold edge and gold flakes, your logo, shop name, payment QR code, name and phone number, on a wooden easel. Send your logo and QR code on WhatsApp after you order.",
    features: ["Your payment QR code", "Your logo & shop name", "Gold flakes & gold edge", "Wooden easel"],
  },
  {
    name: 'Letter H & "Drive Safe" Double Decker Keychain',
    slug: "letter-h-white-silver-drive-safe-double-decker-keychain",
    category: "resin-double-decker",
    folder: "",
    photos: 1,
    price: null,
    stock: 20,
    color: "Pearl white & silver leaf",
    dimensions: `${SIZES.alphabet} · ${SIZES.circle}`,
    weightGrams: 30,
    description:
      'A pearl-white initial with silver leaf plus a wavy round disc that says "Drive Safe Lovey", both on one ring. You can change the letter and the words. Write them when you order.',
    features: ["Any letter A–Z", "Your words", "Silver leaf", "Letter 4 cm · disc 4 cm"],
  }
);

// ⚠️⚠️ OWNER REVIEW (2026-12-13): added at the owner's request so they can check them on the site.
// These are Pinterest saves (Downloads\resin, "R:") and the Daffodil zip photos that don't look
// like the owner's own work ("D:"). They show other makers' pieces: remove any the owner doesn't
// make, and replace the rest with the owner's own photos before the site goes live.
// Left out on purpose: photos with another shop's watermark or logo, Pinterest/Instagram
// screenshots, QR stands with real phone numbers, and duplicates.
const R = (hash: string) => `R:${hash}`;
const D = (no: string) => `D:${no}`;
const ANY = "Any letter A–Z";
const REVIEW: [string, ResinCategory, string, string, string, string, string, string[]][] = [
  // ── Keychains
  [
    R("2732fae520905d17b19cadb4c2899b67"),
    "resin-keychains",
    "Letter M – Pink & Clear Gold Keychain",
    "letter-m-pink-clear-gold-keychain",
    "Pink, clear & gold leaf",
    SIZES.alphabet,
    "Half pink, half clear with gold leaf. Write your letter when you order.",
    [ANY, "Gold leaf", "Size: 4 cm"],
  ],
  [
    R("284c4a34ab769fa1b2a46dc52e559242"),
    "resin-keychains",
    "Letter M – Crystal Clear Gold Leaf Keychain",
    "letter-m-crystal-clear-gold-leaf-keychain",
    "Crystal clear & gold leaf",
    SIZES.alphabet,
    "Crystal-clear resin full of gold leaf. Write your letter when you order.",
    [ANY, "Gold leaf", "Size: 4 cm"],
  ],
  [
    R("2afa407503e079ac61820b4797e9d7c4"),
    "resin-keychains",
    "Letters A & M – Clear Gold Flake Keychains",
    "letters-a-m-clear-gold-flake-keychains",
    "Clear & gold flakes",
    SIZES.alphabet,
    "Clear initials with gold flakes. Write your letter when you order.",
    [ANY, "Gold flakes", "Size: 4 cm"],
  ],
  [
    R("342f7e5a51e3ae8fcaa315c49950cd28"),
    "resin-keychains",
    "Letter D – Ruby Red & Gold Keychain",
    "letter-d-ruby-red-clear-gold-keychain",
    "Ruby red, clear & gold",
    SIZES.alphabet,
    "A ruby-red and clear initial with gold flakes. Write your letter when you order.",
    [ANY, "Gold flakes", "Size: 4 cm"],
  ],
  [
    R("38b39457eb136a889b340cd9313017c5"),
    "resin-keychains",
    "Letter M – Lilac & Silver Keychain",
    "letter-m-lilac-clear-silver-keychain",
    "Lilac, clear & silver leaf",
    SIZES.alphabet,
    "A lilac initial fading to clear with silver leaf. Write your letter when you order.",
    [ANY, "Silver leaf", "Size: 4 cm"],
  ],
  [
    R("68d43dd4fe2acf2c66e3018422a14ea7"),
    "resin-keychains",
    "Letters S & R – White & Black Gold Keychains",
    "letters-s-r-white-black-gold-keychains",
    "Pearl white or black & gold",
    SIZES.alphabet,
    "Pearl-white or black initials with gold flakes. Write your letter and colour when you order.",
    [ANY, "White or black", "Size: 4 cm"],
  ],
  [
    R("82ef3bd1645e034682e977578a0bbc44"),
    "resin-keychains",
    "Letter A – Blush Pink & Gold Keychain",
    "letter-a-blush-pink-white-gold-keychain",
    "Blush pink, white & gold",
    SIZES.alphabet,
    "A blush pink and white initial with gold flakes. Write your letter when you order.",
    [ANY, "Gold flakes", "Size: 4 cm"],
  ],
  [
    R("8c1fa11a213ca324de9c410ec9be5c0a"),
    "resin-keychains",
    "Letter M – Brick Red & Gold Glitter Keychain",
    "letter-m-brick-red-gold-glitter-keychain",
    "Brick red & gold glitter",
    SIZES.alphabet,
    "Half brick red, half gold glitter. Write your letter when you order.",
    [ANY, "Gold glitter", "Size: 4 cm"],
  ],
  [
    R("8ccfa92da831d0327af3459d64dd347e"),
    "resin-keychains",
    "Letter N – Gold Leaf & Navy Keychain",
    "letter-n-gold-leaf-white-navy-keychain",
    "Gold leaf, white & navy",
    SIZES.alphabet,
    "Gold leaf fading through white into navy blue. Write your letter when you order.",
    [ANY, "Gold leaf", "Size: 4 cm"],
  ],
  [
    R("ad4f8c415ce6ea7ef20e211ed6f313c9"),
    "resin-keychains",
    "Letters A, B, C – Clear Silver Leaf Keychains",
    "letters-a-b-c-clear-silver-leaf-keychains",
    "Clear & silver leaf",
    SIZES.alphabet,
    "Crystal-clear initials with silver leaf. Write your letter when you order.",
    [ANY, "Silver leaf", "Size: 4 cm"],
  ],
  [
    R("c3be5020d3bcf6716054a8730100235d"),
    "resin-keychains",
    "Letter M – Purple & Gold Keychain",
    "letter-m-purple-clear-gold-keychain",
    "Purple, clear & gold",
    SIZES.alphabet,
    "Half purple, half clear with gold flakes. Write your letter when you order.",
    [ANY, "Gold flakes", "Size: 4 cm"],
  ],
  [
    R("c7e800c2d6198362f6d3fff7a9e3d01d"),
    "resin-keychains",
    "Letter M – Ocean Blue & Gold Keychain",
    "letter-m-ocean-blue-white-gold-keychain",
    "Ocean blue, white & gold",
    SIZES.alphabet,
    "Blue and white waves with gold flakes. Write your letter when you order.",
    [ANY, "Gold flakes", "Size: 4 cm"],
  ],
  [
    R("cff0fa04f441cca090060c16dc88cc66"),
    "resin-shape-keychains",
    "Purple & Gold Round Keychains",
    "purple-clear-gold-round-keychains",
    "Purple, clear & gold",
    SIZES.circle,
    "Round purple and clear keychains with gold flakes. Add a name or initial if you like: write it when you order.",
    ["Round shape", "Gold flakes", "Size: 4 cm"],
  ],
  [
    R("ed852344d99af8288e351a2d7bc5a50d"),
    "resin-keychains",
    "Letter M – Pearl White & Pink Keychain",
    "letter-m-pearl-white-pink-gold-star-keychain",
    "Pearl white, pink & gold",
    SIZES.alphabet,
    "Pearl white blending into pink, with a tiny gold star. Write your letter when you order.",
    [ANY, "Pearl finish", "Size: 4 cm"],
  ],
  [
    D("006"),
    "resin-keychains",
    "Black & Gold A–Z Keychains",
    "black-gold-a-z-keychains",
    "Black, clear & gold leaf",
    SIZES.alphabet,
    "Black and clear initials with gold leaf, every letter A–Z. Write your letter when you order.",
    [ANY, "Gold leaf", "Size: 4 cm"],
  ],
  [
    D("010"),
    "resin-keychains",
    "Ocean Blue Letter Keychains",
    "ocean-blue-sand-letter-keychains",
    "Ocean blue, white & sand",
    SIZES.alphabet,
    "Ocean-blue initials with white waves, sand and tiny shells. Write your letter when you order.",
    [ANY, "Ocean design", "Size: 4 cm"],
  ],
  [
    D("026"),
    "resin-keychains",
    "Letter N – Pink Blossom Keychain",
    "letter-n-pink-blossom-clear-keychain",
    "Clear, pink & real flowers",
    SIZES.alphabet,
    "Clear resin with pink swirls and real dried flowers. Write your letter when you order.",
    [ANY, "Real dried flowers", "Size: 4 cm"],
  ],
  [
    D("036"),
    "resin-embossed-keychains",
    "Pastel Floral Initial Round Keychains",
    "pastel-gold-floral-initial-round-keychains",
    "Pastel colours & gold",
    SIZES.circle,
    "Round pastel keychains with your floral initial in gold. Write your letter and colour when you order.",
    [ANY, "Gold floral initial", "Size: 4 cm"],
  ],
  [
    D("045"),
    "resin-keychains",
    "Letter P – Pink Flower & Gold Keychain",
    "letter-p-pink-flower-clear-gold-keychain",
    "Clear, pink flowers & gold",
    SIZES.alphabet,
    "Clear resin with real pink flowers and gold flakes. Write your letter when you order.",
    [ANY, "Real dried flowers", "Size: 4 cm"],
  ],
  [
    D("047"),
    "resin-keychains",
    "Letter P – Lilac & White Gold Keychain",
    "letter-p-lilac-white-gold-keychain",
    "Lilac, white & gold",
    SIZES.alphabet,
    "Lilac fading into pearl white with gold flakes. Write your letter when you order.",
    [ANY, "Gold flakes", "Size: 4 cm"],
  ],
  [
    D("061"),
    "resin-keychains",
    "Letters A & N – Dried Flower Keychains",
    "letters-a-n-clear-dried-flower-keychains",
    "Clear, real flowers & gold",
    SIZES.alphabet,
    "Clear initials with real dried flowers and gold flakes. Write your letter when you order.",
    [ANY, "Real dried flowers", "Size: 4 cm"],
  ],
  [
    D("062"),
    "resin-bulk",
    "Pink Glitter A–Z Keychains",
    "pink-glitter-white-a-z-keychains",
    "Pink glitter & white",
    SIZES.alphabet,
    "Pink glitter and white initials, every letter A–Z. Write your letter when you order.",
    [ANY, "Pink glitter", "Size: 4 cm"],
  ],
  // ── Keychains with charms
  [
    R("0b4f3356a092e0e09800981279338f40"),
    "resin-charm-keychains",
    "A–Z Pink, Purple & Black Keychains with Charms",
    "a-z-pink-purple-black-charm-keychains",
    "Pink, purple or black & gold",
    SIZES.alphabet,
    "Initials in pink, purple or black with gold flakes and a bow, star or pearl charm. Write your letter, colour and charm when you order.",
    [ANY, "Bow, star or pearl charm", "Size: 4 cm"],
  ],
  [
    R("111d843f19a70776cbda7d066eb47807"),
    "resin-charm-keychains",
    "Letters W & B – Black & Gold Keychain with Heart Charm",
    "letters-w-b-black-clear-gold-heart-charm-keychain",
    "Black, clear & gold",
    SIZES.alphabet,
    "Black and clear initials with gold leaf and a clear gold heart charm. Write your letters when you order.",
    [ANY, "Heart charm", "Size: 4 cm"],
  ],
  [
    R("135241b4159ef7c2e1307fc87630a0af"),
    "resin-charm-keychains",
    "Letter K – White Marble Keychain with Letter Charm",
    "letter-k-white-marble-silver-letter-charm-keychain",
    "White marble & silver",
    `${SIZES.alphabet} · ${SIZES.smallAlphabet}`,
    "White marble and clear with silver leaf, a mini letter charm and a heart clasp. Write your letters when you order.",
    [ANY, "Mini letter charm", "Heart clasp"],
  ],
  [
    R("3b4c2244e82bded0105a800a47c5668f"),
    "resin-charm-keychains",
    "Letter A – Black Marble Keychain with Letter Charm",
    "letter-a-black-marble-silver-letter-charm-keychain",
    "Black marble, clear & silver",
    `${SIZES.alphabet} · ${SIZES.smallAlphabet}`,
    "Black marble and clear with silver leaf, a mini letter charm and a heart clasp. Write your letters when you order.",
    [ANY, "Mini letter charm", "Heart clasp"],
  ],
  [
    R("5d31ba0ade7c08bc5eb0887cfabfd28b"),
    "resin-charm-keychains",
    "Letters P & C – Navy & Silver Keychain with Heart Charm",
    "letters-p-c-navy-clear-silver-heart-charm-keychain",
    "Navy, clear & silver",
    SIZES.alphabet,
    "Navy and clear initials with silver leaf and a clear heart charm. Write your letters when you order.",
    [ANY, "Heart charm", "Size: 4 cm"],
  ],
  [
    R("661f8a624e1a9eca609bfab82a7e6b4e"),
    "resin-charm-keychains",
    "Letters D & K – White Marble Keychain with Heart Charm",
    "letters-d-k-white-marble-silver-heart-charm-keychain",
    "White marble, clear & silver",
    SIZES.alphabet,
    "White marble and clear initials with silver leaf and a heart charm. Write your letters when you order.",
    [ANY, "Heart charm", "Size: 4 cm"],
  ],
  [
    R("d63df34d5244085cf084694ef9bc86f0"),
    "resin-charm-keychains",
    "Letter M – Ruby & Copper Keychain with Tassel",
    "letter-m-ruby-copper-tassel-charm-keychain",
    "Ruby red & copper flakes",
    SIZES.alphabet,
    "A ruby and clear initial with copper flakes, a pink tassel and a lobster clasp for bags. Write your letter when you order.",
    [ANY, "Silk tassel", "Lobster clasp"],
  ],
  [
    R("d74051e4c63475d05515c1b9d181b606"),
    "resin-charm-keychains",
    "Letter K – White & Gold Keychain with Heart Charm",
    "letter-k-white-clear-gold-heart-charm-keychain",
    "White marble, clear & gold",
    SIZES.alphabet,
    "White marble and clear with gold leaf and a matching heart charm. Write your letter when you order.",
    [ANY, "Heart charm", "Size: 4 cm"],
  ],
  [
    D("019"),
    "resin-charm-keychains",
    "Pastel Glitter A–Z Keychains with Tassels",
    "pastel-glitter-a-z-tassel-keychains",
    "Pastel glitter colours",
    SIZES.alphabet,
    "Glitter initials in many colours, each with a matching tassel. Write your letter and colour when you order.",
    [ANY, "Matching tassel", "Size: 4 cm"],
  ],
  // ── Keychains with names / names & charms
  [
    D("042"),
    "resin-name-keychains",
    "Lilac & Gold Wavy Name Keychains",
    "lilac-gold-wavy-name-keychains",
    "Lilac, gold & dried flowers",
    SIZES.circle,
    "Wavy lilac keychains with gold rims, dried flowers and your name in gold. Write the name when you order.",
    ["Your name in gold", "Gold rim", "Size: 4 cm"],
  ],
  [
    R("e19bb7d23171e4d2f2fbae60a8c12fa3"),
    "resin-name-charm-keychains",
    "Pastel Wavy Name Keychains with Pearls",
    "pastel-gold-wavy-name-pearl-keychains",
    "Many colours, gold & pearls",
    SIZES.circle,
    "Wavy keychains in your colour with a gold rim, pearls and your name in gold. Write the name and colour when you order.",
    ["Your name in gold", "Pearls", "Choose your colour"],
  ],
  // ── Couple keychains
  [
    D("059"),
    "resin-couple-keychains",
    "Puzzle Heart Couple Keychains with Message",
    "pink-purple-puzzle-heart-message-keychains",
    "Pink & purple glitter",
    SIZES.heart,
    "Two heart halves that fit together, with your message split across them and small heart charms. Write the message when you order.",
    ["Set of 2", "Your message", "Heart charms"],
  ],
  // ── Rose alphabet keychains
  [
    R("028938c48e6537ddf6cc717984a1d834"),
    "resin-rose-keychains",
    "Letter M – Rose Petal & Baby's Breath Keychain",
    "letter-m-clear-rose-petal-babys-breath-keychain",
    "Clear, rose petals & white flowers",
    SIZES.alphabet,
    "Real rose petals and baby's breath flowers in a clear initial. Write your letter when you order.",
    [ANY, "Real flowers", "Size: 4 cm"],
  ],
  [
    R("454c30f2bffa46b5269586cc738394c4"),
    "resin-rose-keychains",
    "Letter M – Pink Rose Petal Keychain",
    "letter-m-pink-rose-petal-gold-keychain",
    "Pink rose petals & gold",
    SIZES.alphabet,
    "Pink rose petals and gold flakes in your initial. Write your letter when you order.",
    [ANY, "Real rose petals", "Size: 4 cm"],
  ],
  [
    R("5138659259138f967988d1ed9f014f63"),
    "resin-rose-keychains",
    "Letters M & S – Dark Rose & Gold Keychains",
    "letters-m-s-dark-rose-gold-keychains",
    "Dark rose petals & gold",
    SIZES.alphabet,
    "Dark rose petals and gold flakes in clear initials. Write your letter when you order.",
    [ANY, "Real rose petals", "Size: 4 cm"],
  ],
  [
    R("74e1cf3d9a3cbfe3b5ab219e0c1c4e76"),
    "resin-rose-keychains",
    "Letters F & N – Rose Petal & Gold Keychains",
    "letters-f-n-clear-rose-petal-gold-keychains",
    "Clear, rose petals & gold",
    SIZES.alphabet,
    "Rose petals and gold flakes in clear initials. Write your letter when you order.",
    [ANY, "Real rose petals", "Size: 4 cm"],
  ],
  [
    R("9a5b9b4e6a1a18c88b61c5b2f0aa0708"),
    "resin-rose-keychains",
    "Letter A – Clear Rose Petal Keychain (Large Petals)",
    "letter-a-clear-large-rose-petal-keychain",
    "Clear & rose petals",
    SIZES.alphabet,
    "Large rose petals and gold in a clear initial. Write your letter when you order.",
    [ANY, "Real rose petals", "Size: 4 cm"],
  ],
  [
    R("a4d474ef108be0e950070c9c734c7a37"),
    "resin-rose-keychains",
    "Letter A – Pink Rose & Gold Keychain",
    "letter-a-pink-rose-gold-keychain",
    "Pink rose petals & gold",
    SIZES.alphabet,
    "Bright pink rose petals and gold flakes in your initial. Write your letter when you order.",
    [ANY, "Real rose petals", "Size: 4 cm"],
  ],
  [
    R("e856bc7c4423d67a54e95e82d54e10b7"),
    "resin-rose-keychains",
    "Letter A – Pearl White Rose Petal Keychain",
    "letter-a-pearl-white-rose-petal-keychain",
    "Pearl white, rose petals & pearls",
    SIZES.alphabet,
    "Pearl white with rose petals, tiny pearls and gold. Write your letter when you order.",
    [ANY, "Real rose petals", "Size: 4 cm"],
  ],
  [
    R("f8b77085c8a02967582f98a04fd2002d"),
    "resin-rose-keychains",
    "Letter K – Red Rose & Gold Keychain",
    "letter-k-red-rose-gold-keychain",
    "Red rose, white & gold",
    SIZES.alphabet,
    "Red rose petals, white swirls and gold flakes in your initial. Write your letter when you order.",
    [ANY, "Real rose petals", "Size: 4 cm"],
  ],
  // ── Rose alphabet with charms
  [
    R("e8e81ef42f4b40eac7b9213ddd9078e5"),
    "resin-rose-charm-keychains",
    "Letter M – Red Rose Keychain with Star Charms",
    "letter-m-red-rose-gold-star-charm-keychain",
    "Red rose & gold",
    SIZES.alphabet,
    "Red rose petals and gold in your initial, with a red star and a gold star charm. Write your letter when you order.",
    [ANY, "Star charms", "Size: 4 cm"],
  ],
  // ── Rose circle keychains
  [
    R("688c45aecf92f34ff164d23561c6d58a"),
    "resin-rose-circle-keychains",
    "Rose Couple Initials & Date Keychains",
    "rose-gold-couple-initials-date-keychains",
    "Rose petals & gold rim",
    SIZES.circle,
    "Wavy rose keychains with your two initials, a heart and your special date in gold. Write the initials and date when you order.",
    ["Two initials & date", "Real rose petals", "Gold rim"],
  ],
  [
    R("d075a0071a7cf540678e7f24b495aeda"),
    "resin-rose-circle-keychains",
    "Pearl White Rose Name Keychains",
    "pearl-white-rose-gold-name-keychains",
    "Pearl white, rose & gold",
    SIZES.circle,
    "Wavy pearl-white keychains with rose petals, gold flakes and your name. Write the name when you order.",
    ["Your name", "Real rose petals", "Wavy edge"],
  ],
  [
    R("e01de298254d8b7febc2efdf1560675c"),
    "resin-rose-circle-keychains",
    "Rose Petal Date Keychain",
    "rose-petal-gold-date-keychain",
    "Rose petals & gold",
    SIZES.circle,
    "A round keychain packed with rose petals and your special date in gold. Write the date when you order.",
    ["Your date in gold", "Real rose petals", "Size: 4 cm"],
  ],
  // ── Rose circle with charms
  [
    R("87faf0b9d8748e102d775b57c475fc9e"),
    "resin-rose-circle-charm-keychains",
    "Preserved Rose Bud Keychain with Pearls",
    "preserved-rose-bud-pearl-keychain",
    "Real rose & pearls",
    "Rose bud keychain (size coming soon)",
    "A whole preserved rose bud with pearl charms and a lobster clasp for bags.",
    ["Real preserved rose", "Pearl charms", "Lobster clasp"],
  ],
  // ── Bookmarks
  [
    D("024"),
    "resin-bookmarks",
    "Name Bookmarks with Glitter & Tassel",
    "name-glitter-tassel-bookmarks",
    "Mint, lilac, black or clear & glitter",
    `${SIZES.bookmarkLarge} · ${SIZES.bookmarkMedium} · ${SIZES.bookmarkSmall}`,
    "A bookmark with your name in gold, glitter at one end and a matching tassel. Tell us the name, colour and size when you order.",
    ["Your name in gold", "Glitter", "Matching tassel"],
  ],
  [
    D("048"),
    "resin-bookmarks",
    "Dried Flower Name Bookmarks",
    "dried-flower-name-bookmarks",
    "Pink or clear with real flowers",
    `${SIZES.bookmarkLarge} · ${SIZES.bookmarkMedium} · ${SIZES.bookmarkSmall}`,
    "A bookmark with real dried flowers, gold flakes and your name in gold. Tell us the name and size when you order.",
    ["Your name in gold", "Real dried flowers", "Large, medium or small"],
  ],
  // ── Agate frames (plaques)
  [
    D("085"),
    "resin-agate-frames",
    "Blessing Plaque with Flowers",
    "white-gold-blessing-plaque-flowers",
    "White, clear & gold",
    AGATE_SIZE,
    "A white agate plaque with dried flowers and a blessing or prayer of your choice, on a stand. Write the text when you order.",
    ["Your blessing or prayer", "Dried flowers", "Stand included"],
  ],
  [
    D("086"),
    "resin-agate-frames",
    "Lilac Birthday Plaque",
    "lilac-clear-birthday-plaque",
    "Lilac, clear & flowers",
    AGATE_SIZE,
    "A lilac and clear agate plaque with dried flowers, a birthday wish and the name. Write the name when you order.",
    ["Name & birthday wish", "Dried flowers", "Stand included"],
  ],
  [
    D("087"),
    "resin-agate-frames",
    "Butterfly Birthday Plaque",
    "white-green-butterfly-birthday-plaque",
    "White, green & gold",
    AGATE_SIZE,
    "A white agate plaque with butterflies, a crown, gold flakes and the birthday name. Write the name when you order.",
    ["Name & birthday wish", "Butterflies & crown", "Gold flakes"],
  ],
  [
    D("088"),
    "resin-agate-frames",
    "Congratulations Plaque",
    "lilac-green-gold-congratulations-plaque",
    "Lilac, green & gold",
    AGATE_SIZE,
    "A lilac agate plaque with gold flakes and your congratulations message. Write the message when you order.",
    ["Your message", "Gold flakes", "Stand included"],
  ],
  [
    D("090"),
    "resin-agate-frames",
    "Blessing Plaque for Mum",
    "peach-gold-blessing-plaque-mum",
    "Peach, clear & gold",
    AGATE_SIZE,
    "A peach agate plaque with a blessing for Mum in gold. Write the text when you order.",
    ["Your blessing", "Gold flakes", "Stand included"],
  ],
  [
    D("093"),
    "resin-agate-frames",
    "Scripture Plaque",
    "white-gold-scripture-plaque",
    "White, clear & gold",
    AGATE_SIZE,
    "A white agate plaque with a scripture verse of your choice and gold flakes. Write the verse when you order.",
    ["Your verse", "Gold flakes", "Stand included"],
  ],
  // ── Decor & gifts
  [
    D("008"),
    "resin-stands",
    "Freestanding Letter & Heart Stand",
    "green-pink-letter-heart-stand",
    "Green, pink & gold",
    "Letter stand (size coming soon)",
    "Freestanding initials with a heart in between, for a desk or shelf. Write the two letters when you order.",
    ["Two letters & a heart", "Stands on its own", "Gold flakes"],
  ],
  [
    D("028"),
    "resin-agate-frames",
    "Small Agate Floral Name Frame",
    "clear-floral-name-hoop",
    "Clear, real flowers & gold",
    SIZES.crystalFrame,
    "A clear wavy hoop with real pressed flowers and your name in gold, on a hanging chain. Write the name when you order.",
    ["Your name in gold", "Real pressed flowers", "Hanging chain"],
  ],
  [
    D("056"),
    "resin-decor",
    "Pressed Flower Phone Grips",
    "white-pressed-flower-phone-grips",
    "White & real flowers",
    "Phone grip (size coming soon)",
    "Round, heart or wavy phone grips with real pressed flowers.",
    ["Real pressed flowers", "Round, heart or wavy", "Sticks to any phone"],
  ],
  [
    D("058"),
    "resin-decor",
    "Ocean Wave Art Panel",
    "ocean-wave-art-panel",
    "Ocean blue, white & sand",
    "Art panel (size coming soon)",
    "A hand-poured ocean wave panel with real sand and shells, on a stand.",
    ["Ocean wave design", "Real sand & shells", "Stand included"],
  ],
  // ── Bulk orders
  [
    R("198dd97530a204924d4f59dcefc98e53"),
    "resin-bulk",
    "Graduation Keychains – Bulk Order",
    "white-gold-graduation-keychains-bulk",
    "White & gold",
    SIZES.circle,
    "Round white and gold keychains with a graduation cap, year and each name. Tell us the quantity and names on WhatsApp after you order.",
    ["Any quantity", "Each name printed", "Gold flakes"],
  ],
  [
    D("012"),
    "resin-bulk",
    "Butterfly Name Keychains – Bulk Order",
    "pink-glitter-butterfly-name-keychains-bulk",
    "Pink glitter & clear",
    SIZES.circle,
    "Round name keychains with pink glitter and a butterfly charm, made in bulk for parties. Tell us the quantity and names on WhatsApp after you order.",
    ["Any quantity", "Each name", "Butterfly charm"],
  ],
  [
    D("013"),
    "resin-bulk",
    "Floral Initial Name Keychains – Bulk Order",
    "white-floral-initial-name-keychains-bulk",
    "Pearl white & flowers",
    SIZES.circle,
    "Pearl-white round keychains with a floral initial and name, in bulk. Tell us the quantity and names on WhatsApp after you order.",
    ["Any quantity", "Initial & name", "Floral design"],
  ],
  [
    D("060"),
    "resin-bulk",
    "Wedding Favour Keychains – Bulk Order",
    "wedding-favour-keychains-bulk",
    "White, pink or blue & gold",
    SIZES.circle,
    "Wavy keychains with the couple's names and date, as wedding or event favours. Tell us the quantity, names and date on WhatsApp after you order.",
    ["Any quantity", "Names & date", "Choose colours"],
  ],
];

// Stands the owner saved to Downloads (2026-12-13, 4:39 PM). Same review note as above.
const STAND_SIZE = "Stand (size coming soon)";
REVIEW.push(
  [
    "F:Resin Name stand of EERA",
    "resin-stands-led",
    "Rose Petal Name Stand with LED Light",
    "rose-petal-gold-name-stand-led",
    "Rose petals & gold, warm LED",
    "Base: 6 inch (15 cm)",
    "Your name in letters full of real rose petals and gold flakes, on a clear base with a warm LED or cork light that makes it glow. Write the name when you order.",
    ["Your name", "Real rose petals & gold", "LED or cork light", "Base: 6 inch"],
  ],
  [
    "F:✨ Customized Resin Couple Name Stand",
    "resin-stands",
    "Couple Initials Stand – Purple & Gold",
    "purple-gold-couple-initials-stand",
    "Purple, gold leaf & gold base",
    STAND_SIZE,
    "Two initials joined by a gold heart, in purple with gold leaf, on a gold-flake base. Write the two letters when you order.",
    ["Two initials & a heart", "Gold leaf", "Stands on its own"],
  ],
  [
    "F:Letter stand",
    "resin-stands",
    "Initials Stand – Black & White Marble",
    "black-white-marble-initials-stand",
    "Black, white & silver",
    STAND_SIZE,
    "Initials in black and white marble on a silver-edged base. Write your letters when you order.",
    ["Your initials", "Marble finish", "Stands on its own"],
  ],
  [
    "F:Resin Alphabet Couple Name Stand",
    "resin-stands",
    "Rose Couple Initials Stand – A ♥ S",
    "rose-gold-couple-initials-stand-a-s",
    "Rose petals & gold, clear base",
    STAND_SIZE,
    "Two initials and a heart filled with real rose petals and gold flakes, on a clear base. Write the two letters when you order.",
    ["Two initials & a heart", "Real rose petals", "Clear gold-flake base"],
  ],
  [
    "F:Resin alphabet stand",
    "resin-stands",
    "Rose Couple Initials Stand – R ♥ S",
    "rose-gold-couple-initials-stand-r-s",
    "Rose petals & gold, gold base",
    STAND_SIZE,
    "Two initials and a heart in deep rose with gold flakes, on a gold-flake base. Write the two letters when you order.",
    ["Two initials & a heart", "Real rose petals", "Gold-flake base"],
  ],
  [
    "F:Resin Top Table",
    "resin-stands",
    "Rose Couple Initials Table Stand – D ♥ S",
    "rose-gold-couple-initials-table-stand-d-s",
    "Rose petals & gold",
    STAND_SIZE,
    "A table-top stand with two initials and a heart full of rose petals and gold flakes. Write the two letters when you order.",
    ["Two initials & a heart", "Real rose petals", "Gold-flake base"],
  ]
);

// Couple keychains the owner saved to Downloads (2026-12-13, 4:43 PM). Same review note as above.
const COUPLE = "resin-couple-keychains";
const PAIR = ["Set of 2", "Hearts fit together", "Size: 3.5 cm"];
REVIEW.push(
  [
    "F:302022718773594577",
    COUPLE,
    "Clear & Gold Couple Name Heart Keychains",
    "clear-gold-couple-name-heart-keychains",
    "Clear, white & gold leaf",
    SIZES.heart,
    "Two heart halves that fit together, with gold leaf and one name on each half, plus small butterfly charms. Write both names when you order.",
    [...PAIR, "Names in gold", "Butterfly charms"],
  ],
  [
    "F:718816790566351241",
    COUPLE,
    "Red & Gold Glitter Couple Name Heart Keychains",
    "red-gold-glitter-couple-name-heart-keychains",
    "Red glitter & gold",
    SIZES.heart,
    "Two heart halves, one red glitter and one gold, with a name on each and red heart beads. Write both names when you order.",
    [...PAIR, "Names in white", "Heart beads"],
  ],
  [
    "F:Black + Rose gold Valentines Keyrings",
    COUPLE,
    "Black & Rose Gold Couple Initial Heart Keychains",
    "black-rose-gold-couple-initial-heart-keychains",
    "Black & rose-gold flakes",
    SIZES.heart,
    "Two black puzzle heart halves with rose-gold flakes and one initial on each. Write both initials when you order.",
    [...PAIR, "Initials in white"],
  ],
  [
    "F:Corazón de resina",
    COUPLE,
    "Pink Couple Name Heart Keychains with Letter Charms",
    "pink-gold-couple-name-heart-letter-charm-keychains",
    "Pink glitter & gold",
    `${SIZES.heart} · ${SIZES.smallAlphabet}`,
    "Two pink puzzle heart halves with a name in gold on each, plus white initial charms. Write both names and initials when you order.",
    [...PAIR, "Names in gold", "Initial charms"],
  ],
  [
    "F:Handmade Key Chain Resin Friendship Heart",
    COUPLE,
    "Blue & Silver Friendship Heart Keychains",
    "blue-silver-friendship-heart-keychains",
    "Sky blue & silver leaf",
    SIZES.heart,
    "Two puzzle heart halves, one sky-blue glitter and one clear with silver leaf, for best friends or couples.",
    [...PAIR, "Silver leaf"],
  ],
  [
    "F:Heart keychain",
    COUPLE,
    "Best Friend Heart Keychains",
    "clear-silver-best-friend-heart-keychains",
    "Clear, silver & gold",
    SIZES.heart,
    'Two heart halves that read "BEST FRIEND" when put together, with silver flakes and small charms. You can change the words when you order.',
    [...PAIR, "Best friend text", "Charms included"],
  ]
);

// Circle keychains with names: Pinterest saves the owner added to Downloads (2026-12-13, 5:51 pm).
const CIRCLE_NAME = "resin-circle-name-keychains";
const NAME_GOLD = ["Your name", "Size: 4 cm"];
REVIEW.push(
  [
    "F:Sohail name adorable",
    CIRCLE_NAME,
    "Teal & Gold Glitter Name Keychain",
    "teal-gold-glitter-circle-name-keychain",
    "Teal pearl & gold glitter",
    SIZES.circle,
    "A round teal pearl keychain topped with gold glitter, with your name in gold. Write the name when you order.",
    [...NAME_GOLD, "Gold glitter"],
  ],
  [
    "F:Customizable Resin Keychain",
    CIRCLE_NAME,
    "Pink & Gold Leaf Name Keychain",
    "pink-clear-gold-leaf-circle-name-keychain",
    "Pink, clear & gold leaf",
    SIZES.circle,
    "A round keychain, half pink and half clear with gold leaf, with your name in black. Write the name when you order.",
    [...NAME_GOLD, "Gold leaf"],
  ],
  [
    "F:resin art ideas",
    CIRCLE_NAME,
    "Pastel Name Keychains with Gold Charm",
    "pastel-gold-leaf-circle-name-charm-keychains",
    "Many pastel colours & gold leaf",
    SIZES.circle,
    "Round pastel keychains with gold leaf, your name in black and a small clear gold-leaf charm. Choose your colour. Write the name and colour when you order.",
    [...NAME_GOLD, "Choose your colour", "Gold-leaf charm"],
  ],
  [
    "F:Elegant Resin Keychain with Arabic Name",
    CIRCLE_NAME,
    "Black & Gold Wavy Name Keychain",
    "black-gold-wavy-circle-name-keychain",
    "Black & gold flakes",
    SIZES.circle,
    "A wavy-edged black keychain with gold flakes and your name in gold, in any language. Write the name when you order.",
    [...NAME_GOLD, "Any language", "Gold flakes"],
  ],
  [
    "F:Aesthetic Custom Letter Keychains",
    CIRCLE_NAME,
    "Black & Gold Pearl Name Keychain",
    "black-gold-pearl-butterfly-circle-name-keychain",
    "Black, gold & pearls",
    SIZES.circle,
    "A black agate-style keychain with a gold edge, gold flakes, pearls, a gold butterfly and your name in gold. Write the name when you order.",
    [...NAME_GOLD, "Pearls & butterfly", "Gold edge"],
  ],
  [
    "F:Dm for order",
    CIRCLE_NAME,
    "Pastel Wavy Name Keychains",
    "pastel-wavy-circle-name-keychains",
    "White, pink, purple or blue",
    SIZES.circle,
    "Wavy-edged round keychains in soft pastel colours with gold or silver flakes and your name. Choose your colour. Write the name and colour when you order.",
    [...NAME_GOLD, "Choose your colour", "Wavy edge"],
  ],
  [
    "F:resin keychain (1)",
    CIRCLE_NAME,
    "Lilac & Gold Flower Name Keychains",
    "lilac-gold-flower-circle-name-keychains",
    "Lilac pearl, gold & dried flowers",
    SIZES.circle,
    "Round lilac pearl keychains with a gold edge, tiny dried flowers, gold flakes and your name in gold. Write the name when you order.",
    [...NAME_GOLD, "Dried flowers", "Gold edge"],
  ]
);

// Owner's Downloads, 2026-12-13 5:56–6:01 pm: frames and alphabet name keychains (Pinterest saves).
// Left out: "download.jpg" (has another maker's watermark).
const LETTER_NAME = ["Any letter A–Z", "Your name on it", "Size: 4 cm"];
REVIEW.push(
  [
    "F:Photo frame",
    "resin-small-agate-frames",
    "Besties Clear Flower Photo Frame",
    "clear-gold-flower-besties-photo-frame",
    "Clear, gold flakes & pressed flowers",
    SIZES.crystalFrame,
    'A clear wavy frame with two of your photos, pressed flowers, gold flakes and a word like "Besties" in gold, on a wooden easel. Send the photos on WhatsApp after you order.',
    ["2 photos", "Pressed flowers", "Your word in gold", "Wooden easel"],
  ],
  [
    "F:Swipe Right",
    "resin-small-agate-frames",
    "Pearl Birthday Photo Frame",
    "ivory-gold-pearl-birthday-photo-frame",
    "Ivory, gold & pearls",
    SIZES.crystalFrame,
    'An ivory agate frame with a gold edge, pearls, your round photo and "Happy Birthday" with the name in gold, on a wooden easel. Send the photo on WhatsApp after you order.',
    ["Your photo", "Pearls & gold edge", "Name in gold", "Wooden easel"],
  ],
  [
    "F:resin photo frame",
    "resin-circle-frames",
    "Ivory & Gold Couple Photo Frame",
    "ivory-gold-dried-flower-couple-circle-frame",
    "Ivory, gold & dried flowers",
    SIZES.circleFrame,
    "A round ivory frame with a gold edge, gold flakes, a dried flower bunch, your photo and your names in gold, on a gold stand. Send the photo on WhatsApp after you order.",
    ["Your photo", "Names in gold", "Dried flowers", "Gold stand"],
  ],
  [
    "F:Resin Frame ✅Size - 10 inch",
    "resin-big-circle-frames",
    "White Marble Big Wedding Photo Frame",
    "white-gold-silver-wedding-big-circle-frame",
    "White marble, gold & silver",
    "Big circle frame: 10 inch (25 cm)",
    "A big round white marble frame with a gold and silver edge, dried flowers, your photo, your names and the date in gold, with a metal stand. Send the photo on WhatsApp after you order.",
    ["Your photo", "Names & date in gold", "Dried flowers", "Metal stand"],
  ],
  [
    "F:A Aesthetic Alphabet Resin Keychain",
    "resin-name-keychains",
    "Letter A – White & Gold Leaf Name Keychain",
    "letter-a-white-gold-leaf-name-keychain",
    "Pearl white & gold leaf",
    SIZES.alphabet,
    "A pearl-white initial with gold leaf and your name in gold. Write your letter and name when you order.",
    LETTER_NAME,
  ],
  [
    "F:customised resin name alphabet keychains",
    "resin-name-keychains",
    "Letters D & A – White Silver Name Keychains",
    "letters-d-a-white-silver-name-keychains",
    "White & silver flakes",
    SIZES.alphabet,
    "White initials with silver flakes, your name in black and a small heart. Write your letter and name when you order.",
    LETTER_NAME,
  ],
  [
    "F:387591111696995876",
    "resin-name-keychains",
    "Letter M – Matte Black Name Keychain",
    "letter-m-matte-black-gold-name-keychain",
    "Matte black & gold",
    SIZES.alphabet,
    "A matte black initial with your name in gold. Write your letter and name when you order.",
    LETTER_NAME,
  ],
  [
    "F:Alphabet  name keychain",
    "resin-name-keychains",
    "Letter N – Black & Gold Leaf Name Keychain",
    "letter-n-black-gold-leaf-name-keychain",
    "Black & gold leaf",
    SIZES.alphabet,
    "A black initial with gold leaf and your name in gold. Write your letter and name when you order.",
    LETTER_NAME,
  ],
  [
    "F:Resin alphabet keychain with name letter N",
    "resin-name-keychains",
    "Letter N – Blue & White Glitter Name Keychain",
    "letter-n-blue-white-glitter-name-keychain",
    "Blue, white & blue glitter",
    SIZES.alphabet,
    "A white and blue initial with blue glitter and your name in gold. Write your letter and name when you order.",
    LETTER_NAME,
  ],
  [
    "F:Resin Keychain white and gold flakes",
    "resin-name-charm-keychains",
    "Letter N – White & Gold Name Keychain with Heart Charm",
    "letter-n-white-gold-name-heart-leaf-charm-keychain",
    "Pearl white & gold leaf",
    `${SIZES.alphabet} · ${SIZES.heart}`,
    "A pearl-white initial with gold leaf and your name in gold, with a white heart charm and a gold leaf charm. Write your letter and name when you order.",
    [...LETTER_NAME, "Heart & leaf charms"],
  ],
  [
    "F:846465692479998316",
    "resin-name-charm-keychains",
    "Letter N – Gold Glitter Name Keychain with Paw Charm",
    "letter-n-white-gold-glitter-name-paw-charm-keychain",
    "White & gold glitter",
    SIZES.alphabet,
    "A white and gold glitter initial with your name and a paw print, plus a paw charm. Great for pet lovers. Write your letter and name when you order.",
    [...LETTER_NAME, "Paw charm"],
  ]
);

// Spotify keychains: Pinterest saves the owner added to Downloads (2026-12-13, 9:25 pm).
// Left out: photos showing celebrities (BTS ×2, Ariana Grande, The Weeknd) and "Chaveiro Spotify" (watermark).
const SPOTIFY = "resin-spotify-keychains";
const SPOTIFY_SIZE = `${SIZES.spotify} · ${SIZES.spotifyBig}`;
const SONG = ["Your photo", "Your song", "Small 5.5 cm or big 8.5 cm"];
REVIEW.push(
  [
    "F:955818720908435294",
    SPOTIFY,
    "Clear Photo Song Keychain",
    "clear-photo-song-spotify-keychain",
    "Clear & black print",
    SPOTIFY_SIZE,
    "A clear keychain with your photo, your song name, a music player and a scan code. Send the photo and song on WhatsApp after you order.",
    SONG,
  ],
  [
    "F:Llaveros Spotify personalizados",
    SPOTIFY,
    "Glitter Couple Song Keychains",
    "glitter-purple-clear-couple-spotify-keychains",
    "Clear or purple glitter",
    SPOTIFY_SIZE,
    "A pair of glitter song keychains with your photo and a music player, in clear or purple glitter. Send the photo and song on WhatsApp after you order.",
    [...SONG, "Choose your colour"],
  ],
  [
    "F:Spotify bts keychain Resin keychain",
    SPOTIFY,
    "Clear Song Keychain – No Photo",
    "clear-song-name-spotify-keychain",
    "Clear & black",
    SPOTIFY_SIZE,
    "A simple clear keychain with your song name and a music player, no photo. Write the song when you order.",
    ["Your song", "No photo needed", "Small 5.5 cm or big 8.5 cm"],
  ],
  [
    "F:Personalized Spotify Keychain",
    SPOTIFY,
    "Photo Song Keychain with Names & Date",
    "white-photo-song-names-date-spotify-keychain",
    "White & black print",
    SPOTIFY_SIZE,
    "Your photo and song with a music player and scan code, plus your names and special date. Send the photo on WhatsApp and write the song, names and date when you order.",
    [...SONG, "Names & date"],
  ],
  [
    "F:60+ Valentines Day Gift Ideas",
    SPOTIFY,
    "Pink & Black Song Photo Keychains",
    "pink-black-couple-spotify-keychains",
    "Pink or black",
    SPOTIFY_SIZE,
    "Couple photo keychains in a pink or black music-player design with your song and words. Send the photo on WhatsApp and write the song when you order.",
    [...SONG, "Pink or black"],
  ],
  [
    "F:DIY Personalized Song Keychain",
    SPOTIFY,
    "Black, Clear & White Song Keychains",
    "black-clear-white-spotify-keychains",
    "Black, clear or white",
    SPOTIFY_SIZE,
    'Song keychains with your photo and a music player in black, clear or white, with a message like "Happy Valentine\'s Day". Send the photo on WhatsApp and write the song and message when you order.',
    [...SONG, "Black, clear or white"],
  ]
);

// Hexagon frames (Hexagon: 10.5 cm): Pinterest saves the owner added to Downloads (2026-12-13, 9:28 pm).
const HEX = "resin-hexagon-frames";
REVIEW.push(
  [
    "F:Resin Frame",
    HEX,
    "Hexagon Flower Photo Frame with Fairy Lights",
    "clear-flower-led-hexagon-photo-frame",
    "Clear, pink & white flowers, warm lights",
    SIZES.hexagon,
    "A clear hexagon with real dried flowers, two of your photos and your message, lit by warm fairy lights around the edge. Send the photos on WhatsApp after you order.",
    ["2 photos", "Real dried flowers", "Fairy lights", "Your message"],
  ],
  [
    "F:✨ Un recuerdo",
    HEX,
    "Pink Glitter Hexagon Photo Frame",
    "pink-glitter-hexagon-photo-frame",
    "Pink rim & glitter",
    SIZES.hexagon,
    "Your photo in a hexagon frame with a soft pink rim and sparkly glitter, on a wooden easel. Send the photo on WhatsApp after you order.",
    ["Your photo", "Glitter", "Wooden easel"],
  ],
  [
    "F:Beginners Guide_ Transform",
    HEX,
    "Rose Petal & Gold Hexagon",
    "clear-rose-petal-gold-hexagon",
    "Clear, rose petals & gold flakes",
    SIZES.hexagon,
    "A clear hexagon full of real rose petals and gold flakes. Use it as a coaster or a keepsake tray, or keep the petals from a special bouquet.",
    ["Real rose petals", "Gold flakes", "Coaster or keepsake"],
  ],
  [
    "F:12 Unique Holiday Gifts",
    HEX,
    "White & Gold Hexagon Coasters",
    "white-gold-flower-hexagon-coasters",
    "White & gold flowers",
    SIZES.hexagon,
    "A pair of white hexagons with dried flowers and gold. Use them as coasters or small trinket trays.",
    ["Set of 2", "Dried flowers & gold", "Coaster or trinket tray"],
  ],
  [
    "F:Mini resin frame for bestie",
    HEX,
    "Bestie Hexagon Photo Frame with Fairy Lights",
    "clear-flower-led-bestie-hexagon-frame",
    "Clear, pastel flowers, warm lights",
    SIZES.hexagon,
    "A clear hexagon with dried flowers, your photo and a friendship quote, lit by warm fairy lights. Send the photo on WhatsApp after you order.",
    ["Your photo", "Your quote", "Dried flowers", "Fairy lights"],
  ]
);

// Coasters + one photo keychain: Pinterest saves the owner added to Downloads (2026-12-13, 9:30 pm).
const COASTER = "resin-coasters";
const COASTER_SIZE = "Coaster (size coming soon)";
REVIEW.push(
  [
    "F:Flower Tray and Coaster Molds",
    COASTER,
    "Purple Flower Coaster with Gold Edge",
    "purple-gold-flower-coaster",
    "Purple shimmer & gold edge",
    COASTER_SIZE,
    "A flower-shaped coaster in shimmering purple with a gold edge and a raised flower centre. Choose your colour when you order.",
    ["Flower shape", "Gold edge", "Choose your colour"],
  ],
  [
    "F:Resin Art Coasters",
    COASTER,
    "Pastel Flower Coasters",
    "pastel-pearl-gold-flower-coasters",
    "Pink, blue, yellow & pearl white",
    COASTER_SIZE,
    "Flower-shaped coasters in soft pearl pastels with a gold edge and a glittery centre. Choose your colours when you order.",
    ["Flower shape", "Gold edge", "Mix your colours"],
  ],
  [
    "F:877427939893372638",
    COASTER,
    "White & Gold Flower Coasters",
    "white-gold-flower-coasters",
    "Pearl white & gold flakes",
    COASTER_SIZE,
    "Pearl-white flower coasters with a gold edge and gold flakes in the centre.",
    ["Flower shape", "Gold edge", "Gold flakes"],
  ],
  [
    "F:Resin coasters",
    COASTER,
    "Ivory & Gold Agate Coasters",
    "ivory-gold-agate-coasters",
    "Ivory & gold",
    COASTER_SIZE,
    "Agate-style ivory coasters with a gold edge and gold flakes.",
    ["Agate shape", "Gold edge", "Gold flakes"],
  ],
  [
    "F:Resin photo keychain",
    "resin-photo-keychains",
    "Wavy Square Photo Keychain with Rose Petals",
    "clear-rose-gold-wavy-square-photo-keychain",
    "Clear, rose petals & gold",
    SIZES.kuttySquare,
    "Your photo in a clear wavy-edged square keychain with rose petals and gold flakes. Send the photo on WhatsApp after you order.",
    ["Your photo", "Rose petals & gold flakes", "Size: 5.5 cm"],
  ]
);

// More coasters: Pinterest saves the owner added to Downloads (2026-12-13, 9:34 pm).
// Left out: "690810030356122304 (1).jpg" (same photo as 690810030356122304.jpg).
const AGATE_COASTER = ["Agate shape", "Gold edge"];
REVIEW.push(
  [
    "F:1122451907170378543",
    COASTER,
    "Colour & Gold Leaf Agate Coasters",
    "colour-white-gold-leaf-agate-coasters",
    "Green, black, purple, pink, blue or red with white & gold leaf",
    COASTER_SIZE,
    "Agate coasters, half colour and half pearl white, with gold leaf and a gold edge. Choose your colours when you order.",
    [...AGATE_COASTER, "Gold leaf", "Mix your colours"],
  ],
  [
    "F:690810030356122304",
    COASTER,
    "Ivory & Gold Leaf Agate Coasters",
    "ivory-gold-leaf-agate-coasters",
    "Ivory & gold leaf",
    COASTER_SIZE,
    "Ivory agate coasters with a band of gold leaf and a gold edge.",
    [...AGATE_COASTER, "Gold leaf"],
  ],
  [
    "F:Can be customised",
    COASTER,
    "Colour & Gold Agate Tea Coasters",
    "colour-white-gold-agate-tea-coasters",
    "Pink, green, black or red with white & gold",
    COASTER_SIZE,
    "Tea and coffee coasters, part colour and part white, with a gold-flake band and gold edge. Choose your colours when you order.",
    [...AGATE_COASTER, "Gold flakes", "Mix your colours"],
  ],
  [
    "F:877427939893372649",
    COASTER,
    "Pearl White Coasters with Pearls & Crystals",
    "pearl-white-crystal-agate-coasters",
    "Pearl white swirl, pearls & crystals",
    COASTER_SIZE,
    "Pearl-white swirl coasters with a gold edge, decorated with pearls, crystals and gold flakes.",
    [...AGATE_COASTER, "Pearls & crystals"],
  ],
  [
    "F:Simple Resin coaster",
    COASTER,
    "Pink & Gold Leaf Coaster",
    "pink-clear-gold-leaf-coaster",
    "Pink pearl, clear & gold leaf",
    COASTER_SIZE,
    "A pink pearl swirl coaster with a clear side full of gold leaf. Choose your colour when you order.",
    ["Wavy edge", "Gold leaf", "Choose your colour"],
  ],
  [
    "F:Comment for ordering",
    COASTER,
    "Ivory Geode Coasters with Gold Flakes",
    "ivory-clear-gold-geode-coasters",
    "Ivory, clear & gold flakes",
    COASTER_SIZE,
    "Ivory geode-style coasters with a clear band full of gold flakes and a gold edge.",
    [...AGATE_COASTER, "Gold flakes"],
  ],
  [
    "F:Moonstone White Geode",
    COASTER,
    "Moonstone White Geode Coasters",
    "moonstone-white-gold-geode-coasters",
    "Pearl white & gold",
    COASTER_SIZE,
    "Pearl-white geode coasters with a gold-flake centre and a gold edge.",
    [...AGATE_COASTER, "Gold-flake centre"],
  ],
  [
    "F:Арт_ wb",
    COASTER,
    "White & Gold Glitter Agate Coaster",
    "white-clear-gold-glitter-agate-coaster",
    "White, clear & gold glitter",
    COASTER_SIZE,
    "A white agate coaster with a clear top full of gold glitter and a gold edge.",
    [...AGATE_COASTER, "Gold glitter"],
  ],
  [
    "F:White and Gold Resin Coaster",
    COASTER,
    "White Sparkle Geode Coasters",
    "white-sparkle-gold-geode-coasters",
    "White, sparkle & gold",
    COASTER_SIZE,
    "White geode coasters with a sparkly centre, gold flakes and a gold edge.",
    [...AGATE_COASTER, "Sparkly centre"],
  ]
);

// Baby foot (Kolantha kaal) keychains: Pinterest saves the owner added to Downloads (2026-12-13, 9:36 pm).
const FOOT = "resin-baby-foot-keychains";
const BIRTH = ["Baby's name", "Birth date, time, weight & height", "Size: 6.5 cm"];
REVIEW.push(
  [
    "F:709950328801573597",
    FOOT,
    "Lilac Glitter Baby Foot Keychain with Photo",
    "lilac-glitter-baby-foot-photo-keychain",
    "Lilac glitter & gold",
    SIZES.kolanthaKaal,
    "A lilac glitter baby-foot keychain with your baby's name and birth details, plus a round photo charm. Send the photo on WhatsApp and write the details when you order.",
    [...BIRTH, "Round photo charm"],
  ],
  [
    "F:💙✨ Porte-clés",
    FOOT,
    "Blue Glitter Baby Foot Keychain with Heart",
    "blue-glitter-baby-foot-heart-keychain",
    "Blue glitter",
    SIZES.kolanthaKaal,
    "A blue glitter baby-foot keychain with the year on the toes, your baby's name and birth details, plus a small heart charm. Write the details when you order.",
    [...BIRTH, "Heart charm"],
  ],
  [
    "F:download (1)",
    FOOT,
    "White & Blue Glitter Baby Foot Keychain with Tassel",
    "white-blue-glitter-baby-foot-tassel-keychain",
    "White & blue glitter",
    SIZES.kolanthaKaal,
    "A white baby-foot keychain with blue glitter toes, your baby's name and birth details, and a blue tassel. Write the details when you order.",
    [...BIRTH, "Tassel"],
  ],
  [
    "F:download (2)",
    FOOT,
    "Pastel Baby Foot Keychains with Tassel",
    "pastel-baby-foot-tassel-keychains",
    "Mint or lilac glitter",
    SIZES.kolanthaKaal,
    "Mint or lilac glitter baby-foot keychains with the date on the toes, your baby's name and birth details, a tassel and a little charm. Write the details and colour when you order.",
    [...BIRTH, "Tassel & charm"],
  ],
  [
    "F:Tem datas",
    FOOT,
    "Pink Glitter Baby Foot Keychain with Tassel",
    "pink-glitter-baby-foot-tassel-keychain",
    "Clear pink glitter",
    SIZES.kolanthaKaal,
    "A clear pink glitter baby-foot keychain with your baby's name and birth details, a pink tassel and pearl beads. Write the details when you order.",
    [...BIRTH, "Tassel & pearls"],
  ]
);

export const REVIEW_SOURCE: Record<string, string> = {};
for (const [src, category, name, slug, color, dimensions, description, features] of REVIEW) {
  REVIEW_SOURCE[slug] = src;
  resinProducts.push({
    name,
    slug,
    category,
    folder: "",
    photos: REMOVED_BY_OWNER.has(slug) ? 0 : 1,
    price: null,
    stock: category === "resin-bulk" ? 500 : 20,
    color,
    dimensions,
    weightGrams: category.includes("keychain") || category === "resin-bulk" ? 25 : 500,
    description,
    features,
  });
}

function decor(
  category: ResinProduct["category"],
  folder: ResinProduct["folder"],
  name: string,
  slug: string,
  photos: number,
  rest: Pick<ResinProduct, "color" | "dimensions" | "weightGrams" | "description" | "features">
): ResinProduct {
  return { name, slug, category, folder, photos, price: null, stock: 10, ...rest };
}

function rose(name: string, slug: string, extra: Extra = {}): ResinProduct {
  return {
    name,
    slug,
    category: "resin-rose-keychains",
    folder: "rose-preservation",
    photos: 1,
    price: null,
    stock: 20,
    color: "Rose red & gold",
    dimensions: SIZES.circle,
    weightGrams: 25,
    description: "Real rose petals preserved in resin with gold flakes.",
    features: ["Real rose petals", "Gold flakes", "Hand-poured resin"],
    ...extra,
  };
}

// Shared details for the alphabet keychain designs (approx. 4 cm letters, any letter A–Z).
type Extra = Partial<
  Pick<ResinProduct, "photos" | "description" | "features" | "dimensions" | "weightGrams" | "category" | "folder">
>;

function plain(name: string, slug: string, color: string, extra: Extra = {}): ResinProduct {
  return {
    name,
    slug,
    category: "resin-keychains",
    folder: "keychains",
    photos: 1,
    price: null,
    stock: 20,
    color,
    dimensions: SIZES.alphabet,
    weightGrams: 20,
    description: `Your initial hand-poured in ${color.toLowerCase()} resin. Any letter A–Z: write your letter when you order.`,
    features: ["Any letter A–Z", "Hand-poured resin", "Ring & chain included", "Approx. 4 cm letter"],
    ...extra,
  };
}

function charm(name: string, slug: string, color: string, charms: string, extra: Extra = {}): ResinProduct {
  return {
    name,
    slug,
    category: "resin-charm-keychains",
    folder: "keychains-with-charms",
    photos: 1,
    price: null,
    stock: 20,
    color,
    dimensions: SIZES.alphabet,
    weightGrams: 25,
    description: `Your initial hand-poured in ${color.toLowerCase()} resin, finished with ${charms}. Any letter A–Z: write your letter when you order.`,
    features: ["Any letter A–Z", `Comes with ${charms}`, "Hand-poured resin", "Approx. 4 cm letter"],
    ...extra,
  };
}

// ── Sections ──────────────────────────────────────────────────────
// Each section (category) and its photo folder under public/images/resin-art/.
export const FOLDERS = {
  // Keychains tab
  "resin-keychains": "keychains alphabtes", // owner's folder names
  "resin-name-keychains": "keychains alphabtes -with-names",
  "resin-circle-name-keychains": "circle-keychains-with-names",
  "resin-circle-name-charm-keychains": "circle-keychains-with-names-and-charms",
  "resin-charm-keychains": "keychains alphabtes-with-charms",
  "resin-name-charm-keychains": "keychains alphabets-with-names-and-charms",
  "resin-double-decker": "double-decker",
  "resin-couple-keychains": "couple-keychains",
  "resin-photo-keychains": "photo-keychains",
  "resin-spotify-keychains": "spotify-keychains",
  "resin-baby-foot-keychains": "baby-foot-keychains",
  "resin-embossed-keychains": "embossed-sticker-keychains",
  "resin-shape-keychains": "shape-keychains",
  // Rose Preservation tab
  "resin-rose-keychains": "rose-alphabet-keychains",
  "resin-rose-charm-keychains": "rose-keychains-with-charms",
  "resin-rose-name-keychains": "rose-keychains-with-names",
  "resin-rose-name-charm-keychains": "rose-alphabet-keychains-with-names-and-charms",
  "resin-rose-circle-keychains": "rose-circle-keychains",
  "resin-rose-circle-charm-keychains": "rose-circle-keychains-name-with-charms",
  // Frames tab (by shape)
  "resin-heart-frames": "frames/heart",
  "resin-agate-frames": "frames/agate",
  "resin-small-agate-frames": "frames/agate/small agate", // owner's folder name
  "resin-big-circle-frames": "frames/circle/Big circle", // owner's folder name
  "resin-circle-frames": "frames/circle",
  "resin-square-frames": "frames/square",
  "resin-hexagon-frames": "frames/hexagon",
  // Bookmarks tab
  "resin-bookmarks": "bookmarks",
  // Clocks tab
  "resin-clocks": "clocks",
  // Decor & Gifts tab
  "resin-stands-led": "decor/stands-with-led",
  "resin-stands": "decor/stands",
  "resin-decor": "decor",
  "resin-coasters": "decor/coasters",
  // Bulk Orders tab
  "resin-bulk": "bulk-orders",
} as const;

// Products whose section differs from the one their helper above gives them.
const SECTION_OF: Record<string, ResinCategory> = {
  "letter-d-ruby-red-clear-gold-keychain": "resin-rose-keychains", // owner moved it
  // Circle keychains with names & charms (round, not alphabet), owner 2026-12-13
  "magenta-gold-name-letter-charm-keychains": "resin-circle-name-charm-keychains",
  "pastel-gold-wavy-name-pearl-keychains": "resin-circle-name-charm-keychains",
  "pink-gold-wavy-couple-name-heart-charm-keychain": "resin-circle-name-charm-keychains",
  "red-gold-wavy-name-letter-charm-keychain": "resin-circle-name-charm-keychains",
  // Circle keychains with names (round discs, not alphabet), owner 2026-12-13
  "lilac-gold-wavy-name-keychains": "resin-circle-name-keychains",
  "red-gold-wavy-name-keychain": "resin-circle-name-keychains",
  "red-white-gold-rim-name-keychain": "resin-circle-name-keychains",
  // Keychains with names & charms
  "letter-d-pearl-white-gold-name-heart-charm-keychain": "resin-name-charm-keychains",
  "letter-b-pink-gold-name-heart-charm-keychain": "resin-name-charm-keychains",
  "pearl-white-name-letter-leaf-charm-keychain": "resin-name-charm-keychains",
  // Double decker (owner, 2026-12-13)
  "letter-j-rose-gold-heart-charm-keychain": "resin-rose-keychains", // owner moved it
  "letters-s-d-pearl-white-rose-petal-keychains": "resin-double-decker",
  // Rose with names
  "letter-r-pearl-white-rose-name-keychain": "resin-rose-name-charm-keychains", // owner moved it
  "letter-m-red-rose-gold-star-charm-keychain": "resin-charm-keychains", // owner moved it
  // Rose with names & charms
  "letter-a-ruby-rose-gold-name-heart-charm-keychain": "resin-rose-name-charm-keychains",
  // Rose circle keychains (round, not alphabet), owner 2026-12-13
  "rose-gold-couple-name-keychain": "resin-rose-circle-keychains",
  "rose-petal-wavy-name-keychain": "resin-rose-circle-keychains",
  "rose-heart-name-date-keychain": "resin-rose-circle-charm-keychains", // owner moved it
  // Double decker (owner, 2026-12-13)
  "rose-circle-couple-name-heart-number-charm-keychain": "resin-rose-circle-charm-keychains", // owner asked
  "rose-petal-name-charm-keychain": "resin-rose-circle-charm-keychains",
  // Heart frames
  "hanging-heart-birthday-frame": "resin-heart-frames",
  "baby-announcement-heart-frame": "resin-heart-frames",
  "heart-timeline-frame": "resin-heart-frames",
  // Agate frames (wavy agate-slice edge)
  "rose-petal-birthday-calendar-frame": "resin-agate-frames",
  "pearl-couple-name-plaque": "resin-agate-frames",
  // Circle frames
  "preserved-rose-circle-frame": "resin-circle-frames",
  // Owner moved these three into the agate folder.
  "preserved-rose-pearl-crystal-frame": "resin-agate-frames",
  "rose-petal-anniversary-crystal-frame": "resin-agate-frames",
  "ocean-baby-birth-frame": "resin-agate-frames",
  // Small agate frames, Crystal frame 10.5 cm (owner sorted them into "small agate", 2026-12-13)
  "strong-woman-plaque-for-mum": "resin-small-agate-frames",
  "purple-white-couple-name-agate-frame": "resin-small-agate-frames",
  "pink-purple-birthday-photo-frame-stand": "resin-small-agate-frames",
  "white-gold-blessing-plaque-flowers": "resin-small-agate-frames",
  "lilac-clear-birthday-plaque": "resin-small-agate-frames",
  "white-green-butterfly-birthday-plaque": "resin-small-agate-frames",
  "lilac-green-gold-congratulations-plaque": "resin-small-agate-frames",
  "peach-gold-blessing-plaque-mum": "resin-small-agate-frames",
  "white-gold-scripture-plaque": "resin-small-agate-frames",
  // Big circle frames (owner's "Big circle" folder)
  "pink-gold-round-wedding-photo-frame": "resin-big-circle-frames",
  // Bulk (owner moved it)
  "black-gold-a-z-keychains": "resin-bulk",
  // Bookmarks
  "gold-leaf-feather-bookmark": "resin-bookmarks",
};

for (const p of resinProducts) {
  const category = (SECTION_OF[p.slug] ?? p.category) as ResinCategory;
  if (!(category in FOLDERS)) throw new Error(`Resin product "${p.slug}" has no section (category "${category}").`);
  p.category = category;
  p.folder = FOLDERS[category];
  if (category === "resin-small-agate-frames") p.dimensions = SIZES.crystalFrame;
  if (category === "resin-big-circle-frames") p.dimensions = SIZES.circleBig;
  // Owner: circle keychain 4 cm.
  if (/circle.*keychains/.test(category) && /coming soon|^Keychain: 4 cm$/.test(p.dimensions))
    p.dimensions = SIZES.circle;
  // Owner's sizes, 2026-12-13. The size shows in "dimensions", so old "Size: …" features are dropped.
  const setSize = (d: string) => {
    p.dimensions = d;
    p.features = p.features.filter((f) => !/^Size:/.test(f));
  };
  if (category === "resin-agate-frames" && /coming soon/.test(p.dimensions)) setSize("Agate frame: 21 cm");
  if (category === "resin-heart-frames") setSize("Heart frame: 15 cm"); // owner: all heart frames are 15 cm
  if (category === "resin-clocks") setSize("Wall clock: 25 cm");
  if (category === "resin-coasters") setSize(/flower/.test(p.slug) ? "Flower coaster: 11.5 cm" : "Coaster: 10.5 cm");
  if (category === "resin-couple-keychains" && p.dimensions.includes(SIZES.heart))
    setSize(p.dimensions.replace(SIZES.heart, SIZES.smallHeartHeight)); // owner: couple hearts are 4.5 cm
  if (p.slug === "letter-m-purple-gold-heart-floral-initial-keychain") setSize(SIZES.smallHeartHeight);
  // Owner: show inches too, e.g. "Alphabet: 4 cm (1.6 in)".
  const withInches = (s: string) =>
    s.replace(
      /(\d+(?:\.\d+)?) cm(?! \()/g,
      (_m, n: string) => `${n} cm (${(Number(n) / 2.54).toFixed(1).replace(/\.0$/, "")} in)`
    );
  if (!/inch/.test(p.dimensions)) p.dimensions = withInches(p.dimensions);
  p.features = p.features.map((f) => (/inch/.test(f) ? f : withInches(f)));
}
