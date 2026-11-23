import type { MetadataRoute } from "next";
import { expertise } from "@/lib/expertise";
import { caseStudies } from "@/lib/work";
import { absoluteUrl } from "@/lib/site";

/** Bump when content changes meaningfully, so crawlers get an honest lastModified. */
const UPDATED = new Date("2026-11-22");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]) => ({
    url: absoluteUrl(path),
    lastModified: UPDATED,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "monthly"),
    page("/expertise", 0.9, "monthly"),
    ...expertise.map((e) => page(`/expertise/${e.slug}`, e.tier === "core" ? 0.9 : 0.7, "monthly")),
    page("/work", 0.8, "monthly"),
    ...caseStudies.map((c) => page(`/work/${c.slug}`, 0.7, "yearly")),
    page("/partnership", 0.7, "yearly"),
    page("/about", 0.6, "yearly"),
    page("/careers", 0.5, "weekly"),
    page("/contact", 0.6, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
