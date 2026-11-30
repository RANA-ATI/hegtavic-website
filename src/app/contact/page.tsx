import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "./ContactForm";
import { Flag } from "@/components/Flag";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { breadcrumbSchema, orgId, webPageSchema } from "@/lib/schema";

const description =
  "Tell us what you’re building or trying to solve. We reply within two working days with an honest view of the right technical approach. info@hegtavic.com";

export const metadata: Metadata = pageMeta({ title: "Let’s Talk: Contact Us", description, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Contact", path: "/contact" }]),
          { ...webPageSchema({ path: "/contact", name: "Contact Hegtavic", description, type: "ContactPage" }), mainEntity: { "@id": orgId } },
        ]}
      />
      <PageHero
        eyebrow="Contact"
        title="Let’s Talk"
        lede="Tell us what you’re building, improving or trying to solve. We’ll come back with an honest view of the right technical approach — including whether we are the right people for it."
      />
      <Section ground="light" id="book-a-call" className="scroll-mt-20">
        <div className="grid gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-24">
          <ContactForm />
          <aside className="lg:border-l lg:border-[var(--ground-line)] lg:pl-12">
            <h2 className="eyebrow eyebrow-pill">Direct</h2>
            <p className="mt-5">
              <a href={`mailto:${site.email}`} className="text-subheading text-[var(--ground-accent-ink)] underline-offset-4 hover:underline">
                {site.email}
              </a>
            </p>
            <ul className="mt-4 space-y-1.5">
              {site.phones.map((p) => (
                <li key={p.tel} className="flex items-center gap-2 text-[0.9375rem] text-[var(--ground-ink-muted)]">
                  <Flag code={site.offices.find((o) => o.country === p.label)?.countryCode ?? ""} label={p.label} />
                  <a href={`tel:${p.tel}`} className="text-[var(--ground-ink)] underline-offset-4 hover:underline">
                    {p.display}
                  </a>{" "}
                  <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--ground-ink-faint)]">{p.label}</span>
                </li>
              ))}
            </ul>
            <h2 className="eyebrow mt-12 text-[var(--ground-ink-faint)]">What happens next</h2>
            <ol className="mt-5 space-y-4">
              {[
                "We read it properly and reply within two working days.",
                "A 30-minute call to understand the problem, not to pitch.",
                "A written view of the approach, scope and rough shape of the work.",
              ].map((t, i) => (
                <li key={t} className="flex gap-3 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
                  <span className="font-mono text-[0.75rem] text-[var(--ground-ink-faint)]">{String(i + 1).padStart(2, "0")}</span>
                  {t}
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </Section>
    </>
  );
}
