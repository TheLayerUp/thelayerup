// Single source of truth for brand + business rules.
export const site = {
  name: process.env.NEXT_PUBLIC_APP_NAME || "TheLayerUp",
  tagline: "Crafted layer by layer, designed for you.",
  description: "Premium 3D printed lamps, decor, keychains, and custom prints. Designed and printed in Chennai, India.",
  url: (process.env.NEXT_PUBLIC_APP_URL || "https://thelayerup.in").replace(/\/$/, ""),
  orderPrefix: "TLU",
  contact: {
    email: "hello@thelayerup.in",
    phone: "+91 63832 71769",
    whatsapp: "916383271769",
    city: "Chennai, Tamil Nadu",
  },
  social: {
    instagram: "https://www.instagram.com/thelayerup.in/",
    instagramHandle: "@thelayerup.in",
  },
  shipping: {
    /** Orders at or above this subtotal ship free. Null applies the flat rate to every order. */
    freeAbove: null as number | null,
    flatRate: 0,
  },
  // Cash on delivery: off for now. ⚠️ Fee and cap are starting values; tune them to your courier's COD charges.
  cod: {
    enabled: false,
    fee: 49,
    /** COD is offered up to this order total; above it, pay online. */
    maxOrder: 5000,
  },
  // Matches the refund policy: damage/defects reported within 48 hours of delivery.
  returns: {
    windowHours: 48,
    reasons: ["Damaged in transit", "Printing defect", "Wrong item received", "Item missing from parcel"],
  },
  // Features switched off until there's demand for them (see docs/site-review-2026-12.md, section 6).
  // The code stays; flip a flag to bring a feature back.
  features: {
    blog: false,
    newsletter: false,
    referral: false,
    wishlist: false,
    /** Web push also needs VAPID keys. */
    push: false,
  },
  // Refer-a-friend. ⚠️ Starting values; set them to what you're happy to give away.
  referral: {
    /** Welcome coupon for the friend who signs up with a code. */
    friendPercent: 10,
    friendMaxDiscount: 200,
    /** Thank-you coupon for the referrer after the friend's first order. */
    referrerFlat: 100,
    referrerMinOrder: 499,
  },
} as const;

/** One-tap contact links, shared by the floating contact button, footer and contact page. */
export const contactLinks = {
  whatsapp: `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(`Hi ${site.name}! I have a question.`)}`,
  instagram: site.social.instagram,
  instagramDm: `https://ig.me/m/${site.social.instagramHandle.slice(1)}`,
  phone: `tel:${site.contact.phone.replace(/\s/g, "")}`,
};

export function shippingFor(
  subtotal: number,
  rule: { freeAbove: number | null; flatRate: number } = site.shipping
): number {
  if (subtotal === 0) return 0;
  return rule.freeAbove !== null && subtotal >= rule.freeAbove ? 0 : rule.flatRate;
}

export function describeShippingPrice(): string {
  const { flatRate, freeAbove } = site.shipping;
  if (flatRate === 0) return "Shipping is free for online orders.";
  if (freeAbove === null) return `Shipping costs ₹${flatRate} per order.`;
  return `Shipping is free on orders of ₹${freeAbove} or more after discounts. Shipping costs ₹${flatRate} below that.`;
}
