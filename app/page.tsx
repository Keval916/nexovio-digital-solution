import React from "react";
import Home from "@/src/views/Home";
import { generatePageMetadata } from "@/src/lib/seo";
import { getStoredBlogArticlesAsync } from "@/src/lib/blog-storage";
import { getWebPageSpeakableSchema } from "@/src/lib/schema";
import type { BlogArticle } from "@/src/data/blog";

export const revalidate = 60;

export const metadata = generatePageMetadata({
  title: "Custom Web Development Company | Web, App & AI | Nexovio",
  description:
    "Nexovio is a custom web development company building scalable websites, SaaS web apps, AI automation workflows, UI/UX design systems, and SEO growth platforms.",
  keywords: [
    "custom web development company",
    "custom web application development",
    "AI automation solutions",
    "website design services",
    "digital product development",
    "SEO and digital growth",
    "mobile app development",
    "e-commerce website development",
    "data entry outsourcing services",
  ],
  path: "/",
});

export default async function Page() {
  let articles: BlogArticle[] = [];
  try {
    articles = await getStoredBlogArticlesAsync();
  } catch (err) {
    console.warn("[app/page.tsx] Stored articles lookup fallback:", err);
  }

  const speakableSchema = getWebPageSpeakableSchema(
    "Custom Web Development Company for Web Apps & AI Automation",
    "Nexovio Digital Solutions builds custom websites, SaaS web applications, e-commerce stores, UI/UX systems, mobile apps, technical SEO, data operations, and production AI/RAG software.",
    "/"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <Home initialArticles={articles} />
    </>
  );
}
