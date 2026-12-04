import type { Metadata } from "next";
import AiAutomationSolutions from "@/src/views/services/AiAutomationSolutions";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "AI Automation Solutions | Business Workflow Speedup | Nexovio",
  description:
    "End-to-end AI automation solutions eliminating repetitive manual operations across invoice parsing, lead routing, ticket triage, and CRM synchronization.",
  keywords: [
    "AI automation solutions",
    "AI workflow automation",
    "business process automation",
    "document parsing automation",
    "CRM and ERP AI automation",
    "intelligent operations workflows",
  ],
  path: "/services/ai-automation-solutions",
  ogImage: "/images/services/ai-automation/ai-automation-hero-orchestration.jpg",
});

export default function Page() {
  return <AiAutomationSolutions />;
}
