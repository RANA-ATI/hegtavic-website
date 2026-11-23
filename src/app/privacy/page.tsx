import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "What Hegtavic collects through this website, why we collect it, who processes it with us, and the rights you have over your data — including deletion.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy Policy"
      lede="What we collect through this website, why we collect it, and what you can ask us to do about it."
      updated="22 November 2026"
      path="/privacy"
      blocks={[
        {
          heading: "Who we are",
          body: [
            `${site.legalName} is a technology and engineering services company. This policy covers this website only — not any system we build or operate for a client, where the client is the data controller and their own policy applies.`,
          ],
        },
        {
          heading: "What we collect",
          body: [
            "We collect only what you send us. There is no advertising network on this site, no cross-site tracking, and no profiling.",
            {
              list: [
                "Enquiry form — your name, work email, and optionally company, country, the area you need help with, an indicative budget, and whatever you write in the message field.",
                "Job applications — your CV and anything else you choose to send with it.",
                "Email — if you write to us directly, we hold that correspondence.",
                "Server logs — your IP address and browser user-agent are processed briefly by our hosting provider to serve the page and to block abuse. We do not use them to identify you.",
              ],
            },
          ],
        },
        {
          heading: "Why we collect it, and on what basis",
          body: [
            "We do not sell personal data, we do not share it with advertisers, and we do not use it to train models.",
            {
              list: [
                "To answer your enquiry. Lawful basis: legitimate interest in responding to someone who asked us to, and steps taken at your request prior to entering a contract.",
                "To assess a job application. Lawful basis: steps taken at your request prior to entering a contract.",
                "To keep the site available and secure. Lawful basis: legitimate interest in operating the service.",
              ],
            },
          ],
        },
        {
          heading: "Cookies",
          body: [
            "This site sets no cookies of its own and uses no analytics or advertising cookies. That is why you are not being asked to consent to any — there is nothing to consent to.",
          ],
        },
        {
          heading: "Who processes it with us",
          body: [
            "We use a small number of providers, each doing one job. They act on our instructions and may not use your data for their own purposes.",
            { list: ["Vercel — hosting and content delivery.", "Resend — delivering form submissions to our inbox.", "Our email provider — holding the resulting correspondence."] },
          ],
        },
        {
          heading: "Where your data goes",
          body: [
            "We are based in Pakistan and our team reads enquiries there. Our providers operate internationally, so if you contact us from the UK, the EU, the United States or elsewhere, your data will be transferred outside your own country.",
            "Pakistan has not been granted an adequacy decision by the UK or the EU. Transfers therefore rely on appropriate safeguards and, for a direct enquiry you choose to send us, on the transfer being necessary to take the steps you asked for.",
          ],
        },
        {
          heading: "How long we keep it",
          body: [
            "Enquiries are kept while we are in contact and for a period afterwards so we can pick up a conversation you may return to. Job applications are kept for the duration of the recruitment process.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            "Depending on where you live, you may have the right to ask for a copy of the data we hold about you, to have it corrected or deleted, to object to or restrict how we use it, and to receive it in a portable form. If you are in the UK or EU you may also complain to your data protection authority. If you are in California you may ask what we have collected and ask us to delete it; we do not sell personal information.",
            `To exercise any of these, email ${site.email}. We will not charge you and we will not ask you to justify the request.`,
          ],
        },
        {
          heading: "Changes",
          body: ["If this policy changes materially we will update the date at the top of the page."],
        },
      ]}
    />
  );
}
