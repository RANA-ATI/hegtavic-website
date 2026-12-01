"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitContact, type ContactState } from "./actions";
import { coreExpertise } from "@/lib/expertise";
import { btnBase, btnVariant } from "@/components/ui";

const initial: ContactState = { status: "idle" };
const input =
  "mt-2 h-12 w-full rounded-xl border border-[var(--ground-line)] bg-[var(--ground-raised)] px-4 text-base text-[var(--ground-ink)] transition-colors placeholder:text-[var(--ground-ink-faint)] sm:text-[0.9375rem] hover:border-[var(--ground-line-strong)] focus:border-brand-500/60 focus:outline-none focus:ring-2 focus:ring-brand-500/25 aria-[invalid=true]:border-red-500";
const label = "text-[0.9375rem] text-[var(--ground-ink)]";
const errCls = "mt-1.5 block text-[0.8125rem] text-red-700";

function Req() {
  return (
    <span className="text-[var(--ground-accent-ink)]" aria-hidden="true">
      {" "}
      *
    </span>
  );
}

const quickAreas = [
  "AI solution",
  "Custom software",
  "Dedicated team",
  "Something else",
];

/** compact = short home-page version: name, email, company, one-tap area chips and a short message */
export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [state, action, pending] = useActionState(submitContact, initial);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="card p-8 shadow-[0_30px_80px_-30px_rgba(108,189,77,.35)]"
      >
        <p className="eyebrow eyebrow-pill">Received</p>
        <h2 className="mt-4 text-heading text-[var(--ground-ink)]">
          Thank you — we have your message.
        </h2>
        <p className="measure mt-4 leading-relaxed text-[var(--ground-ink-muted)]">
          We read every enquiry properly and reply within two working days,
          usually to suggest a 30-minute call.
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
        <input
          id="f-name"
          name="name"
          required
          autoComplete="name"
          defaultValue={v.name}
          className={input}
          aria-invalid={!!e.name}
          aria-describedby={e.name ? "f-name-err" : undefined}
        />
        {e.name && (
          <span id="f-name-err" className={errCls}>
            {e.name}
          </span>
        )}
      </div>
      <div>
        <label htmlFor="f-email" className={label}>
          Work email
          <Req />
        </label>
        <input
          id="f-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={v.email}
          className={input}
          aria-invalid={!!e.email}
          aria-describedby={e.email ? "f-email-err" : undefined}
        />
        {e.email && (
          <span id="f-email-err" className={errCls}>
            {e.email}
          </span>
        )}
      </div>
      <div>
        <label htmlFor="f-company" className={label}>
          Company
        </label>
        <input
          id="f-company"
          name="company"
          autoComplete="organization"
          defaultValue={v.company}
          className={input}
        />
      </div>
      {!compact && (
        <div>
          <label htmlFor="f-country" className={label}>
            Country
          </label>
          <input
            id="f-country"
            name="country"
            autoComplete="country-name"
            defaultValue={v.country}
            className={input}
          />
        </div>
      )}
      {compact ? (
        <fieldset className="sm:col-span-2">
          <legend className={label}>What are you looking for?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {quickAreas.map((a) => (
              <label key={a} className="cursor-pointer">
                <input
                  type="radio"
                  name="area"
                  value={a}
                  defaultChecked={v.area === a}
                  className="peer sr-only"
                />
                <span className="inline-flex h-10 items-center rounded-full border border-[var(--ground-line-strong)] bg-[var(--tint)] px-4 text-[0.875rem] text-[var(--ground-ink-muted)] transition-colors hover:border-brand-500/50 hover:text-[var(--ground-ink)] peer-checked:border-brand-500 peer-checked:bg-brand-500/15 peer-checked:text-[var(--ground-ink)] peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500/60">
                  {a}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <>
          <div className="sm:col-span-2">
            <label htmlFor="f-area" className={label}>
              What do you need help with?
            </label>
            <select
              id="f-area"
              name="area"
              defaultValue={v.area ?? ""}
              className={input}
            >
              <option value="">Select an area</option>
              {coreExpertise.map((x) => (
                <option key={x.slug}>{x.name}</option>
              ))}
              <option>Something else</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="f-budget" className={label}>
              Indicative budget
            </label>
            <select
              id="f-budget"
              name="budget"
              defaultValue={v.budget ?? ""}
              className={input}
            >
              <option value="">Select a range</option>
              <option>Under $25,000</option>
              <option>$25,000 – $75,000</option>
              <option>$75,000 – $150,000</option>
              <option>Over $150,000</option>
              <option>Not sure yet</option>
            </select>
          </div>
        </>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className={label}>
          {compact
            ? "What are you trying to do? (optional)"
            : "Tell us about the project"}
        </label>
        <textarea
          id="f-message"
          name="message"
          rows={compact ? 3 : 6}
          defaultValue={v.message}
          className="mt-2 w-full rounded-xl border border-[var(--ground-line)] bg-[var(--ground-raised)] px-4 py-3 text-base leading-relaxed sm:text-[0.9375rem] text-[var(--ground-ink)] transition-colors hover:border-[var(--ground-line-strong)] focus:border-brand-500/60 focus:outline-none focus:ring-2 focus:ring-brand-500/25 aria-[invalid=true]:border-red-500"
          aria-invalid={!!e.message}
          aria-describedby={e.message ? "f-message-err" : undefined}
        />
        {e.message && (
          <span id="f-message-err" className={errCls}>
            {e.message}
          </span>
        )}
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
            className="mt-1 h-4 w-4 shrink-0 accent-brand-500"
            aria-invalid={!!e.consent}
            aria-describedby={e.consent ? "f-consent-err" : undefined}
          />
          <span>
            I have read the{" "}
            <Link
              className="text-[var(--ground-accent-ink)] underline underline-offset-4"
              href="/privacy"
            >
              privacy policy
            </Link>{" "}
            and understand how my enquiry will be handled.
          </span>
        </label>
        {e.consent && (
          <span id="f-consent-err" className={errCls}>
            {e.consent}
          </span>
        )}
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className={`${btnBase} ${btnVariant.primary} h-13 px-8 text-[0.9375rem] disabled:cursor-progress`}
        >
          {pending ? "SENDING…" : compact ? "START A CONVERSATION" : "LET'S TALK"}
        </button>
        {state.status === "error" && (
          <p role="alert" className="mt-4 text-[0.9375rem] text-red-700">
            {state.message ?? "Please check the highlighted fields."}
          </p>
        )}
      </div>
    </form>
  );
}
