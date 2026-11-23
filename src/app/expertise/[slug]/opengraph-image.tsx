import { ogSize, renderOg } from "@/lib/og";
import { expertise, getExpertise } from "@/lib/expertise";

export const alt = "Hegtavic expertise";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return expertise.map((e) => ({ slug: e.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getExpertise(slug);
  return renderOg({ eyebrow: "Expertise", title: e?.name ?? "Hegtavic" });
}
