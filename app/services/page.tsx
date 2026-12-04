import type { Metadata } from "next";
import Services from "@/src/views/services/Services";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Web Development, Design & AI Services | Nexovio",
  description:
    "Explore Nexovio's 8 core digital services and 6 AI engineering capabilities: custom web & e-commerce development, UI/UX, mobile apps, SEO, data ops, and RAG systems.",
  keywords: [
    "digital product engineering services",
    "custom web development services",
    "e-commerce website development",
    "UI/UX design services",
    "mobile app development services",
    "SEO and digital marketing services",
    "AI development company",
    "AI search and RAG development",
  ],
  path: "/services",
  ogImage: "/images/services/services-hero-team.jpg",
});

export default function Page() {
  return <Services />;
}
