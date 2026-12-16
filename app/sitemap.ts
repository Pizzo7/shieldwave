import type { MetadataRoute } from "next";
import { services } from "@/lib/content";

// Set NEXT_PUBLIC_SITE_URL in .env.local to the real domain when the site goes live.
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shieldwavetech.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", ...services.map((s) => `/services/${s.slug}`), "/work", "/contact", "/privacy", "/terms"];
  return pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
