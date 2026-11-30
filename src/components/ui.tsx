import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { site } from "@/lib/site";

export type Ground = "light" | "dark" | "sunken";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function Container({ children, className, narrow }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={cx("mx-auto w-full px-5 sm:px-8 lg:px-12", narrow ? "max-w-[52rem]" : "max-w-[78rem]", className)}>{children}</div>;
}

/** Background texture per ground: dark = grid + glow, sunken = hairline glow at the top edge */
function GroundDecor({ ground }: { ground: Ground }) {
  if (ground === "dark")
    return (
      <>
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[26rem] w-[50rem] max-w-full -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]" aria-hidden />
      </>
    );
  if (ground === "sunken")
    return <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/35 to-transparent" aria-hidden />;
  return null;
}

export function Section({
  ground,
  tight,
  children,
  className,
  narrow,
  ...rest
}: { ground: Ground; tight?: boolean; children: ReactNode; className?: string; narrow?: boolean } & Omit<ComponentProps<"section">, "children">) {
  return (
    <section
      data-ground={ground}
      className={cx("relative overflow-hidden", tight ? "py-[var(--spacing-section-tight)]" : "py-[var(--spacing-section)]", className)}
      {...rest}
    >
      <GroundDecor ground={ground} />
      <Container narrow={narrow} className="relative">
        {children}
      </Container>
    </section>
  );
}

export function Eyebrow({ children, className, dot }: { children: ReactNode; className?: string; tone?: "accent" | "muted" | "faint"; dot?: boolean }) {
  return (
    <p className={cx("eyebrow eyebrow-pill", className)}>
      {dot && <span className="size-1.5 animate-pulse-dot rounded-full bg-brand-400" aria-hidden />}
      {children}
    </p>
  );
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true" className={className}>
      <path d="M8.5 1L12.5 5L8.5 9M12 5H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronDown({ className }: { className?: string }) {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true" className={className}>
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition duration-[var(--duration-base)] ease-[var(--ease-out-quart)] disabled:pointer-events-none disabled:opacity-50";
export const btnVariant = {
  primary:
    "[background:var(--btn-bg)] text-[var(--btn-ink)] shadow-[var(--btn-shadow)] hover:[background:var(--btn-bg-hover)] hover:shadow-[var(--btn-shadow-hover)]",
  secondary: "border border-[var(--ground-line-strong)] bg-[var(--tint)] text-[var(--ground-ink)] backdrop-blur hover:border-[var(--ground-line-strong)] hover:bg-[var(--tint-strong)]",
};
const btnSize = { md: "h-11 px-5 text-[0.875rem]", lg: "h-13 px-7 text-[0.9375rem]" };

export function Button({
  href,
  variant = "primary",
  size = "lg",
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof btnVariant;
  size?: keyof typeof btnSize;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={cx(btnBase, btnVariant[variant], btnSize[size], className)}>
      {children}
      {variant === "primary" && <ArrowUpRight className="size-4" aria-hidden />}
    </Link>
  );
}

/** Technology tags as glass pills */
export function StackTags({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cx("flex flex-wrap gap-2", className)} aria-label="Technologies">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full border border-[var(--ground-line)] bg-[var(--tint)] px-3 py-1.5 font-mono text-[0.6875rem] tracking-wide text-[var(--ground-ink-muted)] transition-colors hover:border-brand-500/40 hover:text-[var(--ground-ink)]"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Page hero used on every inner page */
export function PageHero({
  eyebrow,
  title,
  lede,
  eyebrowHref,
  children,
  size = "xl",
}: {
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
  eyebrowHref?: string;
  children?: ReactNode;
  size?: "xl" | "display";
}) {
  return (
    <section data-ground="dark" className="relative overflow-hidden pb-[var(--spacing-section-tight)] pt-[calc(var(--spacing-section-tight)+1rem)]">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[32rem] w-[60rem] max-w-full -translate-x-1/2 rounded-full bg-brand-500/15 blur-[130px]" aria-hidden />
      <Container className="relative">
        {eyebrowHref ? (
          <nav aria-label="Breadcrumb">
            <Link className="eyebrow eyebrow-pill transition-colors hover:border-brand-500/60" href={eyebrowHref}>
              ← {eyebrow}
            </Link>
          </nav>
        ) : (
          <Eyebrow dot>{eyebrow}</Eyebrow>
        )}
        <h1 className={cx("mt-7 max-w-4xl text-[var(--ground-ink)]", size === "xl" ? "text-display-xl" : "text-display")}>{title}</h1>
        <p className="measure mt-7 text-lede text-[var(--ground-ink-muted)]">{lede}</p>
        {children}
      </Container>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--ground-line-strong)] to-transparent" aria-hidden />
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  lede,
  id,
  size = "display",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
  size?: "display" | "heading";
  className?: string;
}) {
  return (
    <div className={cx("reveal", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className={cx(eyebrow && "mt-6", size === "display" ? "text-display" : "text-heading", "text-[var(--ground-ink)]")}>
        {title}
      </h2>
      {lede && <p className="measure mt-5 text-lede text-[var(--ground-ink-muted)]">{lede}</p>}
    </div>
  );
}

export function FinalCta({
  title = "Let's Build Something Valuable",
  text = "Have a project, technology challenge or engineering requirement? Let’s talk about how Hegtavic can help.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section data-ground="light" aria-labelledby="final-cta-heading" className="relative py-[var(--spacing-section-tight)]">
      <Container>
        <div data-ground="night" className="reveal relative overflow-hidden rounded-[2rem] border border-brand-500/25 bg-gradient-to-br from-brand-600/30 via-[#1e2225] to-[#101214] px-6 py-16 text-center sm:px-16 sm:py-20">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
          <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[44rem] max-w-full -translate-x-1/2 rounded-full bg-brand-500/30 blur-[100px]" aria-hidden />
          <div className="relative mx-auto max-w-2xl">
            <h2 id="final-cta-heading" className="text-display text-[var(--ground-ink)]">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lede text-[var(--ground-ink-muted)]">{text}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/contact">LET&apos;S TALK</Button>
              <a href={`mailto:${site.email}`} className={cx(btnBase, btnVariant.secondary, "h-13 px-7 text-[0.9375rem]")}>
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Title + text pairs rendered as glass cards */
export function TermList({ items, cols = "sm:grid-cols-2", compact }: { items: readonly { title: string; text: string }[]; cols?: string; compact?: boolean }) {
  return (
    <dl className={cx("grid gap-4", cols)}>
      {items.map((it, i) => (
        <div
          key={it.title}
          className={cx(
            "card card-hover card-glow reveal overflow-hidden",
            compact ? "p-5" : "p-6 sm:p-7",
            cols === "sm:grid-cols-2" && items.length % 2 === 1 && i === items.length - 1 && "sm:col-span-2",
          )}
        >
          <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-[var(--accent-ink)]">{String(i + 1).padStart(2, "0")}</span>
          <dt className={cx("mt-3", compact ? "text-[1rem] font-semibold text-[var(--ground-ink)]" : "text-subheading text-[var(--ground-ink)]")}>{it.title}</dt>
          <dd className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">{it.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function BulletList({ items }: { items: readonly ReactNode[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-3 leading-relaxed text-[var(--ground-ink-muted)]">
          <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-[var(--accent-ink)]">
            <Check className="size-3.5" aria-hidden />
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
