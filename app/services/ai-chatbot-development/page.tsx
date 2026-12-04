import type { Metadata } from "next";
import AiChatbotDevelopment from "@/src/views/services/AiChatbotDevelopment";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "AI Chatbot Development Services | Omnichannel Support | Nexovio",
  description:
    "Custom AI chatbot development for web chat, WhatsApp & helpdesks. Grounded in your knowledge base to answer support questions and qualify inbound leads.",
  keywords: [
    "AI chatbot development services",
    "custom AI chatbot development",
    "WhatsApp AI chatbot integration",
    "conversational AI support bot",
    "lead qualification chatbot",
    "RAG support assistant",
  ],
  path: "/services/ai-chatbot-development",
  ogImage: "/images/services/ai-chatbots/ai-chatbot-hero-interface.jpg",
});

export default function Page() {
  return <AiChatbotDevelopment />;
}
