export const SITE = {
  studio: "Arichan Software",
  person: "Guram Nozadze",
  email: "gukanozadze@gmail.com",
  linkedin: "https://www.linkedin.com/in/guram-nozadze/",
} as const;

export const MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent("New project")}`;

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  url: string;
  domain: string;
  /** Brand color of the product; tints the index while it is active. */
  accent: string;
  image?: { src: string; width: number; height: number };
  metric?: { value: string; label: string };
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "plusconverter",
    name: "PlusConverter",
    category: "P2P marketplace",
    summary: "Georgia's peer-to-peer exchange for Bank of Georgia PLUS points.",
    url: "https://plusconverter.ge",
    domain: "plusconverter.ge",
    accent: "#ff5a1f",
    image: { src: "/work/plusconverter.webp", width: 1200, height: 600 },
    metric: { value: "1M+", label: "PLUS points traded on the platform" },
  },
  {
    slug: "aimly",
    name: "AImly",
    category: "X growth manager",
    summary: "AI-powered management and targeted growth for X.",
    url: "https://tryaimly.com",
    domain: "tryaimly.com",
    accent: "#a78bfa",
    image: { src: "/work/aimly.webp", width: 1200, height: 634 },
  },
  {
    slug: "adlift",
    name: "AdLift",
    category: "Facebook ads manager",
    summary: "Campaigns, creatives and results in one clean dashboard.",
    url: "https://adliftai.vercel.app",
    domain: "adliftai.vercel.app",
    accent: "#4c8dff",
  },
];

export const CAPABILITIES = [
  "Product and interface design",
  "Full-stack engineering",
  "Marketplaces",
  "AI tools and integrations",
  "SaaS platforms",
] as const;

export const SECTORS = [
  "Ed Tech",
  "HR Tech",
  "Back-office ERP",
  "Inventory management",
] as const;
