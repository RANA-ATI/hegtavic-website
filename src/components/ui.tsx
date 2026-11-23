import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type Ground = "light" | "dark" | "sunken";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function Container({ children, className, narrow }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={cx("mx-auto w-full px-6 sm:px-8 lg:px-12", narrow ? "max-w-[52rem]" : "max-w-[77.5rem]", className)}>{children}</div>;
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
      className={cx("relative", tight ? "py-[var(--spacing-section-tight)]" : "py-[var(--spacing-section)]", className)}
      {...rest}
    >
      <Container narrow={narrow}>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className, tone = "accent" }: { children: ReactNode; className?: string; tone?: "accent" | "muted" | "faint" }) {
  const color = tone === "accent" ? "text-[var(--ground-accent-ink)]" : tone === "muted" ? "text-[var(--ground-ink-muted)]" : "text-[var(--ground-ink-faint)]";
  return <p className={cx("eyebrow", color, className)}>{children}</p>;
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

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] disabled:pointer-events-none disabled:opacity-50";
const btnVariant = {
  primary: "bg-brand-green text-graphite hover:bg-green-bright active:bg-brand-green shadow-[0_1px_0_0_rgba(0,0,0,0.06)]",
  secondary: "bg-transparent text-[var(--ground-ink)] border border-[var(--ground-line-strong)] hover:border-[var(--ground-ink)] hover:bg-[var(--ground-raised)]",
};
const btnSize = { md: "h-11 px-5 text-[0.9375rem]", lg: "h-13 px-7 text-base" };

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
    </Link>
  );
}

/** Small mono technology tags */
export function StackTags({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cx("flex flex-wrap gap-2", className)} aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="rounded-sm border border-[var(--ground-line)] px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-[var(--ground-ink-muted)]">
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
    <Section ground="dark" tight>
      {eyebrowHref ? (
        <nav aria-label="Breadcrumb">
          <Link className="eyebrow text-[var(--ground-accent-ink)] underline-offset-4 hover:underline" href={eyebrowHref}>
            {eyebrow}
          </Link>
        </nav>
      ) : (
        <Eyebrow>{eyebrow}</Eyebrow>
      )}
      <h1 className={cx("mt-6 max-w-4xl text-[var(--ground-ink)]", size === "xl" ? "text-display-xl" : "text-display")}>{title}</h1>
      <p className="measure mt-7 text-lede text-[var(--ground-ink-muted)]">{lede}</p>
      {children}
    </Section>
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
    <div className={className}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 id={id} className={cx(eyebrow && "mt-5", size === "display" ? "text-display" : "text-heading", "text-[var(--ground-ink)]")}>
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
    <Section ground="sunken" aria-labelledby="final-cta-heading">
      <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="final-cta-heading" className="text-display text-[var(--ground-ink)]">
            {title}
          </h2>
          <p className="measure mt-5 text-lede text-[var(--ground-ink-muted)]">{text}</p>
        </div>
        <Button href="/contact" className="shrink-0">
          LET&apos;S TALK
        </Button>
      </div>
    </Section>
  );
}

export function TermList({ items, cols = "sm:grid-cols-2", compact }: { items: readonly { title: string; text: string }[]; cols?: string; compact?: boolean }) {
  return (
    <dl className={cx("grid gap-x-10", compact ? "gap-y-7" : "gap-y-9", cols)}>
      {items.map((it) => (
        <div key={it.title} className={cx("border-t border-[var(--ground-line)]", compact ? "pt-4" : "pt-5")}>
          <dt className={compact ? "text-[1rem] font-medium text-[var(--ground-ink)]" : "text-subheading text-[var(--ground-ink)]"}>{it.title}</dt>
          <dd className={cx(compact ? "mt-2" : "mt-2.5", "text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]")}>{it.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function BulletList({ items }: { items: readonly ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((it, i) => (
        <li
          key={i}
          className="relative pl-6 leading-relaxed text-[var(--ground-ink-muted)] before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--ground-accent-ink)]"
        >
          {it}
        </li>
      ))}
    </ul>
  );
}
