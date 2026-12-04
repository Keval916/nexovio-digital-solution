import type { Metadata } from "next";
import AiAgentDevelopment from "@/src/views/services/AiAgentDevelopment";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "AI Agent Development Services | Autonomous Workflows | Nexovio",
  description:
    "Custom AI agent development services building tool-calling autonomous workers that plan multi-step tasks, sync CRM/ERP APIs, and escalate safely.",
  keywords: [
    "AI agent development services",
    "autonomous AI agents",
    "multi-agent orchestration",
    "tool-calling AI systems",
    "agentic workflow engineering",
    "AI operational assistants",
  ],
  path: "/services/ai-agent-development",
  ogImage: "/images/services/ai-agents/ai-agent-hero-orchestration.jpg",
});

export default function Page() {
  return <AiAgentDevelopment />;
}
