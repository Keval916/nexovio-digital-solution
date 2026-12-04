import type { Metadata } from "next";
import UiUxDesign from "@/src/views/services/UiUxDesign";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "UI/UX Design Services | SaaS Product & Figma Systems | Nexovio",
  description:
    "End-to-end UI/UX design services including UX research, wireframing, Figma interactive prototyping, and SaaS product design systems built for user retention.",
  keywords: [
    "UI/UX design services",
    "SaaS product design",
    "UX research",
    "Figma prototyping",
    "user interface design",
    "product design services",
    "UX design for web applications",
  ],
  path: "/services/ui-ux-design",
  ogImage: "/images/services/uiux-hero-designer.jpg",
});

export default function Page() {
  return <UiUxDesign />;
}
