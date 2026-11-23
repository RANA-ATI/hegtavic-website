import type { Metadata } from "next";
import { site } from "./site";

const defaultImage = { url: "/og-default.png", width: 1200, height: 630, alt: "Hegtavic — Embrace Technology" };

/**
 * Per-page metadata: unique title + description, canonical URL and matching
 * Open Graph / Twitter cards. Pages with their own opengraph-image file
 * override the default image automatically.
 */
export function pageMeta({
  title,
  description,
  path,
  keywords,
  type = "website",
  absoluteTitle,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  /** Use the title verbatim (no " | Hegtavic" suffix) */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { type, url: path, title: fullTitle, description, siteName: site.name, locale: "en_US", images: [defaultImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [defaultImage] },
  };
}
