import type { Metadata } from "next";
import {
  FinalCta,
  PageHero,
  Section,
  SectionIntro,
  TermList,
} from "@/components/ui";
import { PartnershipCards, ProcessSection } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { commercialModels, engagement } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const description =
  "Work with Hegtavic through dedicated engineering teams, project-based development or a long-term technology partnership. Small senior teams; you own the code.";

export const metadata: Metadata = pageMeta({
  title: "Partners: Dedicated Teams & Engagement Models",
  description,
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Partners", path: "/partners" }]),
          webPageSchema({
            path: "/partners",
            name: "Partner With Hegtavic",
            description,
          }),
        ]}
      />
      <PageHero
        eyebrow="Partners"
        title="Partner With Hegtavic"
        lede="Whether you need specialized AI expertise, additional engineering capacity or a long-term technology partner, we offer flexible ways to work together."
      />

      <Section ground="light" aria-labelledby="models-heading">
        <h2
          id="models-heading"
          className="text-display text-[var(--ground-ink)]"
        >
          Ways to work together
        </h2>
        <PartnershipCards linkStyle="inline" />
      </Section>

      <Section ground="dark" aria-labelledby="commercial-heading">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionIntro
            eyebrow="Commercial models"
            id="commercial-heading"
            title="How contracts are structured"
            lede="What we deliver — our five capability pillars — is separate from how you engage us. Any capability can be delivered under the model that suits your budget and stage."
          />
          <TermList items={commercialModels} compact />
        </div>
      </Section>

      <Section ground="sunken" aria-labelledby="engagement-heading">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionIntro
            eyebrow="How we engage"
            id="engagement-heading"
            title="What working with us is like"
          />
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {engagement.map((it) => (
              <div
                key={it.title}
                className="border-t border-[var(--ground-line)] pt-5"
              >
                <dt className="text-subheading text-[var(--ground-ink)]">
                  {it.title}
                </dt>
                <dd className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
                  {it.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <ProcessSection ground="light" />
      <FinalCta
        title="Let’s Discuss a Partnership"
        text="Tell us what you need and we’ll explore the right way to work together."
      />
    </>
  );
}
