export interface TeamMember {
  slug: string;
  name: string;
  shortName: string;
  role: string;
  focus: string;
  tag: string;
  bio: string;
  image: string;
}

export const teamMembers: readonly TeamMember[] = [
  {
    slug: "kavin",
    name: "Kavin",
    shortName: "Kavin",
    role: "Co-Founder",
    focus: "Web, Content & Operations",
    tag: "Day-One Builder",
    bio: "Bought the domain, built the website, and posted our very first videos the morning after the 2 AM spark. Keeps the store, storytelling, and daily ops moving.",
    image: "/images/team/kavin.png",
  },
  {
    slug: "aravind",
    name: "Aravind",
    shortName: "Aravind",
    role: "Co-Founder",
    focus: "Operations & Quality",
    tag: "Drafted at 2 AM",
    bio: "Peacefully asleep when the company was born — and woke up a co-founder. Brings steady hands to operations and makes sure every print earns our stamp.",
    image: "/images/team/aravind.png",
  },
  {
    slug: "dino",
    name: "Pragathiswar (Dino)",
    shortName: "Dino",
    role: "Co-Founder",
    focus: "The Spark & Vision",
    tag: "Started It All",
    bio: 'The one who asked, "Can we start a 3D printing business?" in the middle of the night. Guides our creative direction and keeps the studio anchored to its mission.',
    image: "/images/team/dino.png",
  },
  {
    slug: "mohan-kumar",
    name: "Mohan Kumar",
    shortName: "Mohan",
    role: "Co-Founder",
    focus: "Production & Craft",
    tag: "Layer Perfectionist",
    bio: "Said yes the instant the idea came up. Obsesses over slicer settings, clean layer lines, and smooth finishes so every piece feels thoughtfully made.",
    image: "/images/team/mohan-kumar.png",
  },
  {
    slug: "monisha",
    name: "Monisha",
    shortName: "Monisha",
    role: "Team Member",
    focus: "Creative & Design",
    tag: "Creative Eye",
    bio: "Shapes the visual soul behind our pieces — from thoughtful gift concepts and color pairings to the little details that turn a print into a keepsake.",
    image: "/images/team/monisha.png",
  },
] as const;
