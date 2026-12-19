import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const rawSiteUrl = (
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.everafteralchemist.com"
).replace(/\/$/, "");
const BASE_URL = `${rawSiteUrl}${basePath}`;

const CANONICAL_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/rentals", changeFrequency: "weekly", priority: 0.95 },
  { path: "/pricing", changeFrequency: "weekly", priority: 0.95 },
  { path: "/reserve", changeFrequency: "weekly", priority: 0.95 },
  { path: "/experience-studio", changeFrequency: "weekly", priority: 0.9 },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.85 },
  { path: "/venues", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.8 },
  { path: "/portal", changeFrequency: "monthly", priority: 0.7 },
  { path: "/rental-policy", changeFrequency: "yearly", priority: 0.5 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-19");

  return CANONICAL_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
