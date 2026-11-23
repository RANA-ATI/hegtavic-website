import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow, FinalCta, PageHero, Section, SectionIntro, StackTags, TermList } from "@/components/ui";
import { FaqSection } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { expertise, getExpertise } from "@/lib/expertise";
import { caseStudies } from "@/lib/work";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema, webPageSchema } from "@/lib/schema";

export function generateStaticParams() {
  return expertise.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/expertise/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = getExpertise(slug);
  if (!e) return {};
  return pageMeta({ title: e.seoTitle, description: e.seoDescription, path: `/expertise/${e.slug}`, keywords: e.keywords });
}

export default async function ExpertiseDetail({ params }: PageProps<"/expertise/[slug]">) {
  const { slug } = await params;
  const e = getExpertise(slug);
  if (!e) notFound();

  const related = e.related.map(getExpertise).filter((x) => !!x);
  const work = caseStudies.filter((c) => c.expertise.includes(e.slug));
  const path = `/expertise/${e.slug}`;

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(e),
          webPageSchema({ path, name: e.seoTitle, description: e.seoDescription }),
          breadcrumbSchema([
            { name: "Expertise", path: "/expertise" },
            { name: e.name, path },
          ]),
        ]}
      />
      <PageHero eyebrow="Expertise" eyebrowHref="/expertise" title={e.name} lede={e.intro} size="display">
        <StackTags items={e.stack} className="mt-10" />
      </PageHero>

      <Section ground="light" aria-labelledby="delivers-heading">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <Eyebrow>What we deliver</Eyebrow>
            <h2 id="delivers-heading" className="mt-5 text-heading text-[var(--ground-ink)]">
              {e.delivers}
            </h2>
          </div>
          <TermList items={e.items} />
        </div>
      </Section>

      <Section ground="sunken" aria-labelledby="approach-heading">
        <SectionIntro className="max-w-3xl" eyebrow="How we work" id="approach-heading" title="Our approach" />
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {e.approach.map((a, i) => (
            <article key={a.title} className="rounded-lg border border-[var(--ground-line)] bg-[var(--ground-raised)] p-8">
              <span className="font-mono text-[0.75rem] tracking-[0.14em] text-[var(--ground-ink-faint)]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-subheading text-[var(--ground-ink)]">{a.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{a.text}</p>
            </article>
          ))}
        </div>
      </Section>

      {work.length > 0 && (
        <Section ground="dark" tight aria-labelledby="in-practice-heading">
          <h2 id="in-practice-heading" className="eyebrow text-[var(--ground-ink-faint)]">
            In practice
          </h2>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-lg border border-[var(--ground-line)] bg-[var(--ground-line)] lg:grid-cols-2">
            {work.map((c) => (
              <li key={c.slug} className="bg-[var(--ground-raised)]">
                <Link className="flex h-full flex-col p-8 transition-colors duration-[var(--duration-base)] hover:bg-[var(--ground-sunken)]" href={`/work/${c.slug}`}>
                  <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--ground-accent-ink)]">{c.industry}</span>
                  <h3 className="mt-4 text-subheading text-[var(--ground-ink)]">{c.title}</h3>
                  <span className="mt-6 font-mono text-[0.8125rem] text-[var(--ground-accent-ink)]">Read the case study →</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <FaqSection faqs={e.faqs} title={`${e.name}: common questions`} />

      <Section ground="light" tight className="border-t border-[var(--ground-line)]" aria-labelledby="related-heading">
        <h2 id="related-heading" className="eyebrow text-[var(--ground-ink-faint)]">
          Related expertise
        </h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                className="block rounded-lg border border-[var(--ground-line)] p-6 transition-colors duration-[var(--duration-base)] hover:border-[var(--ground-line-strong)]"
                href={`/expertise/${r.slug}`}
              >
                <h3 className="text-[1rem] font-medium text-[var(--ground-ink)]">{r.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta title="Have a Technology Challenge?" text="Let’s discuss your requirements and identify the right technical approach." />
    </>
  );
}
