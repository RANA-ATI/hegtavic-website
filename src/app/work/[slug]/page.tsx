import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta, Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { caseStudies, getCaseStudy } from "@/lib/work";
import { getExpertise } from "@/lib/expertise";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, caseStudySchema } from "@/lib/schema";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return pageMeta({ title: c.seoTitle, description: c.seoDescription, path: `/work/${c.slug}`, type: "article", keywords: [c.industry, ...c.stack] });
}

function Prose({ title, paragraphs, className }: { title: string; paragraphs: readonly string[]; className?: string }) {
  return (
    <div className={`measure ${className ?? ""}`}>
      <h2 className="text-heading text-[var(--ground-ink)]">{title}</h2>
      {paragraphs.map((p) => (
        <p key={p} className="mt-5 leading-relaxed text-[var(--ground-ink-muted)]">
          {p}
        </p>
      ))}
    </div>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const services = c.expertise.map(getExpertise).filter((x) => !!x);
  const hasBefore = c.outcomes.columns.length === 3;

  return (
    <>
      <JsonLd data={[caseStudySchema(c), breadcrumbSchema([{ name: "Work", path: "/work" }, { name: c.title, path: `/work/${c.slug}` }])]} />

      <Section ground="dark">
        <nav aria-label="Breadcrumb">
          <Link className="eyebrow text-[var(--ground-ink-muted)] underline-offset-4 hover:underline" href="/work">
            Case study
          </Link>
        </nav>
        <h1 className="text-display mt-6 max-w-[18ch] text-[var(--ground-ink)]">{c.title}</h1>
        <p className="measure text-lede mt-8 text-[var(--ground-ink-muted)]">{c.summary}</p>
        <dl className="mt-14 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.facts.map((f) => (
            <div key={f.label}>
              <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--ground-ink-faint)]">{f.label}</dt>
              <dd className="mt-2 text-[0.9375rem] text-[var(--ground-ink)]">{f.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-10 flex flex-wrap gap-2" aria-label="Technologies">
          {c.stack.map((t) => (
            <li key={t} className="rounded border border-[var(--ground-line-strong)] px-3 py-1.5 font-mono text-[0.75rem] text-[var(--ground-ink-muted)]">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section ground="light">
        <Prose title="The problem" paragraphs={c.problem} />
        <Prose title="The constraint that made it interesting" paragraphs={c.constraint} className="mt-16" />
      </Section>

      <Section ground="sunken" aria-labelledby="built-heading">
        <h2 id="built-heading" className="text-heading text-[var(--ground-ink)]">
          What we built
        </h2>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-[var(--ground-line)] bg-[var(--ground-line)]">
          {c.built.map((b) => (
            <li key={b.title} className="bg-[var(--ground-raised)] p-8">
              <h3 className="text-subheading text-[var(--ground-ink)]">{b.title}</h3>
              <p className="measure mt-3 leading-relaxed text-[var(--ground-ink-muted)]">{b.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section ground="dark" aria-labelledby="outcomes-heading">
        <h2 id="outcomes-heading" className="text-heading text-[var(--ground-ink)]">
          Outcomes
        </h2>
        <div className="mt-10">
          <div className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[30rem] border-collapse text-left">
              <caption className="sr-only">Measured outcomes</caption>
              <thead>
                <tr className="border-b border-[var(--ground-line-strong)]">
                  {c.outcomes.columns.map((col) => (
                    <th key={col} scope="col" className="py-3 pr-6 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--ground-ink-faint)]">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.outcomes.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-[var(--ground-line)]">
                    <th scope="row" className="py-4 pr-6 text-[0.9375rem] font-normal text-[var(--ground-ink-muted)]">
                      {row[0]}
                    </th>
                    {hasBefore && <td className="py-4 pr-6 font-mono text-[0.875rem] text-[var(--ground-ink-muted)]">{row[1]}</td>}
                    <td className="py-4 pr-6 font-mono text-[1rem] font-medium text-[var(--ground-ink)]">{row[row.length - 1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {c.outcomes.note && <p className="measure mt-8 leading-relaxed text-[var(--ground-ink-muted)]">{c.outcomes.note}</p>}
      </Section>

      <Section ground="light">
        <Prose title="What we would do differently" paragraphs={c.differently} />
        {services.length > 0 && (
          <p className="mt-12 text-[0.9375rem] text-[var(--ground-ink-muted)]">
            <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--ground-ink-faint)]">Expertise</span>
            <span className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              {services.map((s) => (
                <Link key={s.slug} className="text-[var(--ground-accent-ink)] underline-offset-4 hover:underline" href={`/expertise/${s.slug}`}>
                  {s.name}
                </Link>
              ))}
            </span>
          </p>
        )}
        <p className="mt-14">
          <Link className="text-[var(--ground-accent-ink)] underline-offset-4 hover:underline" href="/work">
            ← All work
          </Link>
        </p>
      </Section>

      <FinalCta />
    </>
  );
}
