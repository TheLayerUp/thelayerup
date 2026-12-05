// Products featured in the homepage reels (see src/config/showcase.ts — `slug` must match).
// `npm run products:reels` creates any that don't exist yet as hidden drafts with the
// reel video and a still from it; it never touches a product that already exists.
// Then, in the admin: set price and stock, check the copy, tick "Live on store".

export const reelProducts: {
  slug: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  color?: string;
}[] = [
  {
    slug: "swirl-lamp",
    name: "Swirl Lamp",
    category: "lamps",
    description:
      "A twisted, ribbed lamp shade that wraps light in soft spirals. Glows beautifully in a dark room and looks like a sculpture when it's switched off.",
    features: ["Spiral ribbed shade spreads light evenly", "Printed layer by layer in our Chennai studio"],
  },
  {
    slug: "one-piece-coasters",
    name: "One Piece Coasters",
    category: "gifts",
    description:
      "Round coasters with anime character art that glows in the dark. A fun desk or coffee-table piece for any fan.",
    features: ["Glow-in-the-dark artwork", "Ask us for your favourite characters"],
  },
  {
    slug: "gopuram-glow",
    name: "Gopuram Glow",
    category: "wall-art",
    description:
      "A temple gopuram in fine printed detail that glows green in the dark. A calm, striking piece for a pooja room or living room shelf.",
    features: [
      "Glow-in-the-dark finish, charges under room light",
      "Detailed tiers inspired by South Indian temple towers",
    ],
  },
  {
    slug: "wavy-clock",
    name: "Wavy Clock",
    category: "desk-tech",
    description:
      "A soft, rounded-square clock with a rippled face and bold hands. Quiet, modern and at home on a desk, shelf or windowsill.",
    features: ["Rippled face catches light and shadow"],
    color: "White",
  },
  {
    slug: "name-sign",
    name: "Custom Name Sign",
    category: "gifts",
    description:
      "Your name, brand or handle as a bold layered 3D sign for walls, desks and shop counters. Send us the text and colours you want.",
    features: [
      "Any name or short text",
      "Two-colour layered lettering",
      "Great for rooms, studios and small businesses",
    ],
  },
];
