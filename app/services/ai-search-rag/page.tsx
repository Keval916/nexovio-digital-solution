import type { Metadata } from "next";
import AiSearchRag from "@/src/views/services/AiSearchRag";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "AI Search & RAG Development | Grounded Knowledge AI | Nexovio",
  description:
    "Enterprise AI search and RAG development services connecting PDFs, wikis & SQL databases via hybrid vector retrieval with source citations and zero leaks.",
  keywords: [
    "AI search and RAG development",
    "enterprise RAG development",
    "retrieval augmented generation services",
    "vector database search",
    "private knowledge base AI",
    "citation-backed semantic search",
  ],
  path: "/services/ai-search-rag",
  ogImage: "/images/services/ai-chatbots/rag-knowledge-chatbot-card.jpg",
});

export default function Page() {
  return <AiSearchRag />;
}
