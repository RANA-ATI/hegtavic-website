import type { Metadata } from "next";
import { FinalCta, PageHero, Section, SectionIntro } from "@/components/ui";
import { PartnershipCards, ProcessSection } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { engagement } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const description =
  "Work with Hegtavic through dedicated engineering teams, project-based development or a long-term technology partnership. Small senior teams; you own the code.";

export const metadata: Metadata = pageMeta({ title: "Partnership: Dedicated Teams & Engagement Models", description, path: "/partnership" });

export default function PartnershipPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Partnership", path: "/partnership" }]), webPageSchema({ path: "/partnership", name: "Partner With Hegtavic", description })]} />
      <PageHero
        eyebrow="Partnership"
        title="Partner With Hegtavic"
        lede="Whether you need specialized AI expertise, additional engineering capacity or a long-term technology partner, we offer flexible ways to work together."
      />

      <Section ground="light" aria-labelledby="models-heading">
        <h2 id="models-heading" className="text-display text-[var(--ground-ink)]">
          Ways to work together
        </h2>
        <PartnershipCards linkStyle="inline" />
      </Section>

      <Section ground="sunken" aria-labelledby="engagement-heading">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionIntro eyebrow="How we engage" id="engagement-heading" title="What working with us is like" />
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {engagement.map((it) => (
              <div key={it.title} className="border-t border-[var(--ground-line)] pt-5">
                <dt className="text-subheading text-[var(--ground-ink)]">{it.title}</dt>
                <dd className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
                  {it.text}
                  {"link" in it && (
                    <>
                      {" "}
                      <a href={it.link.href} target="_blank" rel="noopener" className="whitespace-nowrap text-[var(--ground-accent-ink)] underline underline-offset-4">
                        {it.link.label}
                      </a>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <ProcessSection ground="light" />
      <FinalCta title="Let’s Discuss a Partnership" text="Tell us what you need and we’ll explore the right way to work together." />
    </>
  );
}
