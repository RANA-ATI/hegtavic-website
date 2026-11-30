import { AU, GB, PK } from "country-flag-icons/react/3x2";

const flags = { AU, GB, PK } as const;

/** Small rectangular country flag (SVG — renders the same on every OS, unlike emoji flags) */
export function Flag({ code, label, className = "h-3.5 w-auto" }: { code: string; label: string; className?: string }) {
  const F = flags[code as keyof typeof flags];
  if (!F) return null;
  return <F title={label} className={`${className} shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,.12)]`} />;
}
