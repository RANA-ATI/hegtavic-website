/**
 * Central business information. Edit values here and every page,
 * structured-data block, sitemap and social image picks them up.
 */
export const site = {
  name: "Hegtavic",
  legalName: "Hegtavic Tech Co (Pvt) Ltd",
  tagline: "Embrace Technology",
  slogan: "Touching Hearts by Embracing Technology",
  /** HEGTAVIC as an acronym */
  acronym: ["Helping", "Enterprises", "Grow", "Through", "Advanced", "Value-Driven", "Intelligent", "Computing"],
  title: "Hegtavic — Technology & AI Engineering Partner",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.hegtavic.com").replace(/\/$/, ""),
  description:
    "Hegtavic is an AI and software engineering company helping businesses build, modernize and scale digital products and intelligent systems.",
  shortDescription: "AI and software engineering solutions built around your business. Build Smarter. Scale Faster.",
  email: "info@hegtavic.com",
  phones: [
    { label: "Pakistan", display: "+92 331 7666261", tel: "+923317666261" },
    { label: "Australia", display: "+61 435 231977", tel: "+61435231977" },
  ],
  offices: [
    { city: "Lahore", region: "Punjab", country: "Pakistan", countryCode: "PK" },
    { city: "Brisbane", region: "Queensland", country: "Australia", countryCode: "AU" },
    { city: "Surrey", region: "England", country: "United Kingdom", countryCode: "GB" },
  ],
  /** Your own public profiles (e.g. LinkedIn). Strengthens the Organization entity in search. */
  sameAs: [] as string[],
} as const;

export const nav = [
  { href: "/work", label: "Case Studies" },
  { href: "/partners", label: "Partners" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
] as const;

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;
