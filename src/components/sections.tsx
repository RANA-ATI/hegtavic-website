import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Eyebrow, Section, SectionIntro, type Ground } from "./ui";
import { JsonLd } from "./JsonLd";
import { processSteps, whyHegtavic, partnershipModels } from "@/lib/content";
import type { Expertise } from "@/lib/expertise";
import { projects, testimonials } from "@/lib/work";
import { faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export function ProcessSection({ ground = "sunken" }: { ground?: Ground }) {
  return (
    <Section ground={ground} aria-labelledby="process-heading">
      <SectionIntro
        className="max-w-3xl"
        eyebrow="Process"
        id="process-heading"
        title="From Business Problem to Working Solution"
        lede="A structured approach that takes an idea from discovery to production and beyond."
      />
      <ol className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((s) => (
          <li key={s.n} className="relative border-t border-[var(--ground-line)] pt-6">
            <span className="absolute -top-px left-0 h-px w-10 bg-[var(--color-brand-green)]" aria-hidden />
            <span className="font-mono text-[0.75rem] tracking-[0.14em] text-[var(--ground-ink-faint)]">{s.n}</span>
            <h3 className="mt-4 text-subheading text-[var(--ground-ink)]">{s.title}</h3>
            <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function WhySection() {
  return (
    <Section ground="dark" aria-labelledby="why-heading">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <SectionIntro
          eyebrow="Why Hegtavic"
          id="why-heading"
          title="Why Businesses Choose Hegtavic"
          lede="Technical expertise, business understanding, transparent collaboration, flexible engagement and long-term partnership."
        />
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {whyHegtavic.map((w) => (
            <div key={w.title}>
              <dt className="flex items-start gap-3 text-subheading text-[var(--ground-ink)]">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-green" aria-hidden />
                {w.title}
              </dt>
              <dd className="mt-2.5 pl-[1.125rem] text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{w.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

export function PhilosophySection({ ground = "dark", eyebrow = "Philosophy" }: { ground?: Ground; eyebrow?: string }) {
  return (
    <Section ground={ground} narrow aria-labelledby="philosophy-heading">
      <div className="text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id="philosophy-heading" className="mt-6 text-display text-[var(--ground-ink)]">
          Technology With Purpose
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-lede text-[var(--ground-ink-muted)]">
          We believe technology is most powerful when it creates meaningful progress — helping businesses grow, enabling people to achieve more and creating lasting value for the communities we serve.
        </p>
      </div>
    </Section>
  );
}

export function ExpertiseGrid({ items }: { items: Expertise[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-lg border border-[var(--ground-line)] bg-[var(--ground-line)] sm:grid-cols-2 lg:grid-cols-3">
      {items.map((e, i) => (
        <li key={e.slug} className="bg-[var(--ground-raised)]">
          <Link
            className="group flex h-full flex-col p-8 transition-colors duration-[var(--duration-base)] ease-[var(--ease-out-quart)] hover:bg-[var(--ground-sunken)]"
            href={`/expertise/${e.slug}`}
          >
            <span className="font-mono text-[0.75rem] tracking-[0.14em] text-[var(--ground-ink-faint)]">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-6 text-subheading text-[var(--ground-ink)]">{e.name}</h3>
            <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{e.card}</p>
            <span className="mt-7 inline-flex items-center gap-2 text-[0.875rem] font-medium text-[var(--ground-accent-ink)]">
              Learn more
              <span className="sr-only"> about {e.name}</span>
              <ArrowRight className="transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-quart)] group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PartnershipCards({ linkStyle = "card" }: { linkStyle?: "card" | "inline" }) {
  return (
    <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-[var(--ground-line)] bg-[var(--ground-line)] lg:grid-cols-3">
      {partnershipModels.map((m) =>
        linkStyle === "card" ? (
          <li key={m.title} className="bg-[var(--ground-raised)]">
            <Link className="flex h-full flex-col p-8 transition-colors duration-[var(--duration-base)] hover:bg-[var(--ground-sunken)]" href={m.href}>
              <h3 className="text-subheading text-[var(--ground-ink)]">{m.title}</h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{m.text}</p>
              <p className="mt-6 border-t border-[var(--ground-line)] pt-4 text-[0.875rem] text-[var(--ground-ink-faint)]">
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em]">Fits</span>
                <span className="mt-1.5 block">{m.fits}</span>
              </p>
            </Link>
          </li>
        ) : (
          <li key={m.title} className="flex flex-col bg-[var(--ground-raised)] p-8">
            <h3 className="text-subheading text-[var(--ground-ink)]">{m.title}</h3>
            <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{m.text}</p>
            <p className="mt-6 border-t border-[var(--ground-line)] pt-4 text-[0.875rem] text-[var(--ground-ink-muted)]">
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--ground-ink-faint)]">Fits</span>
              <span className="mt-1.5 block">{m.fits}</span>
            </p>
            <Link className="mt-6 inline-flex items-center gap-2 text-[0.875rem] font-medium text-[var(--ground-accent-ink)] underline-offset-4 hover:underline" href={m.href}>
              Learn more<span className="sr-only"> about {m.title}</span>
              <ArrowRight />
            </Link>
          </li>
        ),
      )}
    </ul>
  );
}

export function ProjectsGrid({ className = "mt-14" }: { className?: string }) {
  return (
    <ul className={`${className} grid gap-6 sm:grid-cols-2`}>
      {projects.map((p) => (
        <li key={p.name} className="flex flex-col rounded-lg border border-[var(--ground-line)] bg-[var(--ground-raised)] p-8">
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--ground-accent-ink)]">
            {p.industry}
            {"country" in p && <span className="text-[var(--ground-ink-faint)]"> · {p.country}</span>}
          </span>
          <h3 className="mt-4 text-subheading text-[var(--ground-ink)]">{p.name}</h3>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{p.text}</p>
        </li>
      ))}
    </ul>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
    </svg>
  );
}

export function TestimonialsSection() {
  return (
    <Section ground="dark" aria-labelledby="testimonials-heading">
      <Eyebrow>Client feedback</Eyebrow>
      <h2 id="testimonials-heading" className="mt-6 text-heading text-[var(--ground-ink)]">
        What clients have said
      </h2>
      <p className="measure mt-5 leading-relaxed text-[var(--ground-ink-muted)]">
        Collected and verified independently by Clutch, published under each client’s own name.{" "}
        <a href={site.clutch.url} target="_blank" rel="noopener" className="text-[var(--ground-accent-ink)] underline underline-offset-4">
          Read them on Clutch
        </a>
        .
      </p>
      <div className="mt-10">
        <div className="flex flex-col gap-8 rounded-lg border border-[var(--ground-line)] bg-[var(--ground-raised)] p-8 sm:flex-row sm:items-center sm:justify-between">
          <a href={site.clutch.url} target="_blank" rel="noopener" className="group flex items-center gap-5">
            <span>
              <span className="flex gap-0.5 text-[var(--ground-accent-ink)]" role="img" aria-label="Rated 5 out of 5">
                <Star />
                <Star />
                <Star />
                <Star />
                <Star />
              </span>
              <span className="mt-2 block text-[1.0625rem] text-[var(--ground-ink)]">
                <span className="font-medium">{site.clutch.rating.toFixed(1)}</span> from {site.clutch.reviews} verified reviews
              </span>
              <span className="mt-1 block text-[0.875rem] text-[var(--ground-ink-muted)] group-hover:text-[var(--ground-accent-ink)]">
                Reviewed on Clutch — read them all
              </span>
            </span>
          </a>
          <ul className="flex flex-wrap items-center gap-5">
            <li>
              <Image src="/clutch/computer-vision-2024.png" alt="Clutch award badge: Top Computer Vision Company, Pakistan, 2024" width={278} height={300} className="h-28 w-auto" />
            </li>
            <li>
              <Image src="/clutch/speech-recognition-2024.png" alt="Clutch award badge: Top Voice and Speech Recognition Company, Pakistan, 2024" width={278} height={300} className="h-28 w-auto" />
            </li>
          </ul>
        </div>
      </div>
      <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-[var(--ground-line)] bg-[var(--ground-line)] lg:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.company} className="bg-[var(--ground-raised)] p-8 lg:last:odd:col-span-2">
            <figure className="flex h-full flex-col">
              <blockquote className="text-[1.0625rem] leading-relaxed text-[var(--ground-ink)]">“{t.quote}”</blockquote>
              <p className="mt-5 border-l-2 border-[var(--ground-accent-ink)] pl-4 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{t.result}</p>
              <figcaption className="mt-auto border-t border-[var(--ground-line)] pt-5">
                <cite className="block not-italic text-[0.9375rem] font-medium text-[var(--ground-ink)]">
                  {t.role}, {t.company}
                </cite>
                <span className="mt-1.5 block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--ground-ink-faint)]">{t.meta.join(" · ")}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** The engagement / pipeline diagram used in the hero and Generative AI band */
export function FlowDiagram({
  id,
  title,
  inputsLabel,
  inputs,
  core,
  coreSub,
  output,
  outputSub,
  bottomLabel,
  result,
  resultSub,
  badge,
  loop,
}: {
  id: string;
  title: string;
  inputsLabel: string;
  inputs: [string, string, string];
  core: string;
  coreSub: string;
  output: string;
  outputSub: string;
  bottomLabel: string;
  result: string;
  resultSub: string;
  badge: string;
  loop: string;
}) {
  const box = "fill-[var(--ground-raised)] stroke-[var(--ground-line-strong)]";
  const label = "fill-[var(--ground-ink-muted)] font-mono text-[9px] tracking-[0.12em] uppercase";
  const t10 = "fill-[var(--ground-ink)] font-mono text-[10px]";
  const t9 = "fill-[var(--ground-ink-muted)] font-mono text-[9px]";
  return (
    <svg viewBox="0 4 420 248" fill="none" role="img" aria-labelledby={`${id}-title`} className="h-auto w-full">
      <title id={`${id}-title`}>{title}</title>
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1l6 3-6 3z" className="fill-[var(--ground-line-strong)]" />
        </marker>
        <marker id={`${id}-arrow-accent`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1l6 3-6 3z" className="fill-brand-green" />
        </marker>
      </defs>
      <g>
        <text x="18" y="28" className={label}>{inputsLabel}</text>
        {[44, 84, 124].map((y) => (
          <rect key={y} x="18" y={y} width="88" height="30" rx="5" className={box} strokeWidth="1" />
        ))}
        {inputs.map((t, i) => (
          <text key={t} x="62" y={63 + i * 40} textAnchor="middle" className={t10}>{t}</text>
        ))}
      </g>
      <g className="stroke-[var(--ground-line-strong)]" strokeWidth="1" markerEnd={`url(#${id}-arrow)`}>
        <path d="M106 59 C 140 59, 140 96, 168 96" />
        <path d="M106 99 H 168" />
        <path d="M106 139 C 140 139, 140 102, 168 102" />
      </g>
      <rect x="168" y="76" width="96" height="46" rx="6" className="fill-[var(--ground-sunken)] stroke-brand-green" strokeWidth="1.5" />
      <text x="216" y="95" textAnchor="middle" className={t10}>{core}</text>
      <text x="216" y="110" textAnchor="middle" className={t9}>{coreSub}</text>
      <g className="stroke-brand-green" strokeWidth="1.5" markerEnd={`url(#${id}-arrow-accent)`}>
        <path d="M264 99 H 306" />
      </g>
      <rect x="306" y="76" width="96" height="46" rx="6" className={box} strokeWidth="1" />
      <text x="354" y="95" textAnchor="middle" className={t10}>{output}</text>
      <text x="354" y="110" textAnchor="middle" className={t9}>{outputSub}</text>
      <g className="stroke-[var(--ground-line-strong)]" strokeWidth="1" markerEnd={`url(#${id}-arrow)`}>
        <path d="M354 122 V 176" />
      </g>
      <text x="18" y="176" className={label}>{bottomLabel}</text>
      <rect x="18" y="188" width="384" height="52" rx="6" className="fill-[var(--ground-sunken)] stroke-[var(--ground-line-strong)]" strokeWidth="1" />
      <text x="38" y="210" className={t10}>{result}</text>
      <text x="38" y="226" className={t9}>{resultSub}</text>
      <circle cx="366" cy="214" r="5" className="fill-brand-green" />
      <text x="352" y="218" textAnchor="end" className={t9}>{badge}</text>
      <g className="stroke-[var(--ground-line-strong)]" strokeWidth="1" strokeDasharray="3 3" markerEnd={`url(#${id}-arrow)`}>
        <path d="M402 214 H 412 V 60 H 216 V 76" />
      </g>
      <text x="300" y="54" textAnchor="middle" className={label}>{loop}</text>
    </svg>
  );
}

export function FaqSection({ faqs, title = "Frequently asked questions", ground = "light" }: { faqs: readonly { q: string; a: string }[]; title?: ReactNode; ground?: Ground }) {
  if (!faqs.length) return null;
  return (
    <Section ground={ground} aria-labelledby="faq-heading">
      <JsonLd data={faqSchema(faqs)} />
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <SectionIntro eyebrow="Questions" id="faq-heading" title={title} size="heading" />
        <dl className="grid gap-y-9">
          {faqs.map((f) => (
            <div key={f.q} className="border-t border-[var(--ground-line)] pt-5">
              <dt className="text-subheading text-[var(--ground-ink)]">{f.q}</dt>
              <dd className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
