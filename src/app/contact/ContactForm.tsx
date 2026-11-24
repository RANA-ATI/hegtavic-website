"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitContact, type ContactState } from "./actions";
import { coreExpertise } from "@/lib/expertise";
import { btnBase, btnVariant } from "@/components/ui";

const initial: ContactState = { status: "idle" };
const input =
  "mt-2 h-12 w-full rounded-xl border border-[var(--ground-line)] bg-[var(--ground-raised)] px-4 text-[0.9375rem] text-[var(--ground-ink)] transition-colors placeholder:text-[var(--ground-ink-faint)] hover:border-[var(--ground-line-strong)] focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/25 aria-[invalid=true]:border-red-500";
const label = "text-[0.9375rem] text-[var(--ground-ink)]";
const errCls = "mt-1.5 block text-[0.8125rem] text-red-400";

function Req() {
  return (
    <span className="text-[var(--ground-accent-ink)]" aria-hidden="true">
      {" "}*
    </span>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);

  if (state.status === "success") {
    return (
      <div role="status" className="card p-8 shadow-[0_30px_80px_-30px_rgba(108,189,77,.35)]">
        <p className="eyebrow eyebrow-pill">Received</p>
        <h2 className="mt-4 text-heading text-[var(--ground-ink)]">Thank you — we have your message.</h2>
        <p className="measure mt-4 leading-relaxed text-[var(--ground-ink-muted)]">
          We read every enquiry properly and reply within two working days, usually to suggest a 30-minute call.
        </p>
      </div>
    );
  }

  const e = state.errors ?? {};
  const v = state.values ?? {};

  return (
    <form action={action} noValidate className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="f-name" className={label}>
          Name
          <Req />
        </label>
        <input id="f-name" name="name" required autoComplete="name" defaultValue={v.name} className={input} aria-invalid={!!e.name} aria-describedby={e.name ? "f-name-err" : undefined} />
        {e.name && <span id="f-name-err" className={errCls}>{e.name}</span>}
      </div>
      <div>
        <label htmlFor="f-email" className={label}>
          Work email
          <Req />
        </label>
        <input id="f-email" name="email" type="email" required autoComplete="email" defaultValue={v.email} className={input} aria-invalid={!!e.email} aria-describedby={e.email ? "f-email-err" : undefined} />
        {e.email && <span id="f-email-err" className={errCls}>{e.email}</span>}
      </div>
      <div>
        <label htmlFor="f-company" className={label}>Company</label>
        <input id="f-company" name="company" autoComplete="organization" defaultValue={v.company} className={input} />
      </div>
      <div>
        <label htmlFor="f-country" className={label}>Country</label>
        <input id="f-country" name="country" autoComplete="country-name" defaultValue={v.country} className={input} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-area" className={label}>What do you need help with?</label>
        <select id="f-area" name="area" defaultValue={v.area ?? ""} className={input}>
          <option value="">Select an area</option>
          {coreExpertise.map((x) => (
            <option key={x.slug}>{x.name}</option>
          ))}
          <option>Something else</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-budget" className={label}>Indicative budget</label>
        <select id="f-budget" name="budget" defaultValue={v.budget ?? ""} className={input}>
          <option value="">Select a range</option>
          <option>Under $25,000</option>
          <option>$25,000 – $75,000</option>
          <option>$75,000 – $150,000</option>
          <option>Over $150,000</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className={label}>Tell us about the project</label>
        <textarea
          id="f-message"
          name="message"
          rows={6}
          defaultValue={v.message}
          className="mt-2 w-full rounded-xl border border-[var(--ground-line)] bg-[var(--ground-raised)] px-4 py-3 text-[0.9375rem] leading-relaxed text-[var(--ground-ink)] transition-colors hover:border-[var(--ground-line-strong)] focus:border-teal-400/60 focus:outline-none focus:ring-2 focus:ring-teal-400/25 aria-[invalid=true]:border-red-500"
          aria-invalid={!!e.message}
          aria-describedby={e.message ? "f-message-err" : undefined}
        />
        {e.message && <span id="f-message-err" className={errCls}>{e.message}</span>}
      </div>
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="sm:col-span-2">
        <label className="flex gap-3 text-[0.9375rem] leading-relaxed text-[var(--ground-ink-muted)]">
          <input
            type="checkbox"
            name="consent"
            required
            defaultChecked={v.consent === "on"}
            className="mt-1 h-4 w-4 shrink-0 accent-teal-400"
            aria-invalid={!!e.consent}
            aria-describedby={e.consent ? "f-consent-err" : undefined}
          />
          <span>
            I have read the{" "}
            <Link className="text-[var(--ground-accent-ink)] underline underline-offset-4" href="/privacy">
              privacy policy
            </Link>{" "}
            and understand how my enquiry will be handled.
          </span>
        </label>
        {e.consent && <span id="f-consent-err" className={errCls}>{e.consent}</span>}
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className={`${btnBase} ${btnVariant.primary} h-13 px-8 text-[0.9375rem] disabled:cursor-progress`}
        >
          {pending ? "SENDING…" : "LET'S TALK"}
        </button>
        {state.status === "error" && (
          <p role="alert" className="mt-4 text-[0.9375rem] text-red-400">
            {state.message ?? "Please check the highlighted fields."}
          </p>
        )}
      </div>
    </form>
  );
}
