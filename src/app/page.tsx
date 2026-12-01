import type { Metadata } from "next";
import { Check } from "lucide-react";
import {
  Button,
  Container,
  Eyebrow,
  Section,
  SectionIntro,
} from "@/components/ui";
import { HeroVisual } from "@/components/HeroVisual";
import {
  AwardsSection,
  CapabilityPillars,
  CaseStudyCards,
  ClientStrip,
  PartnershipCards,
  ProofSection,
  WhoWeAre,
} from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "@/app/contact/ContactForm";
import { pageMeta } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Hegtavic — AI & Software Engineering Company",
  absoluteTitle: true,
  description:
    "Hegtavic is an AI and software engineering company building machine learning, generative AI, software products, data platforms and dedicated engineering teams.",
  path: "/",
  keywords: [
    "AI engineering company",
    "software engineering company",
    "generative AI development",
    "machine learning development",
    "dedicated engineering teams",
    "Hegtavic",
  ],
});

const nextSteps = [
  "We reply within two working days.",
  "A 30-minute call to understand the problem, not to pitch.",
  "A written view of the approach, scope and rough shape of the work.",
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          path: "/",
          name: site.title,
          description: site.description,
        })}
      />

      {/* Hero */}
      <section data-ground="light" className="relative overflow-hidden">
        <div
          className="grid-bg pointer-events-none absolute inset-0"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-brand-500/15 blur-[120px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-brand-500/10 blur-[120px]"
          aria-hidden
        />
        <Container className="relative">
          <div className="grid items-center gap-8 pb-10 pt-10 sm:gap-12 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-16 lg:pt-20">
            <div>
              <Eyebrow dot>AI-native engineering partner</Eyebrow>
              <h1 className="mt-7 text-display-xl text-[var(--ground-ink)]">
                Build Smarter.
                <br />
                <span className="text-gradient">Scale Faster.</span>
              </h1>
              <p className="measure mt-7 text-lede text-[var(--ground-ink-muted)]">
                We design, build and run AI-powered software for businesses
                worldwide — from first idea to production.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
                <Button href="#start">START A PROJECT</Button>
                <Button href="/work" variant="secondary">
                  See our work
                </Button>
              </div>
            </div>
            <HeroVisual />
          </div>
          <div className="border-t border-[var(--ground-line)] py-8">
            <ClientStrip />
          </div>
        </Container>
      </section>

      {/* 02 — Five strategic capability pillars */}
      <CapabilityPillars ground="sunken" />

      {/* 03 — Selected work + client proof */}
      <CaseStudyCards ground="light" />
      <ProofSection ground="sunken" />

      {/* 04 — Engagement models */}
      <Section ground="light" aria-labelledby="ways-heading">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            className="max-w-3xl"
            eyebrow="Engagement models"
            id="ways-heading"
            title={
              <>
                Flexible Partnerships.{" "}
                <span className="text-gradient">Built Around You.</span>
              </>
            }
            lede="Choose how we work together — and change it as your needs evolve."
          />
          <Button
            href="/partners"
            variant="secondary"
            size="md"
            className="self-start lg:self-auto"
          >
            Engagement &amp; contract models
          </Button>
        </div>
        <PartnershipCards />
      </Section>

      <AwardsSection ground="dark" />

      {/* 05–06 — Who we are, acronym and corporate philosophy */}
      <WhoWeAre ground="sunken" />

      {/* 07 — Call to action */}
      <Section
        ground="light"
        id="start"
        aria-labelledby="start-heading"
        className="scroll-mt-20"
      >
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionIntro
              eyebrow="Start a conversation"
              id="start-heading"
              title={
                <>
                  Let’s Build{" "}
                  <span className="text-gradient">What’s Next.</span>
                </>
              }
              lede="Turn your business challenges into intelligent technology solutions. A few details is all it takes."
            />
            <ul className="mt-8 space-y-3">
              {nextSteps.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-[var(--accent-ink)]">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[0.9375rem] text-[var(--ground-ink-muted)]">
              Prefer email?{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-[var(--accent-ink)] underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
            </p>
          </div>
          <div className="card p-5 sm:p-8">
            <ContactForm compact />
          </div>
        </div>
      </Section>
    </>
  );
}
