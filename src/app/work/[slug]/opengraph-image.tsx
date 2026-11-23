import { ogSize, renderOg } from "@/lib/og";
import { caseStudies, getCaseStudy } from "@/lib/work";

export const alt = "Hegtavic case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  return renderOg({ eyebrow: c ? `Case study · ${c.industry}` : "Case study", title: c?.title ?? "Hegtavic" });
}
