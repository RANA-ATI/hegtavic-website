import type { Metadata } from "next";
import { FinalCta, PageHero, Section, SectionIntro, TermList } from "@/components/ui";
import { PhilosophySection, WhySection } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { industries, principles, whoWeHelp } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, orgId, webPageSchema } from "@/lib/schema";

const description =
  "Hegtavic combines AI, software engineering and data expertise to build reliable, scalable systems for startups, growing businesses and established organizations.";

export const metadata: Metadata = pageMeta({ title: "About Us: Technology Built Around Your Business", description, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "About", path: "/about" }]),
          { ...webPageSchema({ path: "/about", name: "About Hegtavic", description, type: "AboutPage" }), mainEntity: { "@id": orgId } },
        ]}
      />
      <PageHero
        eyebrow="About"
        title="Technology Built Around Your Business"
        lede="We believe technology should solve real problems, create measurable value and evolve with your business. Hegtavic combines AI, software engineering and data expertise to build reliable, scalable solutions tailored to each client’s needs."
      />

      <Section ground="light" aria-labelledby="journey-heading">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionIntro eyebrow="Our story" id="journey-heading" title="Our Journey" />
          <div>
            <p className="text-display text-balance text-[var(--ground-ink)]">Technology That Touches Lives</p>
            <p className="measure text-lede mt-8 text-[var(--ground-ink)]">
              From software development to AI and advanced engineering, Hegtavic continues to evolve with technology while remaining focused on one principle: creating meaningful value for the people and businesses we serve.
            </p>
            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              {[
                ["Our Vision", "To become a trusted global technology partner helping businesses build intelligent products, modern software and AI-powered systems that create lasting value."],
                ["Our Mission", "To help businesses solve meaningful problems through intelligent technology, combining AI, software engineering and data expertise to create lasting value."],
              ].map(([t, d]) => (
                <div key={t} className="border-t border-[var(--ground-line)] pt-5">
                  <h3 className="text-subheading text-[var(--ground-ink)]">{t}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section ground="sunken" aria-labelledby="values-heading">
        <SectionIntro className="max-w-3xl" eyebrow="Principles" id="values-heading" title="The Principles Behind Our Work" />
        <ul className="mt-12 flex flex-wrap gap-3">
          {principles.map((p) => (
            <li key={p} className="rounded-md border border-[var(--ground-line)] bg-[var(--ground-raised)] px-4 py-2.5 text-[0.9375rem] text-[var(--ground-ink)]">
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section ground="light" aria-labelledby="industries-heading">
        <SectionIntro
          className="max-w-3xl"
          eyebrow="Industries"
          id="industries-heading"
          title="Technology Across Industries"
          lede="Our solutions adapt to different business environments, challenges and operational requirements."
        />
        <div className="mt-14">
          <TermList items={industries} cols="sm:grid-cols-2 lg:grid-cols-4" />
        </div>
      </Section>

      <WhySection />

      <Section ground="sunken" aria-labelledby="who-we-help-heading">
        <p className="eyebrow text-[var(--ground-ink-muted)]">Who we help</p>
        <h2 id="who-we-help-heading" className="mt-6 text-heading text-[var(--ground-ink)]">
          Businesses at different stages
        </h2>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-[var(--ground-line)] bg-[var(--ground-line)] lg:grid-cols-3">
          {whoWeHelp.map((w) => (
            <li key={w.title} className="bg-[var(--ground-raised)] p-8">
              <h3 className="text-subheading text-[var(--ground-ink)]">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-[var(--ground-ink-muted)]">{w.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <PhilosophySection ground="light" eyebrow="Our Philosophy" />
      <FinalCta />
    </>
  );
}
