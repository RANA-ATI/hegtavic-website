import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta, PageHero, Section } from "@/components/ui";
import { ProjectsGrid, TestimonialsSection } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { caseStudies } from "@/lib/work";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const description =
  "Hegtavic case studies: AI automation, LLM document pipelines, resilient price monitoring, real-time healthcare interfaces and APIs, plus verified Clutch reviews.";

export const metadata: Metadata = pageMeta({ title: "Selected Work & Case Studies", description, path: "/work" });

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Work", path: "/work" }]),
          {
            ...webPageSchema({ path: "/work", name: "Selected Work", description, type: "CollectionPage" }),
            mainEntity: {
              "@type": "ItemList",
              itemListElement: caseStudies.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: absoluteUrl(`/work/${c.slug}`) })),
            },
          },
        ]}
      />
      <PageHero eyebrow="Proof" title="Selected Work" lede="A selection of technology solutions we have designed and developed for our clients." />

      <Section ground="light" aria-labelledby="case-studies-heading">
        <h2 id="case-studies-heading" className="text-heading text-[var(--ground-ink)]">
          Case studies
        </h2>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-[var(--ground-line)] bg-[var(--ground-line)] lg:grid-cols-2">
          {caseStudies.map((c) => (
            <li key={c.slug} className="bg-[var(--ground-raised)]">
              <Link className="flex h-full flex-col p-8 transition-colors duration-[var(--duration-base)] hover:bg-[var(--ground-sunken)]" href={`/work/${c.slug}`}>
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--ground-accent-ink)]">{c.industry}</span>
                <h3 className="mt-4 text-subheading text-[var(--ground-ink)]">{c.title}</h3>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{c.summary}</p>
                <span className="mt-6 font-mono text-[0.8125rem] text-[var(--ground-accent-ink)]">Read the case study →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section ground="sunken" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="text-heading text-[var(--ground-ink)]">
          Other projects
        </h2>
        <ProjectsGrid className="mt-10" />
      </Section>

      <TestimonialsSection />
      <FinalCta title="Have a Technology Challenge?" text="Let’s discuss your requirements and identify the right technical approach." />
    </>
  );
}
