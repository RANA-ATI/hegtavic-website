import type { ReactNode } from "react";
import { Section } from "./ui";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export type LegalBlock = { heading: string; body: (string | { list: ReactNode[] })[] };

export function LegalPage({
  eyebrow,
  title,
  lede,
  updated,
  path,
  blocks,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  updated: string;
  path: string;
  blocks: LegalBlock[];
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: title, path }])} />
      <Section ground="dark" tight>
        <p className="eyebrow text-[var(--ground-accent-ink)]">{eyebrow}</p>
        <h1 className="mt-6 max-w-3xl text-display text-[var(--ground-ink)]">{title}</h1>
        <p className="measure text-lede mt-7 text-[var(--ground-ink-muted)]">{lede}</p>
        <p className="mt-8 font-mono text-[0.75rem] uppercase tracking-[0.12em] text-[var(--ground-ink-faint)]">Last updated {updated}</p>
      </Section>
      <Section ground="light">
        <div className="measure">
          {blocks.map((b) => (
            <section key={b.heading} className="mt-14 first:mt-0">
              <h2 className="text-subheading text-[var(--ground-ink)]">{b.heading}</h2>
              {b.body.map((part, i) =>
                typeof part === "string" ? (
                  <p key={i} className="mt-4 leading-relaxed text-[var(--ground-ink-muted)]">
                    {part}
                  </p>
                ) : (
                  <ul key={i} className="mt-4 space-y-3">
                    {part.list.map((li, j) => (
                      <li
                        key={j}
                        className="relative pl-6 leading-relaxed text-[var(--ground-ink-muted)] before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--ground-accent-ink)]"
                      >
                        {li}
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
