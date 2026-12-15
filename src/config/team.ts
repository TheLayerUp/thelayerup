export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  focus: string;
  badge: string;
  bio: string;
  initials: string;
  /** Subtle warm gradient tokens for the fallback portrait frame (light & dark safe). */
  accentClass: string;
  /**
   * Optional portrait path under `public/images/team/<slug>.png`.
   * Leave `undefined` until the image asset exists on disk so `next/image` never 404s.
   */
  image?: string;
  /** True when the member prefers a stylized artistic portrait for privacy. */
  privacyStylized?: boolean;
}

export const teamMembers: readonly TeamMember[] = [
  {
    slug: "kavin",
    name: "Kavin",
    role: "Co-Founder",
    focus: "Web, Content & Operations",
    badge: "Day-One Builder",
    bio: "Bought the domain, built the website, and posted our very first videos the morning after the 2 AM idea. Keeps our online store, storytelling, and daily operations moving.",
    initials: "K",
    accentClass: "from-primary/20 via-primary/10 to-surface-2",
    image: "/images/team/kavin.jpg",
  },
  {
    slug: "aravind",
    name: "Aravind",
    role: "Co-Founder",
    focus: "Operations & Quality",
    badge: "Drafted at 2 AM",
    bio: "Peacefully asleep when the company was born — and woke up a co-founder. Brings steady hands to operations and makes sure every single print meets our quality bar.",
    initials: "A",
    accentClass: "from-warning/20 via-primary/10 to-surface-2",
    image: "/images/team/aravind.jpg",
  },
  {
    slug: "dino",
    name: "Dino (Pragathiswar)",
    role: "Co-Founder",
    focus: "The Spark & Vision",
    badge: "The 2 AM Spark",
    bio: 'The one who asked, "Can we start a 3D printing business?" in the middle of the night. Guides our creative direction and keeps the studio anchored to its mission.',
    initials: "DP",
    accentClass: "from-primary/25 via-warning/10 to-surface-2",
    image: "/images/team/dino.jpg",
  },
  {
    slug: "mohan-kumar",
    name: "Mohan Kumar",
    role: "Co-Founder",
    focus: "Production & Craft",
    badge: "Craft & Precision",
    bio: "Said yes the instant the idea came up. Obsesses over slicer settings, clean layer lines, and smooth finishes so every piece feels thoughtfully made.",
    initials: "MK",
    accentClass: "from-success/15 via-primary/10 to-surface-2",
    image: "/images/team/mohan-kumar.jpg",
  },
  {
    slug: "monisha",
    name: "Monisha",
    role: "Team Member",
    focus: "Creative & Design",
    badge: "Creative Eye",
    bio: "Shapes the visual soul behind our pieces — from thoughtful gift concepts and color pairings to the little details that turn a print into a keepsake.",
    initials: "M",
    accentClass: "from-primary/15 via-surface-2 to-primary/20",
    image: "/images/team/monisha.jpg",
    privacyStylized: true,
  },
] as const;
