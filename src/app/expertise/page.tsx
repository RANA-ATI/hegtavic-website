import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta, PageHero, Section } from "@/components/ui";
import { ExpertiseGrid, ProcessSection } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { alsoExpertise, coreExpertise, expertise } from "@/lib/expertise";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const description =
  "Hegtavic’s technology expertise: AI and machine learning, generative AI and automation, software engineering, data, cloud modernization and dedicated teams.";

export const metadata: Metadata = pageMeta({
  title: "Our Technology Expertise: AI, Software, Data & Cloud",
  description,
  path: "/expertise",
});

export default function ExpertisePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Expertise", path: "/expertise" }]),
          {
            ...webPageSchema({ path: "/expertise", name: "Our Technology Expertise", description, type: "CollectionPage" }),
            mainEntity: {
              "@type": "ItemList",
              itemListElement: expertise.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.name, url: absoluteUrl(`/expertise/${e.slug}`) })),
            },
          },
        ]}
      />
      <PageHero eyebrow="Expertise" title="Our Technology Expertise" lede="Deep technical capabilities to help you build, modernize and scale." />

      <Section ground="light" aria-labelledby="capabilities-list-heading">
        <h2 id="capabilities-list-heading" className="sr-only">
          Capabilities
        </h2>
        <ExpertiseGrid items={coreExpertise} />
        <div className="mt-12 border-t border-[var(--ground-line)] pt-8">
          <p className="eyebrow text-[var(--ground-ink-faint)]">Also delivered</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {alsoExpertise.map((e) => (
              <li key={e.slug}>
                <Link
                  className="text-[0.9375rem] text-[var(--ground-ink-muted)] underline-offset-4 hover:text-[var(--ground-ink)] hover:underline"
                  href={`/expertise/${e.slug}`}
                >
                  {e.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ProcessSection ground="dark" />
      <FinalCta title="Have a Technology Challenge?" text="Let’s discuss your requirements and identify the right technical approach." />
    </>
  );
}
