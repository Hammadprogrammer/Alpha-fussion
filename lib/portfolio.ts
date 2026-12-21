import { CodeXml, PenTool, Search, type LucideIcon } from "lucide-react";

export type PortfolioCategory = "development" | "seo" | "design";

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: PortfolioCategory;
  summary: string;
  image: string;
  /** Short result/impact line shown on the card. */
  result?: string;
  tags: string[];
  year: string;
  link?: string;
  /** Visual tone for the card header. */
  tone?: string;
};

export const portfolioCategories: { key: PortfolioCategory; label: string; icon: LucideIcon; blurb: string; owner: string }[] = [
  { key: "development", label: "Development", icon: CodeXml, blurb: "Websites, apps and backends we engineered.", owner: "Engineering team" },
  { key: "seo", label: "SEO", icon: Search, blurb: "Search visibility, technical fixes and strategy work.", owner: "SEO team" },
  { key: "design", label: "Graphic Design", icon: PenTool, blurb: "Brand identities and social creative.", owner: "Design team" },
];

/**
 * Add new projects here. Images live in /public (e.g. /portfolio/my-project.png).
 * - Development projects: filled in by the engineering team.
 * - SEO projects: to be added by the SEO team.
 * - Graphic design projects: to be added by the design team.
 */
export const projects: Project[] = [
  {
    slug: "alpha-Fusion-website",
    title: "Alpha Fusion Corporate Website",
    client: "Alpha Fusion",
    category: "development",
    summary:
      "A fully responsive, SEO-ready company website built with Next.js 16, React 19 and Tailwind CSS v4. Features a service catalogue, blog with filtering, and animated UI powered by Motion.",
    image: "/alphafusion/Gemini_Generated_Image_84749052f51db895.jpeg",
    result: "100 / 100 Lighthouse performance",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    year: "2026",
    tone: "bg-brand-100",
  },
  {
    slug: "ecommerce-storefront",
    title: "Headless eCommerce Storefront",
    client: "Retail client",
    category: "development",
    summary:
      "A headless WooCommerce storefront with a Next.js front end, server-side cart, Stripe checkout and an admin dashboard for inventory and orders.",
    image: "/alphafusion/Gemini_Generated_Image_840d01de0a8c615e.jpeg",
    result: "2.1× faster checkout flow",
    tags: ["Next.js", "WooCommerce", "Stripe", "PostgreSQL"],
    year: "2026",
    tone: "bg-[#dcefff]",
  },
  {
    slug: "field-service-mobile-app",
    title: "Field Service Mobile App",
    client: "Logistics client",
    category: "development",
    summary:
      "Cross-platform iOS and Android app for field technicians with offline job sheets, photo capture, GPS check-ins and push notifications, synced to a .NET backend.",
    image: "/alphafusion/Gemini_Generated_Image_a041f7aff3e804e8.jpeg",
    result: "Offline-first · 4.8★ store rating",
    tags: ["React Native", "Firebase", ".NET", "SQL Server"],
    year: "2025",
    tone: "bg-[#e7e3ff]",
  },
  {
    slug: "saas-analytics-backend",
    title: "SaaS Analytics Backend & API",
    client: "SaaS startup",
    category: "development",
    summary:
      "Multi-tenant REST and GraphQL API with role-based access, event ingestion pipeline, scheduled reports and a monitoring stack, deployed with Docker on AWS.",
    image: "/alphafusion/Gemini_Generated_Image_aa14a190759af21e.jpeg",
    result: "50M+ events / month",
    tags: ["Node.js", "GraphQL", "MongoDB", "Docker", "AWS"],
    year: "2025",
    tone: "bg-[#e6e9f2]",
  },
  {
    slug: "ai-support-assistant",
    title: "AI Customer Support Assistant",
    client: "Services company",
    category: "development",
    summary:
      "A retrieval-augmented chatbot trained on the client's knowledge base using OpenAI and LangChain, embedded in their website and WhatsApp with human hand-off.",
    image: "/alphafusion/Gemini_Generated_Image_9c4061592e34cac9.jpeg",
    result: "68% of tickets auto-resolved",
    tags: ["OpenAI", "LangChain", "Python", "Next.js"],
    year: "2026",
    tone: "bg-[#ffe9dc]",
  },
  {
    slug: "cloud-migration-cicd",
    title: "Cloud Migration & CI/CD Pipeline",
    client: "Enterprise client",
    category: "development",
    summary:
      "Migrated a legacy PHP monolith to containerised services on AWS with GitHub Actions pipelines, Cloudflare edge caching, automated backups and zero-downtime deploys.",
    image: "/alphafusion/Gemini_Generated_Image_2a7fa970a666621a.jpeg",
    result: "99.98% uptime · 40% lower cost",
    tags: ["AWS", "Docker", "GitHub Actions", "Cloudflare"],
    year: "2025",
    tone: "bg-[#d9f3ea]",
  },
];
