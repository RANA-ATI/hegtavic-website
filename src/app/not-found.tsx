import type { Metadata } from "next";
import { Button, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Section ground="dark">
      <p className="eyebrow text-[var(--ground-accent-ink)]">404</p>
      <h1 className="mt-6 max-w-4xl text-display-xl text-[var(--ground-ink)]">This page does not exist.</h1>
      <p className="measure mt-7 text-lede text-[var(--ground-ink-muted)]">It may have moved, or the link may be wrong. Try one of these instead.</p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button href="/">Back to home</Button>
        <Button href="/expertise" variant="secondary">
          Explore our expertise
        </Button>
      </div>
    </Section>
  );
}
