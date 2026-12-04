import type { Metadata } from "next";
import GenerativeAiDevelopment from "@/src/views/services/GenerativeAiDevelopment";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Generative AI Development Services | Custom LLM Apps | Nexovio",
  description:
    "Generative AI development services for custom LLM copilots, domain-tuned content pipelines, prompt evaluation harnesses, and safe enterprise deployment.",
  keywords: [
    "generative AI development services",
    "custom LLM application development",
    "enterprise generative AI",
    "AI copilot engineering",
    "fine-tuned AI workflows",
    "LLM guardrail engineering",
  ],
  path: "/services/generative-ai-development",
  ogImage: "/images/services/generative-ai/generative-ai-development-services.jpg",
});

export default function Page() {
  return <GenerativeAiDevelopment />;
}
