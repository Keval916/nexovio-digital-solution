import type { Metadata } from "next";
import GraphicDesign from "@/src/views/services/GraphicDesign";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Graphic Design Services | Brand Identity & Marketing | Nexovio",
  description:
    "Consistent graphic design services covering visual brand identity, logo systems, pitch decks, social campaign creative, and high-impact marketing assets.",
  keywords: [
    "graphic design services",
    "brand identity design",
    "business logo and guidelines",
    "pitch deck design",
    "marketing collateral design",
    "digital creative services",
  ],
  path: "/services/graphic-design",
  ogImage: "/images/services/graphic-design/graphic-hero-designer.jpg",
});

export default function Page() {
  return <GraphicDesign />;
}
