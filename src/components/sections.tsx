import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight as ArrowRightIcon,
  Brain,
  Building2,
  ChevronDown,
  Handshake,
  Layers,
  Quote,
  Rocket,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Section, SectionIntro, cx, type Ground } from "./ui";
import { JsonLd } from "./JsonLd";
import { ExpertiseIcon } from "./ExpertiseIcon";
export { ExpertiseIcon };
import {
  awards,
  clientLogos,
  facts,
  processSteps,
  whyHegtavic,
  partnershipModels,
  pillars,
} from "@/lib/content";
import type { Expertise } from "@/lib/expertise";
import { caseStudies, projects, testimonials } from "@/lib/work";
import { faqSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const whyIcons: LucideIcon[] = [Target, Brain, Layers, Handshake, TrendingUp];
const partnershipIcons: LucideIcon[] = [Users, Rocket, Handshake];

export function ProcessSection({ ground = "sunken" }: { ground?: Ground }) {
  return (
    <Section ground={ground} aria-labelledby="process-heading">
      <SectionIntro
        className="mx-auto max-w-3xl text-center [&_p]:mx-auto"
        eyebrow="Process"
        id="process-heading"
        title="From Business Problem to Working Solution"
        lede="A structured approach that takes an idea from discovery to production and beyond."
      />
      <div className="relative mt-16">
        <div
          className="pointer-events-none absolute inset-x-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent lg:block"
          aria-hidden
        />
        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {processSteps.map((s) => (
            <li key={s.n} className="reveal">
              <span className="relative z-10 flex size-14 items-center justify-center rounded-2xl border border-[var(--pill-line)] bg-[var(--ground-raised)] font-mono text-[1rem] font-medium text-[var(--accent-ink)] shadow-[0_0_30px_-8px_rgba(108,189,77,.6)]">
                {s.n}
              </span>
              <h3 className="mt-6 text-subheading text-[var(--ground-ink)]">
                {s.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function WhySection() {
  return (
    <Section ground="dark" aria-labelledby="why-heading">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionIntro
          eyebrow="Why Hegtavic"
          id="why-heading"
          title={
            <>
              Why Businesses{" "}
              <span className="text-gradient">Choose Hegtavic</span>
            </>
          }
          lede="Technical expertise, business understanding, transparent collaboration, flexible engagement and long-term partnership."
        />
        <dl className="grid gap-4 sm:grid-cols-2">
          {whyHegtavic.map((w, i) => {
            const I = whyIcons[i % whyIcons.length];
            return (
              <div
                key={w.title}
                className={cx(
                  "card card-hover card-glow reveal overflow-hidden p-6 sm:p-7",
                  i === whyHegtavic.length - 1 &&
                    whyHegtavic.length % 2 === 1 &&
                    "sm:col-span-2",
                )}
              >
                <span className="icon-tile size-11 rounded-xl">
                  <I className="size-5" aria-hidden />
                </span>
                <dt className="mt-5 text-subheading text-[var(--ground-ink)]">
                  {w.title}
                </dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
                  {w.text}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </Section>
  );
}

export function PhilosophySection({
  ground = "dark",
  eyebrow = "Philosophy",
}: {
  ground?: Ground;
  eyebrow?: string;
}) {
  return (
    <Section ground={ground} narrow aria-labelledby="philosophy-heading">
      <div className="reveal text-center">
        <p className="eyebrow eyebrow-pill">{eyebrow}</p>
        <h2
          id="philosophy-heading"
          className="mt-6 text-display text-[var(--ground-ink)]"
        >
          Touching Hearts by{" "}
          <span className="text-gradient">Embracing Technology</span>
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-lede text-[var(--ground-ink-muted)]">
          We believe technology is most powerful when it creates meaningful
          value for businesses, empowers people and contributes to a better
          future.
        </p>
      </div>
    </Section>
  );
}

export function ExpertiseGrid({ items }: { items: Expertise[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((e) => (
        <li key={e.slug} className="reveal">
          <Link
            className="card card-hover card-glow group flex h-full flex-col overflow-hidden p-6 sm:p-7"
            href={`/expertise/${e.slug}`}
          >
            <span className="icon-tile">
              <ExpertiseIcon slug={e.slug} />
            </span>
            <h3 className="mt-6 text-subheading text-[var(--ground-ink)]">
              {e.name}
            </h3>
            <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
              {e.card}
            </p>
            <span className="mt-7 inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[var(--accent-ink)]">
              Learn more
              <span className="sr-only"> about {e.name}</span>
              <ArrowRightIcon
                className="size-4 transition-transform duration-[var(--duration-base)] group-hover:translate-x-1"
                aria-hidden
              />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Fits({ text }: { text: string }) {
  return (
    <p className="mt-6 rounded-2xl border border-[var(--ground-line)] bg-[var(--tint)] p-4 text-[0.875rem] text-[var(--ground-ink-muted)]">
      <span className="eyebrow text-[var(--accent-ink)]">Fits</span>
      <span className="mt-1.5 block">{text}</span>
    </p>
  );
}

export function PartnershipCards({
  linkStyle = "card",
}: {
  linkStyle?: "card" | "inline";
}) {
  return (
    <ul className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-3 md:[&>li:last-child]:col-span-2 lg:[&>li:last-child]:col-span-1">
      {partnershipModels.map((m, i) => {
        const I = partnershipIcons[i % partnershipIcons.length];
        const body = (
          <>
            <span className="icon-tile">
              <I className="size-6" aria-hidden />
            </span>
            <h3 className="mt-6 text-subheading text-[var(--ground-ink)]">
              {m.title}
            </h3>
            <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
              {m.text}
            </p>
            <Fits text={m.fits} />
          </>
        );
        return linkStyle === "card" ? (
          <li key={m.title} className="reveal">
            <Link
              className="card card-hover card-glow flex h-full flex-col overflow-hidden p-6 sm:p-7"
              href={m.href}
            >
              {body}
            </Link>
          </li>
        ) : (
          <li
            key={m.title}
            className="card card-glow reveal flex flex-col overflow-hidden p-6 sm:p-7"
          >
            {body}
            <Link
              className="mt-6 inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[var(--accent-ink)] underline-offset-4 hover:underline"
              href={m.href}
            >
              Learn more<span className="sr-only"> about {m.title}</span>
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectsGrid({ className = "mt-14" }: { className?: string }) {
  return (
    <ul className={`${className} grid gap-5 sm:grid-cols-2`}>
      {projects.map((p) => (
        <li
          key={p.name}
          className="card card-hover card-glow reveal flex flex-col overflow-hidden p-6 sm:p-7"
        >
          <span className="flex items-center gap-3">
            <span className="icon-tile size-10 rounded-xl">
              <Building2 className="size-5" aria-hidden />
            </span>
            <span className="eyebrow text-[var(--accent-ink)]">
              {p.industry}
              {"country" in p && (
                <span className="text-[var(--ground-ink-faint)]">
                  {" "}
                  · {p.country}
                </span>
              )}
            </span>
          </span>
          <h3 className="mt-5 text-subheading text-[var(--ground-ink)]">
            {p.name}
          </h3>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
            {p.text}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function TestimonialsSection() {
  return (
    <Section ground="dark" aria-labelledby="testimonials-heading">
      <SectionIntro
        eyebrow="Client feedback"
        id="testimonials-heading"
        size="heading"
        title={
          <>
            What <span className="text-gradient">clients have said</span>
          </>
        }
        lede="In their own words, from the businesses we have built for."
      />
      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {testimonials.map((t) => (
          <TestimonialCard key={t.company} t={t} />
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
  const label =
    "fill-[var(--ground-ink-faint)] font-mono text-[9px] tracking-[0.12em] uppercase";
  const t10 = "fill-[var(--ground-ink)] font-mono text-[10px]";
  const t9 = "fill-[var(--ground-ink-muted)] font-mono text-[9px]";
  return (
    <svg
      viewBox="0 4 420 248"
      fill="none"
      role="img"
      aria-labelledby={`${id}-title`}
      className="h-auto w-full"
    >
      <title id={`${id}-title`}>{title}</title>
      <defs>
        <marker
          id={`${id}-arrow`}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 1l6 3-6 3z" className="fill-[var(--ground-ink-faint)]" />
        </marker>
        <marker
          id={`${id}-arrow-accent`}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 1l6 3-6 3z" className="fill-brand-500" />
        </marker>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g>
        <text x="18" y="28" className={label}>
          {inputsLabel}
        </text>
        {[44, 84, 124].map((y) => (
          <rect
            key={y}
            x="18"
            y={y}
            width="88"
            height="30"
            rx="8"
            className={box}
            strokeWidth="1"
          />
        ))}
        {inputs.map((t, i) => (
          <text
            key={t}
            x="62"
            y={63 + i * 40}
            textAnchor="middle"
            className={t10}
          >
            {t}
          </text>
        ))}
      </g>
      <g
        className="stroke-[var(--ground-line-strong)]"
        strokeWidth="1"
        markerEnd={`url(#${id}-arrow)`}
      >
        <path d="M106 59 C 140 59, 140 96, 168 96" />
        <path d="M106 99 H 168" />
        <path d="M106 139 C 140 139, 140 102, 168 102" />
      </g>
      <rect
        x="168"
        y="76"
        width="96"
        height="46"
        rx="10"
        className="fill-brand-500/40"
        filter={`url(#${id}-glow)`}
      />
      <rect
        x="168"
        y="76"
        width="96"
        height="46"
        rx="10"
        className="fill-[var(--ground-raised)] stroke-brand-500"
        strokeWidth="1.5"
      />
      <text x="216" y="95" textAnchor="middle" className={t10}>
        {core}
      </text>
      <text x="216" y="110" textAnchor="middle" className={t9}>
        {coreSub}
      </text>
      <g
        className="stroke-brand-500"
        strokeWidth="1.5"
        markerEnd={`url(#${id}-arrow-accent)`}
      >
        <path d="M264 99 H 306" strokeDasharray="4 3">
          <animate
            attributeName="stroke-dashoffset"
            from="14"
            to="0"
            dur="1.2s"
            repeatCount="indefinite"
          />
        </path>
      </g>
      <rect
        x="306"
        y="76"
        width="96"
        height="46"
        rx="10"
        className={box}
        strokeWidth="1"
      />
      <text x="354" y="95" textAnchor="middle" className={t10}>
        {output}
      </text>
      <text x="354" y="110" textAnchor="middle" className={t9}>
        {outputSub}
      </text>
      <g
        className="stroke-[var(--ground-line-strong)]"
        strokeWidth="1"
        markerEnd={`url(#${id}-arrow)`}
      >
        <path d="M354 122 V 176" />
      </g>
      <text x="18" y="176" className={label}>
        {bottomLabel}
      </text>
      <rect
        x="18"
        y="188"
        width="384"
        height="52"
        rx="10"
        className="fill-[var(--ground-sunken)] stroke-[var(--ground-line-strong)]"
        strokeWidth="1"
      />
      <text x="38" y="210" className={t10}>
        {result}
      </text>
      <text x="38" y="226" className={t9}>
        {resultSub}
      </text>
      <circle cx="366" cy="214" r="5" className="fill-brand-500">
        <animate
          attributeName="opacity"
          values="0.4;1;0.4"
          dur="2.4s"
          repeatCount="indefinite"
        />
      </circle>
      <text x="352" y="218" textAnchor="end" className={t9}>
        {badge}
      </text>
      <g
        className="stroke-[var(--ground-line-strong)]"
        strokeWidth="1"
        strokeDasharray="3 3"
        markerEnd={`url(#${id}-arrow)`}
      >
        <path d="M402 214 H 412 V 60 H 216 V 76" />
      </g>
      <text x="300" y="54" textAnchor="middle" className={label}>
        {loop}
      </text>
    </svg>
  );
}

export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  ground = "light",
}: {
  faqs: readonly { q: string; a: string }[];
  title?: ReactNode;
  ground?: Ground;
}) {
  if (!faqs.length) return null;
  return (
    <Section ground={ground} aria-labelledby="faq-heading">
      <JsonLd data={faqSchema(faqs)} />
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionIntro
            eyebrow="Questions"
            id="faq-heading"
            title={title}
            size="heading"
          />
          <p className="mt-5 text-[0.9375rem] text-[var(--ground-ink-muted)]">
            Can&apos;t find your answer?{" "}
            <Link
              href="/contact"
              className="font-semibold text-[var(--accent-ink)] underline-offset-4 hover:underline"
            >
              Talk to our team
            </Link>
            .
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              className="card reveal group [&_summary::-webkit-details-marker]:hidden"
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left text-[1.0625rem] font-medium text-[var(--ground-ink)]">
                {f.q}
                <ChevronDown
                  className="size-5 shrink-0 text-[var(--accent-ink)] transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="px-6 pb-6 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Client names as a quiet, scrolling wordmark strip (text only — no logos or links) */
export function ClientStrip() {
  const row = [...clientLogos, ...clientLogos];
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
      <p className="eyebrow shrink-0 text-[var(--ground-ink-faint)]">
        Trusted by
      </p>
      <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-14 py-1 hover:[animation-play-state:paused]">
          {row.map((c, i) => {
            const dup = i >= clientLogos.length;
            return (
              <li
                key={i}
                aria-hidden={dup}
                className="flex h-14 shrink-0 items-center"
              >
                <Image
                  src={c.src}
                  alt={dup ? "" : c.name}
                  width={c.w}
                  height={c.h}
                  className={`${c.cls} w-auto opacity-80 contrast-125 grayscale transition duration-300 hover:opacity-100 hover:contrast-100 hover:grayscale-0`}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/** A client's logo (full colour) by company name; falls back to `fallback` when there is no logo file */
function ClientLogo({
  company,
  className = "h-10",
  fallback = null,
}: {
  company: string;
  className?: string;
  fallback?: ReactNode;
}) {
  const key = company.toLowerCase().replace(/[^a-z0-9]/g, "");
  const logo = clientLogos.find((c) => {
    const n = c.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    return n.startsWith(key) || key.startsWith(n);
  });
  if (!logo) return <>{fallback}</>;
  return (
    <span className={`flex items-center ${className}`}>
      <Image
        src={logo.src}
        alt={`${company} logo`}
        width={logo.w}
        height={logo.h}
        className="h-full w-auto max-w-[9rem] object-contain object-left"
      />
    </span>
  );
}

type Testimonial = (typeof testimonials)[number];

/** Review card: who (logo, name, sector) → the outcome → their words → who said it */
function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <li className="card card-hover reveal flex flex-col overflow-hidden p-6 sm:p-8">
      <div className="flex items-center gap-3.5">
        <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--ground-line)] bg-white p-1.5">
          <ClientLogo
            company={t.company}
            className="h-full"
            fallback={<Quote className="size-5 text-brand-500" aria-hidden />}
          />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[0.9375rem] font-semibold text-[var(--ground-ink)]">
            {t.company}
          </span>
          <span className="eyebrow block truncate text-[var(--ground-ink-faint)]">
            {t.tag}
          </span>
        </span>
      </div>
      <p className="mt-7 text-[1.75rem] font-semibold leading-tight tracking-tight text-[var(--ground-ink)]">
        {t.headline}
      </p>
      <p className="mt-1.5 text-[0.875rem] text-[var(--ground-ink-muted)]">
        {t.meta[1]}
      </p>
      <blockquote className="mt-6 flex-1 border-t border-[var(--ground-line)] pt-6 text-[0.9375rem] leading-relaxed text-[var(--ground-ink)]">
        “{t.result} {t.quote}”
      </blockquote>
      <div className="mt-7 flex items-end justify-between gap-4 text-[0.8125rem]">
        <p>
          <span className="block font-semibold text-[var(--ground-ink)]">
            {t.role}
          </span>
          <span className="text-[var(--ground-ink-faint)]">{t.company}</span>
        </p>
        <Link
          href="/work"
          className="group inline-flex shrink-0 items-center gap-1.5 font-semibold text-[var(--accent-ink)] underline-offset-4 hover:underline"
        >
          Our work{" "}
          <ArrowRightIcon
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </div>
    </li>
  );
}

/** Client outcomes, led by the result rather than the quote */
export function ProofSection({ ground = "light" }: { ground?: Ground }) {
  return (
    <Section ground={ground} aria-labelledby="proof-heading">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionIntro
          eyebrow="In their words"
          id="proof-heading"
          title={
            <>
              Clients who{" "}
              <span className="text-gradient">shipped with us.</span>
            </>
          }
        />
        <Link
          href="/work"
          className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap text-[0.9375rem] font-semibold text-[var(--accent-ink)] hover:underline lg:self-auto"
        >
          See our work <ArrowRightIcon className="size-4" aria-hidden />
        </Link>
      </div>
      <ul className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3 md:[&>li:last-child]:col-span-2 lg:[&>li:last-child]:col-span-1">
        {testimonials.slice(0, 3).map((t) => (
          <TestimonialCard key={t.company} t={t} />
        ))}
      </ul>
    </Section>
  );
}

/** Three case studies as entry points into /work */
export function CaseStudyCards({ ground = "sunken" }: { ground?: Ground }) {
  return (
    <Section ground={ground} aria-labelledby="cases-heading">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionIntro
          eyebrow="Selected work"
          id="cases-heading"
          title={
            <>
              Real Challenges. <span className="text-gradient">Intelligent Solutions.</span>
            </>
          }
          lede="Approved case studies from production systems we have built — client names withheld where agreements require it."
        />
        <Link
          href="/work"
          className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap text-[0.9375rem] font-semibold text-[var(--accent-ink)] hover:underline lg:self-auto"
        >
          All case studies <ArrowRightIcon className="size-4" aria-hidden />
        </Link>
      </div>
      <ul className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3 md:[&>li:last-child]:col-span-2 lg:[&>li:last-child]:col-span-1">
        {caseStudies.slice(0, 3).map((c) => (
          <li key={c.slug} className="reveal">
            <Link
              href={`/work/${c.slug}`}
              className="card card-hover card-glow group flex h-full flex-col overflow-hidden p-6 sm:p-7"
            >
              <span className="eyebrow text-[var(--accent-ink)]">
                {c.industry}
              </span>
              <h3 className="mt-4 text-subheading text-[var(--ground-ink)]">
                {c.title}
              </h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
                {c.summary}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[var(--accent-ink)]">
                Read the case study{" "}
                <ArrowRightIcon
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Headline facts + award badges (images only, no outbound links) */
export function AwardsSection({ ground = "dark" }: { ground?: Ground }) {
  const row = [...awards, ...awards];
  return (
    <Section ground={ground} aria-labelledby="awards-heading">
      <SectionIntro
        className="mx-auto max-w-3xl text-center [&_p]:mx-auto"
        eyebrow="Recognition"
        id="awards-heading"
        title={
          <>
            Recognised for{" "}
            <span className="text-gradient">the work we ship.</span>
          </>
        }
        lede="Independent industry awards for AI, computer vision, speech recognition, web development, design and SEO."
      />
      <dl className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="card reveal px-3 py-5 text-center sm:p-6">
            <dt className="sr-only">{f.label}</dt>
            <dd className="text-gradient text-[2rem] font-semibold leading-none tracking-tight sm:text-[2.5rem]">
              {f.value}
            </dd>
            <dd className="mt-2 text-[0.8125rem] leading-snug text-[var(--ground-ink-muted)] sm:text-[0.875rem]">
              {f.label}
            </dd>
          </div>
        ))}
      </dl>
      <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-6 py-2 hover:[animation-play-state:paused] sm:gap-10">
          {row.map((a, i) => (
            <li key={i} aria-hidden={i >= awards.length} className="shrink-0">
              <Image
                src={a.src}
                alt={i >= awards.length ? "" : a.alt}
                width={a.w}
                height={240}
                className="h-20 w-auto sm:h-28 lg:h-32"
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** The five strategic capability pillars — what Hegtavic delivers */
export function CapabilityPillars({ ground = "light" }: { ground?: Ground }) {
  return (
    <Section ground={ground} aria-labelledby="capabilities-heading">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionIntro
          eyebrow="Our capabilities"
          id="capabilities-heading"
          title={
            <>
              Engineering Intelligence.{" "}
              <span className="text-gradient">Delivering Value.</span>
            </>
          }
          lede="Five strategic capabilities. One integrated engineering partner."
        />
        <Link
          href="/expertise"
          className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap text-[0.9375rem] font-semibold text-[var(--accent-ink)] hover:underline lg:self-auto"
        >
          All services <ArrowRightIcon className="size-4" aria-hidden />
        </Link>
      </div>
      <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {pillars.map((p, i) => (
          <li
            key={p.n}
            className={cx(
              "reveal",
              i < 2 ? "lg:col-span-3" : "lg:col-span-2",
              // Tablet: an odd last card spans the full row instead of sitting alone
              i === pillars.length - 1 && pillars.length % 2 === 1 && "md:col-span-2",
            )}
          >
            <Link href={p.href} className="card card-hover card-glow group flex h-full flex-col overflow-hidden p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="icon-tile">
                  <ExpertiseIcon slug={p.icon} />
                </span>
                <span className="eyebrow text-[var(--ground-ink-faint)]">Pillar {p.n}</span>
              </div>
              <h3 className="mt-6 text-subheading text-[var(--ground-ink)]">{p.title}</h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{p.text}</p>
              <p className="mt-6 border-t border-[var(--ground-line)] pt-5 text-[0.9375rem] font-medium text-[var(--ground-ink)]">
                {p.outcome}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[var(--accent-ink)]">
                Explore<span className="sr-only"> {p.title}</span>
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Who we are: the HEGTAVIC acronym, our purpose and our corporate philosophy */
export function WhoWeAre({ ground = "dark" }: { ground?: Ground }) {
  return (
    <Section ground={ground} aria-labelledby="who-heading">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div className="reveal">
          <p className="eyebrow eyebrow-pill">Who we are</p>
          <h2 id="who-heading" className="mt-6 text-display text-[var(--ground-ink)]">
            Our Name. <span className="text-gradient">Our Purpose.</span>
          </h2>
          <p className="mt-8 text-[0.8125rem] font-semibold uppercase tracking-[0.2em] text-[var(--ground-ink-faint)]">
            HEGTAVIC stands for
          </p>
          <p className="mt-4 text-[clamp(1.375rem,2.4vw,1.875rem)] font-medium leading-snug tracking-tight text-[var(--ground-ink-muted)]">
            {site.acronym.map((w, i) => (
              <span key={w}>
                <span className="font-bold text-[var(--accent-ink)]">{w[0]}</span>
                {w.slice(1)}
                {i < site.acronym.length - 1 ? " " : "."}
              </span>
            ))}
          </p>
          <p className="measure mt-6 text-lede text-[var(--ground-ink-muted)]">
            We combine engineering excellence, artificial intelligence and human ingenuity to solve real-world business challenges.
          </p>
        </div>
        <div className="card reveal p-6 sm:p-10">
          <p className="eyebrow text-[var(--accent-ink)]">Our corporate philosophy</p>
          <p className="mt-5 text-heading text-[var(--ground-ink)]">
            Touching Hearts by <span className="text-gradient">Embracing Technology</span>
          </p>
          <p className="mt-5 leading-relaxed text-[var(--ground-ink-muted)]">
            We believe technology is most powerful when it creates meaningful value for businesses, empowers people and contributes to a better future.
          </p>
        </div>
      </div>
    </Section>
  );
}
