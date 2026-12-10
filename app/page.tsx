import React from "react";
import Home from "@/src/views/Home";
import { generatePageMetadata } from "@/src/lib/seo";
import { getStoredBlogArticlesAsync } from "@/src/lib/blog-storage";
import { getWebPageSpeakableSchema } from "@/src/lib/schema";
import type { BlogArticle } from "@/src/data/blog";

export const revalidate = 60;

export const metadata = generatePageMetadata({
  title: "Web Development & AI Automation Services | Nexovio",
  description:
    "Hire Nexovio for website design, e-commerce, web apps and AI follow-up automation. We also build client projects under your agency brand.",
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
    "Websites and AI Automation That Help You Turn Enquiries Into Customers",
    "We design websites and online stores that make it easier to enquire, book or buy. We also connect chat, forms and your CRM so your team can respond and follow up faster.",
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
