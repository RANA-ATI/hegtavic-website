import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Button, Container, Eyebrow, FinalCta, Section, SectionIntro, StackTags, TermList } from "@/components/ui";
import { ExpertiseGrid, FlowDiagram, PartnershipCards, PhilosophySection, ProcessSection, ProjectsGrid, WhySection } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { coreExpertise, expertise } from "@/lib/expertise";
import { pillars } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Hegtavic — AI & Software Engineering Company",
  absoluteTitle: true,
  description:
    "Hegtavic is an AI and software engineering company building machine learning, generative AI, software products, data platforms and dedicated engineering teams.",
  path: "/",
  keywords: ["AI engineering company", "software engineering company", "generative AI development", "machine learning development", "dedicated engineering teams", "Hegtavic"],
});

export default function Home() {
  const bands = expertise.filter((e) => e.home);
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/", name: site.title, description: site.description })} />

      {/* Hero */}
      <section data-ground="dark" className="relative overflow-hidden">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(120%_90%_at_15%_0%,black,transparent_70%)]" aria-hidden />
        <div className="pointer-events-none absolute -left-40 -top-56 h-[34rem] w-[34rem] rounded-full bg-brand-green opacity-[0.07] blur-[120px]" aria-hidden />
        <Container className="relative">
          <div className="grid items-center gap-16 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-28">
            <div>
              <Eyebrow>Technology &amp; AI Engineering Partner</Eyebrow>
              <h1 className="mt-6 text-display-xl text-[var(--ground-ink)]">
                Build Smarter.
                <br />
                Scale Faster.
              </h1>
              <p className="measure mt-7 text-lede text-[var(--ground-ink-muted)]">
                AI and software engineering solutions built around your business. We help organizations solve complex problems, modernize technology and build intelligent products that create measurable value.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/contact">LET&apos;S TALK</Button>
                <Button href="/expertise" variant="secondary">
                  Explore our expertise
                </Button>
              </div>
              <p className="mt-6 text-[0.875rem] text-[var(--ground-ink-faint)]">Tell us what you’re building, improving or trying to solve.</p>
            </div>
            <div className="relative">
              <div className="rounded-lg border border-[var(--ground-line)] bg-[var(--ground-raised)]/60 p-6 backdrop-blur-sm sm:p-8">
                <FlowDiagram
                  id="hero-diagram"
                  title="How an engagement runs: your goals, existing systems and domain knowledge feed an engineering team, which ships to production and is measured, with what is learned feeding back into the next iteration."
                  inputsLabel="Your side"
                  inputs={["goals", "systems", "domain"]}
                  core="engineering"
                  coreSub="build · verify"
                  output="production"
                  outputSub="measured"
                  bottomLabel="What you get"
                  result="working software"
                  resultSub="tested · documented · handed over"
                  badge="you own it"
                  loop="iteration"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Pillars */}
      <section data-ground="dark" aria-label="Core technical capabilities" className="border-y border-[var(--ground-line)] bg-[var(--ground-sunken)]">
        <Container>
          <div className="py-10">
            <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p) => (
                <li key={p.title} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-green" aria-hidden />
                  <span>
                    <span className="block text-subheading font-medium text-[var(--ground-ink)]">{p.title}</span>
                    <span className="mt-1 block text-[0.875rem] leading-relaxed text-[var(--ground-ink-muted)]">{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Introduction */}
      <Section ground="light" aria-labelledby="introduction-heading">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <SectionIntro eyebrow="Introduction" id="introduction-heading" title="Your Technology Partner for What’s Next" />
          <div>
            <p className="measure text-lede text-[var(--ground-ink)]">
              Hegtavic is an AI and software engineering company helping businesses build, modernize and scale digital products and intelligent systems.
            </p>
            <div className="mt-12">
              <TermList
                cols="sm:grid-cols-3"
                items={[
                  { title: "Build", text: "New products and platforms, engineered to hold up once they are in real use." },
                  { title: "Modernize", text: "Existing systems made scalable, reliable and maintainable without a rewrite." },
                  { title: "Scale", text: "Engineering capacity that grows with the work, as an extension of your team." },
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Capabilities */}
      <Section ground="sunken" aria-labelledby="capabilities-heading">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            eyebrow="Capabilities"
            id="capabilities-heading"
            title="Our Technology Expertise"
            lede="Deep technical capabilities to help you build, modernize and scale."
          />
          <Button href="/expertise" variant="secondary" size="md" className="self-start lg:self-auto">
            Explore Our Expertise
          </Button>
        </div>
        <div className="mt-14">
          <ExpertiseGrid items={coreExpertise} />
        </div>
      </Section>

      {/* Capability bands */}
      {bands.map((e) => (
        <Section key={e.slug} ground={e.home!.ground} tight aria-labelledby={`capability-${e.slug}`}>
          <div className={`grid gap-12 lg:grid-cols-2 lg:gap-20 ${e.home!.reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <div>
              <Eyebrow>{e.home!.eyebrow}</Eyebrow>
              <h2 id={`capability-${e.slug}`} className="mt-5 text-heading text-[var(--ground-ink)]">
                {e.home!.heading}
              </h2>
              <p className="measure mt-5 text-lede text-[var(--ground-ink-muted)]">{e.card}</p>
              <StackTags items={e.home!.stack} className="mt-8" />
              <Link
                className="mt-9 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-[var(--ground-accent-ink)] underline-offset-4 hover:underline"
                href={`/expertise/${e.slug}`}
              >
                {e.name}
                <ArrowRight />
              </Link>
            </div>
            <div>
              {e.home!.diagram === "genai" ? (
                <div className="rounded-lg border border-[var(--ground-line)] bg-[var(--ground-raised)] p-6 sm:p-8">
                  <FlowDiagram
                    id="genai-diagram"
                    title="A delivery pipeline: data sources feed a model and retrieval layer, which serve an application, with evaluation feeding back into the model."
                    inputsLabel="Sources"
                    inputs={["documents", "systems", "events"]}
                    core="pipeline"
                    coreSub="index · embed"
                    output="retrieval"
                    outputSub="grounded"
                    bottomLabel="Application"
                    result="interface"
                    resultSub="cited · reviewable · reversible"
                    badge="human review"
                    loop="evaluation"
                  />
                </div>
              ) : (
                <TermList items={e.items} compact />
              )}
            </div>
          </div>
        </Section>
      ))}

      {/* Selected work */}
      <Section ground="light" aria-labelledby="work-heading">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            eyebrow="Proof"
            id="work-heading"
            title="Selected Work"
            lede="A selection of technology solutions we have designed and developed for our clients."
          />
          <Button href="/work" variant="secondary" size="md" className="self-start lg:self-auto">
            View all work
          </Button>
        </div>
        <ProjectsGrid />
      </Section>

      <WhySection />
      <ProcessSection />

      {/* Partnership */}
      <Section ground="light" aria-labelledby="partnership-heading">
        <SectionIntro
          className="max-w-3xl"
          eyebrow="Partnership"
          id="partnership-heading"
          title="Partner With Hegtavic"
          lede="Whether you need specialized AI expertise, additional engineering capacity or a long-term technology partner, we offer flexible ways to work together."
        />
        <PartnershipCards />
        <div className="mt-12">
          <Button href="/partnership">LET’S DISCUSS A PARTNERSHIP</Button>
        </div>
      </Section>

      <PhilosophySection />
      <FinalCta />
    </>
  );
}
