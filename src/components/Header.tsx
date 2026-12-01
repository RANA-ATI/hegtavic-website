"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logoLight from "@/assets/hegtavic-logo.png";
import logoDark from "@/assets/hegtavic-logo-dark.png";
import { ArrowRight, ChevronDown, Container } from "./ui";
import { nav } from "@/lib/site";
import { coreExpertise } from "@/lib/expertise";
import { ExpertiseIcon } from "./ExpertiseIcon";

/** Nav link: plain text; a 1px underline grows from the left on hover; the current page keeps a green underline */
const underline =
  "relative after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-[var(--ground-ink)] after:transition-[width] after:duration-300 after:ease-[var(--ease-out-quart)] hover:after:w-full";
const linkCls = `${underline} py-1 text-[0.9375rem] text-[#3a3e41] transition-colors duration-200 hover:text-[var(--ground-ink)] aria-[current=page]:text-[var(--ground-ink)] aria-[current=page]:after:w-full aria-[current=page]:after:bg-brand-500`;
const pillSecondary =
  "inline-flex h-[38px] items-center justify-center rounded-full border border-[var(--ground-line-strong)] bg-[var(--ground-raised)] px-[18px] text-[0.875rem] font-medium text-[var(--ground-ink)] transition-colors duration-200 hover:border-[var(--ground-ink)]";
const pillPrimary =
  "group inline-flex h-[38px] items-center justify-center gap-2 rounded-full bg-graphite px-[18px] text-[0.875rem] font-medium text-white transition-colors duration-200 hover:bg-[#2b2f32]";

