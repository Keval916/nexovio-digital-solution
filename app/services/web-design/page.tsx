import type { Metadata } from "next";
import WebDesign from "@/src/views/services/WebDesign";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Website Design Services | Conversion-Focused Redesign | Nexovio",
  description:
    "Strategic website design services focused on conversion architecture, mobile responsiveness, trust hierarchy, and corporate redesigns built to generate leads.",
  keywords: [
    "website design services",
    "business website design",
    "responsive website design",
    "conversion-focused web design",
    "website redesign services",
    "corporate website design",
  ],
  path: "/services/web-design",
  ogImage: "/images/services/web-design/web-design-hero-workspace.jpg",
});

export default function Page() {
  return <WebDesign />;
}
