import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms of Service",
  description: "The terms that govern use of the Hegtavic website. Any engagement between us is governed by a separate written agreement.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="Terms of Service"
      lede="These terms cover this website. Any engagement between us is governed by a separate written agreement."
      updated="22 November 2026"
      path="/terms"
      blocks={[
        {
          heading: "What these terms cover",
          body: ["These terms govern your use of this website. They do not govern any engagement between us — that is set out in a separate written agreement, and where the two differ, the agreement wins."],
        },
        {
          heading: "The content on this site",
          body: [
            "We describe our capabilities in good faith. Nothing here is an offer, a quotation, a warranty, or professional advice you should act on without talking to us about your particular situation.",
            "Where this site describes work we have done, it describes it accurately or not at all.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [`The Hegtavic name and logo are registered marks of ${site.legalName}. The text, diagrams and design of this site belong to us. You may read, quote and link to it; you may not present it as your own.`],
        },
        {
          heading: "Acceptable use",
          body: [
            {
              list: [
                "Do not use the forms to send unsolicited commercial messages.",
                "Do not attempt to gain unauthorised access to the site or any connected system.",
                "Do not submit anything unlawful, or anyone else’s personal data without their knowledge.",
              ],
            },
          ],
        },
        { heading: "Links to other sites", body: ["Where we link out, we do not control what is on the other end and are not responsible for it."] },
        {
          heading: "Liability",
          body: ["We try to keep this site accurate and available, but we provide it as it is. To the extent the law allows, we are not liable for loss arising from your use of it. Nothing here limits liability that cannot lawfully be limited."],
        },
        { heading: "Governing law", body: ["These terms are governed by the laws of Pakistan."] },
      ]}
    />
  );
}
