import Link from "next/link";
import { Logo } from "./Header";
import { Container } from "./ui";
import { expertise } from "@/lib/expertise";
import { site } from "@/lib/site";

const linkCls =
  "inline-block py-3 text-[0.9375rem] text-[var(--ground-ink-muted)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--ground-ink)]";

const company = [
  ["/about", "About"],
  ["/work", "Selected Work"],
  ["/partnership", "Partnership"],
  ["/careers", "Careers"],
  ["/contact", "Contact"],
] as const;

const legal = [
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms of Service"],
] as const;

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const columns = [
    { title: "Expertise", links: expertise.filter((e) => e.tier === "core" || e.slug === "digital-platforms").map((e) => [`/expertise/${e.slug}`, e.name] as const) },
    { title: "Company", links: company },
    { title: "Legal", links: legal },
  ];
  return (
    <footer data-ground="night" className="relative overflow-hidden border-t border-[var(--ground-line)]">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-72 w-[48rem] max-w-full -translate-x-1/2 rounded-full bg-teal-400/10 blur-[120px]" aria-hidden />
      <Container className="relative">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.4fr_2.6fr] lg:gap-20 lg:py-20">
          <div>
            <Logo tone="light" />
            <p className="measure-tight mt-6 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
              Technology &amp; AI engineering partner. AI, software engineering, data and technology partnerships.
            </p>
            <p className="mt-6 text-[0.9375rem]">
              <a className="text-[var(--ground-ink-muted)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--ground-ink)]" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="eyebrow text-[var(--ground-ink-faint)]">{col.title}</h2>
                <ul className="mt-4 space-y-0.5">
                  {col.links.map(([href, label]) => (
                    <li key={href}>
                      <Link className={linkCls} href={href}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-[var(--ground-line)] py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.8125rem] text-[var(--ground-ink-faint)]">
            © <Year /> Hegtavic Tech Co. All rights reserved.
          </p>
          <p className="eyebrow text-[var(--ground-accent-ink)]">{site.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
