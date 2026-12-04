import type { Metadata } from "next";
import AiDevelopment from "@/src/views/services/AiDevelopment";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "AI Development Services | Custom Enterprise Solutions | Nexovio",
  description:
    "Custom AI development services delivering domain-tuned machine learning models, private API orchestration, OCR pipelines, and production AI architecture.",
  keywords: [
    "custom AI development services",
    "AI development company",
    "enterprise AI engineering",
    "machine learning model integration",
    "computer vision and OCR",
    "production AI architecture",
  ],
  path: "/services/ai-development",
  ogImage: "/images/services/ai-development/hero-ai-development.webp",
});

export default function Page() {
  return <AiDevelopment />;
}
