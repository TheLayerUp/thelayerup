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
    focus: "Website, Operations, Content & Customers",
    tag: "Day-One Builder",
    bio: "Bought the domain, built the website, and posted our very first videos the morning after the 2 AM spark. Manages our website, daily operations, content, and customer conversations.",
    image: "/images/team/kavin.png",
  },
  {
    slug: "aravind",
    name: "Aravind",
    shortName: "Aravind",
    role: "Co-Founder",
    focus: "Operations & Website",
    tag: "Drafted at 2 AM",
    bio: "Peacefully asleep when the company was born, and woke up a co-founder. Manages our day-to-day operations and keeps the website running smoothly.",
    image: "/images/team/aravind.png",
  },
  {
    slug: "dino",
    name: "Pragathiswar (Dino)",
    shortName: "Dino",
    role: "Co-Founder",
    focus: "Inventory & Packaging",
    tag: "Started It All",
    bio: 'The one who asked, "Can we start a 3D printing business?" in the middle of the night. Manages our inventory and makes sure every order is packed safely before it leaves Chennai.',
    image: "/images/team/dino.png",
  },
  {
    slug: "mohan-kumar",
    name: "Mohan Kumar",
    shortName: "Mohan",
    role: "Co-Founder",
    focus: "Production & Customers",
    tag: "Layer Perfectionist",
    bio: "Said yes the instant the idea came up. Leads our 3D printing production and works closely with customers to make sure every piece comes out just right.",
    image: "/images/team/mohan-kumar.png",
  },
  {
    slug: "monisha",
    name: "Monisha",
    shortName: "Monisha",
    role: "Team Member",
    focus: "Resin Art Production, Customers & Creative",
    tag: "Creative Eye",
    bio: "Helped us from our earliest days while running her own resin art work, then officially joined on Dec 3, 2026 to merge resin art into TheLayerUp. Manages complete resin art production, customers, and our creative work.",
    image: "/images/team/monisha.png",
  },
] as const;
