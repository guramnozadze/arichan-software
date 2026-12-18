import type { StaticImageData } from "next/image";
import aimly from "@/assets/work/aimly.webp";
import aimlySmall from "@/assets/work/aimly-sm.webp";
import plusconverter from "@/assets/work/plusconverter.webp";
import plusconverterSmall from "@/assets/work/plusconverter-sm.webp";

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
  /** Live product screenshots: 16:10 for the desktop preview, 4:3 crop for phones. */
  image: StaticImageData;
  imageSmall: StaticImageData;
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
    image: plusconverter,
    imageSmall: plusconverterSmall,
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
    image: aimly,
    imageSmall: aimlySmall,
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
