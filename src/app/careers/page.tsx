import type { Metadata } from "next";
import { BulletList, FinalCta, PageHero, Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { processSteps } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import { breadcrumbSchema, orgId } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Careers: Software Engineering Jobs in Lahore",
  description:
    "Work on systems that run. Join Hegtavic’s small engineering team in Lahore, working with international clients. Open role: Full-Stack Engineering Intern (on-site).",
  path: "/careers",
});

/**
 * Open roles. Update `datePosted` / `validThrough` whenever a role is (re)posted,
 * and remove a role when it is filled — its JobPosting markup goes with it.
 */
const roles = [
  {
    id: "full-stack-engineering-intern",
    title: "Full-Stack Engineering Intern",
    location: "Lahore, Pakistan · On-site",
    type: "Internship",
    employmentType: "INTERN",
    datePosted: "2026-11-22",
    validThrough: "2027-03-31",
    intro: [
      "We are a small engineering team. That is the whole pitch: there is no bench, no shadow project and no six-month onboarding programme. You will work on software that clients actually use, reviewed by people who have shipped and maintained it.",
      "We are looking for someone early in their career who is genuinely curious about how systems behave in production — not just how to make them run once.",
    ],
    groups: [
      {
        title: "What you will do",
        items: [
          "Build and modify features in TypeScript and React, or Python, depending on what is in flight.",
          "Write tests for what you build, and learn why the untested parts are the ones that break.",
          "Read existing code before changing it, and ask when something does not make sense.",
          "Take review seriously — give it and receive it. Most of the learning here happens in review.",
          "Help investigate real issues, including the unglamorous ones.",
        ],
      },
      {
        title: "What we need from you",
        items: [
          "A working knowledge of JavaScript or Python, and enough HTML and CSS to build an interface that holds together.",
          "Something you have built that you can walk us through and explain the decisions in. A course project is fine. It does not need to be finished or impressive.",
          "Comfort with Git, or the willingness to be comfortable with it within a week.",
          "Written English good enough to explain a technical problem clearly. Much of our work is with clients in other time zones, so writing matters more than speaking.",
          "Available on-site in Lahore.",
        ],
      },
      {
        title: "Useful, not required",
        items: [
          "Exposure to React, Next.js, FastAPI or Node.js.",
          "Any experience with LLM APIs, automation tooling or data pipelines.",
          "A habit of reading documentation before searching for an answer.",
        ],
      },
      {
        title: "What we offer",
        items: [
          "Real work from the first week, with your code reviewed properly rather than merged to be polite.",
          "Direct access to senior engineers — the team is small enough that you will work alongside them, not below them.",
          "Exposure to production systems: deployment, monitoring, and what happens when something breaks.",
          "An honest reference at the end, whatever the outcome.",
        ],
      },
    ],
  },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Careers", path: "/careers" }]),
          ...roles.map((r) => ({
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: r.title,
            description:
              r.intro.map((p) => `<p>${p}</p>`).join("") +
              r.groups.map((g) => `<h3>${g.title}</h3><ul>${g.items.map((i) => `<li>${i}</li>`).join("")}</ul>`).join(""),
            datePosted: r.datePosted,
            validThrough: r.validThrough,
            employmentType: r.employmentType,
            hiringOrganization: { "@type": "Organization", "@id": orgId, name: site.name, sameAs: site.url, logo: absoluteUrl("/icon.png") },
            jobLocation: {
              "@type": "Place",
              address: { "@type": "PostalAddress", addressLocality: "Lahore", addressRegion: "Punjab", addressCountry: "PK" },
            },
            url: absoluteUrl(`/careers#${r.id}`),
            directApply: false,
          })),
        ]}
      />
      <PageHero
        eyebrow="Careers"
        title="Work On Systems That Run"
        lede="We are a small engineering team working with clients internationally. The work is real and so is the review — nothing here is a sandbox."
      />

      <Section ground="light" aria-labelledby="openings-heading">
        <h2 id="openings-heading" className="text-heading text-[var(--ground-ink)]">
          Open roles
        </h2>
        <div className="mt-10 space-y-16">
          {roles.map((r) => (
            <article key={r.id} id={r.id} className="scroll-mt-24">
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                <h3 className="text-subheading text-[var(--ground-ink)]">{r.title}</h3>
                <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-[var(--ground-ink-faint)]">
                  {r.location} · {r.type}
                </p>
              </div>
              {r.intro.map((p) => (
                <p key={p} className="measure mt-5 leading-relaxed text-[var(--ground-ink-muted)]">
                  {p}
                </p>
              ))}
              <div className="mt-10 grid gap-10 lg:grid-cols-2">
                {r.groups.map((g) => (
                  <div key={g.title}>
                    <h4 className="eyebrow text-[var(--ground-ink-faint)]">{g.title}</h4>
                    <BulletList items={g.items} />
                  </div>
                ))}
              </div>
              <div className="mt-10 border-t border-[var(--ground-line)] pt-6">
                <p className="measure leading-relaxed text-[var(--ground-ink-muted)]">
                  Send your CV and a short note about something you have built. Tell us what you would change about it now. We read every application and reply either way.
                </p>
                <p className="mt-4">
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(r.title)}`}
                    className="text-subheading text-[var(--ground-accent-ink)] underline-offset-4 hover:underline"
                  >
                    {site.email}
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section ground="sunken" aria-labelledby="how-we-work-heading">
        <p className="eyebrow text-[var(--ground-ink-muted)]">How we work</p>
        <h2 id="how-we-work-heading" className="mt-6 text-heading text-[var(--ground-ink)]">
          The same process, whoever you are
        </h2>
        <p className="measure mt-5 leading-relaxed text-[var(--ground-ink-muted)]">Client work and internal work run through the same steps. You will see all six.</p>
        <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s) => (
            <li key={s.n}>
              <p className="font-mono text-[0.75rem] text-[var(--ground-ink-faint)]">{s.n}</p>
              <h3 className="mt-2 text-[1.0625rem] font-medium text-[var(--ground-ink)]">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <FinalCta title="Not a role, but still want to talk?" text="If you build things and think we would get on, write to us anyway." />
    </>
  );
}