/** tone="light" = white lettering for dark backgrounds; default for the current dark theme; "dark" = dark lettering for light backgrounds */
export function Logo({ priority, tone = "dark" }: { priority?: boolean; tone?: "dark" | "light" }) {
  return (
    <Link aria-label="Hegtavic — home" className="inline-flex shrink-0 items-center" href="/">
      <Image src={tone === "light" ? logoLight : logoDark} alt="Hegtavic — Embrace Technology" className="h-auto w-[128px] min-[400px]:w-[140px] sm:w-[158px]" sizes="158px" priority={priority} />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLLIElement>(null);
  const hoverOpened = useRef(false);

  // Close menus on navigation
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    if (mobileOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <>
    <header data-ground="light" className="sticky top-0 z-50 border-b border-[var(--ground-line)] bg-white/90 backdrop-blur-[14px]">
      <Container className="lg:max-w-[85.5rem]">
        <div className="flex h-[72px] items-center justify-between gap-3 sm:gap-8">
          <Logo priority />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              <li>
                <Link className={linkCls} href="/" aria-current={pathname === "/" ? "page" : undefined}>
                  Home
                </Link>
              </li>
              <li
                className="relative"
                ref={menuRef}
                onMouseEnter={() => {
                  hoverOpened.current = true;
                  setMenuOpen(true);
                }}
                onMouseLeave={() => {
                  hoverOpened.current = false;
                  setMenuOpen(false);
                }}
              >
                <button
                  type="button"
                  aria-expanded={menuOpen}
                  aria-controls="expertise-menu"
                  onClick={() => {
                    // A click right after hover-open should keep the menu open; keyboard/touch toggles it.
                    if (hoverOpened.current) {
                      hoverOpened.current = false;
                      return;
                    }
                    setMenuOpen((v) => !v);
                  }}
                  className={`${underline} inline-flex items-center gap-1.5 py-1 text-[0.9375rem] transition-colors duration-200 hover:text-[var(--ground-ink)] ${
                    current("/expertise") ? "text-[var(--ground-ink)] after:w-full after:bg-brand-500" : "text-[#3a3e41]"
                  } ${menuOpen ? "text-[var(--ground-ink)] after:w-full" : ""}`}
                >
                  Services
                  <ChevronDown className={`transition-transform duration-[var(--duration-fast)] ${menuOpen ? "rotate-180" : ""}`} />
                </button>
                <div
                  id="expertise-menu"
                  hidden={!menuOpen}
                  className="absolute -left-4 top-full w-[36rem] pt-5 motion-safe:animate-[fadeIn_var(--duration-base)_var(--ease-out-quart)]"
                >
                  <div className="rounded-2xl border border-[var(--ground-line)] bg-[var(--ground-raised)] p-2 shadow-[0_30px_70px_-25px_rgba(15,21,18,.35),0_0_60px_-30px_rgba(108,189,77,.45)] backdrop-blur-xl">
                    <ul className="grid grid-cols-2 gap-1">
                      {coreExpertise.map((e) => (
                        <li key={e.slug}>
                          <Link
                            className="flex gap-3 rounded-xl p-3 transition-colors duration-[var(--duration-fast)] hover:bg-[var(--tint-strong)]"
                            href={`/expertise/${e.slug}`}
                            aria-current={current(`/expertise/${e.slug}`)}
                          >
                            <span className="icon-tile size-9 shrink-0 rounded-lg">
                              <ExpertiseIcon slug={e.slug} className="size-4" />
                            </span>
                            <span>
                              <span className="block text-[0.9375rem] font-medium text-[var(--ground-ink)]">{e.name}</span>
                              <span className="mt-1 block text-[0.8125rem] leading-snug text-[var(--ground-ink-muted)]">{e.menu}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      className="mt-1 flex items-center gap-2 rounded-xl border-t border-[var(--ground-line)] p-3 pt-4 text-[0.875rem] font-semibold text-[var(--accent-ink)] hover:bg-[var(--tint-strong)]"
                      href="/expertise"
                    >
                      All services
                      <ArrowRight />
                    </Link>
                  </div>
                </div>
              </li>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link className={linkCls} href={n.href} aria-current={current(n.href)}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <Link href="/contact" className={`${pillSecondary} hidden xl:inline-flex`}>
              Contact us
            </Link>
            <Link href="/contact#book-a-call" className={pillPrimary}>
              Book a call
              <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/contact#book-a-call"
              className="hidden h-9 items-center justify-center whitespace-nowrap rounded-full bg-graphite px-3.5 text-[0.8125rem] font-medium text-white transition-colors hover:bg-[#2b2f32] min-[350px]:inline-flex"
            >
              Book a call
            </Link>
            <button
              type="button"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--ground-ink)]"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
              {mobileOpen ? (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                  <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                  <path d="M3 6.5h16M3 15.5h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </Container>
    </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap this fixed panel inside the 72px bar */}
      {mobileOpen && (
        <div id="mobile-menu" data-ground="light" className="fixed inset-x-0 bottom-0 top-[73px] z-40 overflow-y-auto overscroll-contain bg-white lg:hidden">
          <Container className="py-8">
            <nav aria-label="Mobile">
              <Link
                className="mb-6 block border-b border-[var(--ground-line)] pb-4 text-subheading text-[var(--ground-ink)]"
                href="/"
                aria-current={pathname === "/" ? "page" : undefined}
              >
                Home
              </Link>
              <p className="eyebrow text-[var(--ground-ink-faint)]">Services</p>
              <ul className="mt-3">
                {coreExpertise.map((e) => (
                  <li key={e.slug}>
                    <Link className="block py-2.5 text-[1.0625rem] text-[var(--ground-ink-muted)] hover:text-[var(--ground-ink)]" href={`/expertise/${e.slug}`}>
                      {e.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link className="mt-1 inline-flex items-center gap-2 py-2.5 text-[0.9375rem] font-medium text-[var(--ground-accent-ink)]" href="/expertise">
                    All services <ArrowRight />
                  </Link>
                </li>
              </ul>
              <ul className="mt-6 border-t border-[var(--ground-line)] pt-4">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link className="block py-3 text-subheading text-[var(--ground-ink)]" href={n.href} aria-current={current(n.href)}>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <Link href="/contact#book-a-call" className={`${pillPrimary} h-12 w-full text-[0.9375rem]`}>
                  Book a call <ArrowRight />
                </Link>
                <Link href="/contact" className={`${pillSecondary} h-12 w-full text-[0.9375rem]`}>
                  Contact us
                </Link>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </>
  );
}
