"use server";

import { site } from "@/lib/site";

type Field = "name" | "email" | "message" | "consent";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<Field, string>>;
  values?: Record<string, string>;
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim().slice(0, 5000);

  // Honeypot: real people never fill the hidden "website" field.
  if (get("website")) return { status: "success" };

  const data = {
    name: get("name"),
    email: get("email"),
    company: get("company"),
    country: get("country"),
    area: get("area"),
    budget: get("budget"),
    message: get("message"),
    consent: get("consent"),
  };

  const errors: ContactState["errors"] = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = "Please enter a valid work email.";
  if (data.message && data.message.length < 10) errors.message = "A sentence or two about the project helps us reply usefully.";
  if (data.consent !== "on") errors.consent = "Please confirm you have read the privacy policy.";
  if (Object.keys(errors).length) return { status: "error", errors, values: data };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "hegtavic@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Hegtavic Website <onboarding@resend.dev>";

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY not set — submission logged instead of sent:", data);
      return { status: "success" };
    }
    return { status: "error", values: data, message: `The form is temporarily unavailable. Please email ${site.email} directly.` };
  }

  const rows = Object.entries(data)
    .filter(([k, v]) => v && k !== "consent")
    .map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:600;text-transform:capitalize;vertical-align:top">${k}</td><td style="padding:6px 12px">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New enquiry: ${data.name}${data.company ? ` (${data.company})` : ""}`,
        html: `<h2>New website enquiry</h2><table>${rows}</table>`,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error("[contact] send failed", err);
    return { status: "error", values: data, message: `Something went wrong sending your message. Please email ${site.email} directly.` };
  }

  return { status: "success" };
}
