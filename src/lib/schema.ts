import { absoluteUrl, site } from "./site";
import type { Expertise } from "./expertise";
import type { CaseStudy } from "./work";

export const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      legalName: site.legalName,
      alternateName: ["Hegtavic Tech Co", "Hegtavic Technologies"],
      slogan: site.tagline,
      url: site.url,
      logo: { "@type": "ImageObject", url: absoluteUrl("/icon.png"), width: 512, height: 512 },
      image: absoluteUrl("/og-default.png"),
      description: site.description,
      email: site.email,
      telephone: site.phones[0].tel,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.offices[0].city,
        addressRegion: site.offices[0].region,
        addressCountry: site.offices[0].countryCode,
      },
      areaServed: ["US", "CA", "GB", "AU", "AE", "EU", "PK"],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.email,
          telephone: site.phones[0].tel,
          availableLanguage: ["English", "Urdu"],
        },
      ],
      knowsAbout: [
        "Artificial intelligence", "Machine learning", "Generative AI", "Large language models",
        "Retrieval-augmented generation", "Computer vision", "Speech recognition", "Workflow automation",
        "Software engineering", "SaaS development", "Data engineering", "Cloud modernization",
        "Web development", "E-commerce development", "Mobile app development", "Search engine optimization",
      ],
      award: [
        "Clutch Top Computer Vision Company, Pakistan, 2024",
        "Clutch Top Voice and Speech Recognition Company, Pakistan, 2024",
      ],
      sameAs: site.sameAs,
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": orgId },
      inLanguage: "en",
    },
  ],
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});

export const webPageSchema = ({ path, name, description, type = "WebPage" }: { path: string; name: string; description: string; type?: string }) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": `${absoluteUrl(path)}#webpage`,
  url: absoluteUrl(path),
  name,
  description,
  isPartOf: { "@id": websiteId },
  about: { "@id": orgId },
  inLanguage: "en",
});

export const faqSchema = (faqs: readonly { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceSchema = (e: Expertise) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteUrl(`/expertise/${e.slug}`)}#service`,
  name: e.name,
  serviceType: e.seoTitle,
  description: e.seoDescription,
  url: absoluteUrl(`/expertise/${e.slug}`),
  provider: { "@id": orgId },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: e.name,
    itemListElement: e.items.map((it) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: it.title, description: it.text },
    })),
  },
});

export const caseStudySchema = (c: CaseStudy) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${absoluteUrl(`/work/${c.slug}`)}#article`,
  headline: c.title,
  description: c.summary,
  url: absoluteUrl(`/work/${c.slug}`),
  image: absoluteUrl(`/work/${c.slug}/opengraph-image`),
  articleSection: "Case study",
  about: c.industry,
  keywords: c.stack.join(", "),
  author: { "@id": orgId },
  publisher: { "@id": orgId },
  mainEntityOfPage: absoluteUrl(`/work/${c.slug}`),
  inLanguage: "en",
});
