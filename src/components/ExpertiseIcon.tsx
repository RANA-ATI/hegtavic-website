import { Brain, Cloud, CodeXml, Database, Megaphone, PenTool, ShoppingCart, Smartphone, Sparkles, Users, type LucideIcon } from "lucide-react";

const expertiseIcons: Record<string, LucideIcon> = {
  "ai-machine-learning": Brain,
  "generative-ai": Sparkles,
  "software-product-engineering": CodeXml,
  "data-engineering": Database,
  "cloud-modernization": Cloud,
  "dedicated-teams": Users,
  "digital-platforms": ShoppingCart,
  "mobile-app-development": Smartphone,
  "ui-ux-design": PenTool,
  "seo-digital-marketing": Megaphone,
};

export function ExpertiseIcon({ slug, className = "size-6" }: { slug: string; className?: string }) {
  const I = expertiseIcons[slug] ?? Sparkles;
  return <I className={className} aria-hidden />;
}
