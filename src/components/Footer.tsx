import Image from "next/image";
import Link from "next/link";
import { Logo } from "./Header";
import { Flag } from "./Flag";
import { ArrowRight, Container } from "./ui";
import { coreExpertise } from "@/lib/expertise";
import { awards } from "@/lib/content";
import { site } from "@/lib/site";

const linkCls =
  "inline-block py-1.5 text-[0.875rem] text-[var(--ground-ink-muted)] transition-colors duration-200 hover:text-[var(--ground-ink)]";
const headCls = "eyebrow text-[var(--ground-ink-faint)]";

const explore = [
  ["/", "Home"],
  ["/work", "Case Studies"],
  ["/partners", "Partners"],
  ["/about", "About"],
  ["/careers", "Careers"],
  ["/contact", "Contact"],
] as const;

const company = [
  ["/about", "About Us"],
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms of Service"],
] as const;

/** A compact selection of award badges for the footer (images only, no outbound links) */
const footerBadges = [0, 1, 2, 3, 4, 6].map((i) => awards[i]);

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: readonly (readonly [string, string])[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className={headCls}>{title}</h2>
      <ul className="mt-4">
        {links.map(([href, label]) => (
          <li key={`${href}-${label}`}>
            <Link className={linkCls} href={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const phoneFor = (country: string) =>
    site.phones.find((p) => p.label === country);
  return (
    <footer
      data-ground="night"
      className="relative overflow-hidden border-t border-[var(--ground-line)]"
    >
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-72 w-[48rem] max-w-full -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]"
        aria-hidden
      />
      <Container className="relative">
        {/* Brand row */}
        <div className="flex flex-col gap-7 border-b border-[var(--ground-line)] py-10 sm:py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
              <span className="block text-[1.0625rem] font-semibold text-[var(--ground-ink)]">
                {site.slogan}
              </span>
              <span className="mt-1 block">
                Your AI-native engineering partner, from first idea to
                production.
              </span>
            </p>
          </div>
          <Link
            href="/contact#book-a-call"
            className="group inline-flex h-11 items-center justify-center gap-2 self-start rounded-full bg-brand-500 px-6 text-[0.875rem] font-semibold text-graphite transition-colors duration-200 hover:bg-brand-400 md:self-auto"
          >
            Book a call
            <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 sm:gap-x-8 sm:gap-y-12 sm:py-14 md:grid-cols-3 lg:grid-cols-[1fr_1.4fr_1fr_1.2fr_1.3fr]">
          <LinkColumn title="Explore" links={explore} />
          <LinkColumn
            title="Services"
            links={[
              ...coreExpertise.map(
                (e) => [`/expertise/${e.slug}`, e.name] as const,
              ),
              ["/expertise", "All services"] as const,
            ]}
          />
          <LinkColumn title="Company" links={company} />

          <div>
            <h2 className={headCls}>Get in touch</h2>
            <dl className="mt-4 space-y-4 text-[0.875rem]">
              <div>
                <dt className="text-[var(--ground-ink-faint)]">
                  Project inquiries
                </dt>
                <dd className="mt-0.5">
                  <a
                    className="text-[var(--ground-ink)] underline-offset-4 hover:text-[var(--accent-ink)] hover:underline"
                    href={`mailto:${site.email}`}
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[var(--ground-ink-faint)]">Careers</dt>
                <dd className="mt-0.5">
                  <Link
                    className="text-[var(--ground-ink)] underline-offset-4 hover:text-[var(--accent-ink)] hover:underline"
                    href="/careers"
                  >
                    Open roles
                  </Link>
                </dd>
              </div>
            </dl>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h2 className={headCls}>Offices and contacts</h2>
            <ul className="mt-4 grid gap-4 text-[0.875rem] sm:grid-cols-3 md:grid-cols-1">
              {site.offices.map((o) => {
                const phone = phoneFor(o.country);
                return (
                  <li key={o.city}>
                    <span className="flex items-center gap-2 text-[var(--ground-ink)]">
                      <Flag code={o.countryCode} label={o.country} />
                      {o.country}
                    </span>
                    <span className="block text-[var(--ground-ink-faint)]">
                      {o.city}, {o.region}
                    </span>
                    {phone && (
                      <a
                        className="mt-0.5 block text-[var(--ground-ink-muted)] hover:text-[var(--accent-ink)]"
                        href={`tel:${phone.tel}`}
                      >
                        {phone.display}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Certified & verified */}
        <div className="flex flex-col gap-5 border-t border-[var(--ground-line)] py-8 sm:gap-6 sm:py-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className={headCls}>Certified &amp; verified</h2>
            <p className="mt-2 text-[0.875rem] text-[var(--ground-ink-muted)]">
              <span className="font-semibold text-[var(--ground-ink)]">
                5.0
              </span>{" "}
              average client review rating · 17 industry awards
            </p>
          </div>
          <ul className="grid grid-cols-6 items-center gap-2 sm:flex sm:flex-wrap sm:gap-4">
            {footerBadges.map((b) => (
              <li key={b.src}>
                <Image
                  src={b.src}
                  alt={b.alt}
                  width={b.w}
                  height={240}
                  className="h-auto w-full opacity-90 transition-opacity hover:opacity-100 sm:h-16 sm:w-auto"
                />
              </li>
            ))}
          </ul>
        </div>

        {/* Legal line */}
        <div className="flex flex-col gap-3 border-t border-[var(--ground-line)] py-7 text-[0.8125rem] text-[var(--ground-ink-faint)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {site.offices.map((o) => (
              <li key={o.city} className="flex items-center gap-1.5">
                <Flag
                  code={o.countryCode}
                  label={o.country}
                  className="h-3 w-auto"
                />
                {o.city}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
