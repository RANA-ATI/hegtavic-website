import Image from "next/image";
import { Brain, Cloud, CodeXml, Database } from "lucide-react";
import circleLogo from "@/assets/hegtavic-logo-circle.png";

const rings = [
  { r: 140, dots: 10, size: 5 },
  { r: 205, dots: 16, size: 4 },
  { r: 270, dots: 24, size: 3 },
];

const chips = [
  { icon: Brain, label: "AI & Machine Learning", sub: "Models · Agents · Automation", pos: "left-[0%] top-[12%]", delay: "0s" },
  { icon: CodeXml, label: "Software Engineering", sub: "Products · Platforms · APIs", pos: "right-[-2%] top-[28%]", delay: "1.2s" },
  { icon: Database, label: "Data Engineering", sub: "Pipelines · Analytics", pos: "left-[4%] bottom-[16%]", delay: "2.4s" },
  { icon: Cloud, label: "Cloud & Modernization", sub: "AWS · Azure · GCP", pos: "right-[4%] bottom-[6%]", delay: "3.6s" },
];

/** Decorative orbit inspired by the dotted arc in the Hegtavic mark. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto hidden aspect-square w-full max-w-[560px] md:block" aria-hidden>
      <div className="absolute inset-[18%] rounded-full bg-brand-500/20 blur-[90px]" />
      <svg viewBox="-300 -300 600 600" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="hero-ring" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#6cbd4d" stopOpacity=".65" />
            <stop offset="1" stopColor="#16181a" stopOpacity="0" />
          </linearGradient>
        </defs>
        {rings.map((ring, ri) => (
          <g
            key={ri}
            className="animate-spin-slow"
            style={{ transformBox: "fill-box", transformOrigin: "center", animationDirection: ri % 2 ? "reverse" : "normal" }}
          >
            <circle r={ring.r} fill="none" stroke="url(#hero-ring)" strokeWidth="1" strokeDasharray="2 6" />
            {Array.from({ length: ring.dots }).map((_, i) => {
              const a = (i / ring.dots) * Math.PI * 2;
              const green = (i + ri) % 2 === 0;
              return (
                <circle
                  key={i}
                  cx={(Math.cos(a) * ring.r).toFixed(2)}
                  cy={(Math.sin(a) * ring.r).toFixed(2)}
                  r={ring.size * (green ? 1.35 : 1.2)}
                  fill={green ? "#6cbd4d" : "#16181a"}
                  opacity={green ? 1 : 0.85}
                />
              );
            })}
          </g>
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 h-[40%] w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_24px_60px_-20px_rgba(63,117,41,.45)]">
        <Image src={circleLogo} alt="" className="h-full w-full" priority sizes="(min-width: 1024px) 250px, 45vw" />
      </div>

      {chips.map(({ icon: I, label, sub, pos, delay }) => (
        <div
          key={label}
          className={`absolute ${pos} hidden animate-float items-center gap-3 rounded-2xl border border-[var(--ground-line)] bg-[var(--glass)] px-4 py-3 shadow-[0_18px_40px_-20px_rgba(11,22,32,.3)] backdrop-blur-md sm:flex`}
          style={{ animationDelay: delay }}
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--pill-bg)] text-[var(--accent-ink)]">
            <I className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-[var(--ground-ink)]">{label}</span>
            <span className="block text-xs text-[var(--ground-ink-muted)]">{sub}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
