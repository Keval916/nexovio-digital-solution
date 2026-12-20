"use client";

import React from "react";
import Link from "next/link";
import { FaqSection } from "@/components/sections/FaqSection";
import { FreeAuditSection } from "@/src/components/sections/FreeAuditSection";
import {
  ScrollProgressRibbon,
} from "@/src/components/home/MotionPrimitives";
import {
  HeroEditorialSection,
  StickyScrollSlideShowcase,
  FullBleedHumanBanner,
  ServiceBentoMatrix,
} from "@/src/components/home/HomeScrollShowcase";
import {
  StickyMethodologyShowcase,
  CaseStudiesVisualStage,
  HumanVoicesAndPartnershipSection,
  EditorialInsightsGrid,
  FeaturedArticleItem,
} from "@/src/components/home/HomeScrollProcessAndWork";

export type { FeaturedArticleItem };

export const FEATURED_ARTICLES_FALLBACK: FeaturedArticleItem[] = [
  {
    slug: "customer-self-service-portal-business-guide",
    title: "Customer Self-Service Portal: The Complete Business Guide & Architecture",
    category: "Web Development",
    readTime: "11 min read",
    excerpt:
      "Learn how a custom customer self-service portal reduces support tickets, improves customer experience, and integrates cleanly with your CRM and ERP.",
    featuredImage: "/images/blog/custom-web-development-vs-website-builders.webp",
    isNew: false,
    isFeatured: true,
  },
  {
    slug: "ai-automation-for-business",
    title: "How AI Automation Can Reduce Repetitive Work for Growing Businesses",
    category: "AI & Automation",
    readTime: "13 min read",
    excerpt:
      "Practical AI workflow automation strategies to eliminate manual work, accelerate operations, and scale without bloating team headcount.",
    featuredImage: "/images/blog/ai-automation-repetitive-work-growing-businesses.webp",
    isNew: false,
    isFeatured: true,
  },
  {
    slug: "technical-seo-checklist-for-modern-websites",
    title: "The Comprehensive Technical SEO Checklist for Modern Web Platforms",
    category: "SEO",
    readTime: "9 min read",
    excerpt:
      "An actionable engineering checklist covering crawlability, canonicalization, JSON-LD entity graphs, Core Web Vitals, and Search Console verification.",
    featuredImage: "/images/blog/technical-seo-checklist-for-modern-websites.webp",
    isNew: false,
    isFeatured: false,
  },
];

const ARTICLE_TOPIC_PRIORITY = [
  { term: "portal", weight: 22 },
  { term: "self-service", weight: 22 },
  { term: "ai", weight: 20 },
  { term: "automation", weight: 20 },
  { term: "ecommerce", weight: 18 },
  { term: "core web vitals", weight: 16 },
  { term: "seo", weight: 16 },
  { term: "architecture", weight: 15 },
];

export function prepareFeaturedArticles(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  articles?: any[]
): FeaturedArticleItem[] {
  if (!articles || !Array.isArray(articles) || articles.length === 0) {
    return FEATURED_ARTICLES_FALLBACK;
  }

  const now = Date.now();
  const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

  const validArticles = articles.filter((a) => !a.noIndex && a.slug && a.title);
  if (validArticles.length === 0) {
    return FEATURED_ARTICLES_FALLBACK;
  }

  const scored = validArticles.map((art) => {
    let score = 0;
    const pubDate = art.publishedAt ? new Date(art.publishedAt).getTime() : 0;
    const isNew = Boolean(
      pubDate && !Number.isNaN(pubDate) && now - pubDate < THIRTY_DAYS_MS
    );

    if (isNew) score += 100;
    if (art.isFeatured) score += 60;
    if (typeof art.sitemapPriority === "number") {
      score += art.sitemapPriority * 40;
    }

    const titleLower = String(art.title || "").toLowerCase();
    for (const kw of ARTICLE_TOPIC_PRIORITY) {
      if (titleLower.includes(kw.term)) {
        score += kw.weight;
      }
    }

    score += pubDate / 1e13;

    const item: FeaturedArticleItem = {
      slug: art.slug,
      title: art.title,
      category: art.category || "Engineering",
      readTime: art.readingTime || "8 min read",
      excerpt: art.excerpt || "",
      featuredImage: art.featuredImage,
      publishedAt: art.publishedAt,
      sitemapPriority: art.sitemapPriority,
      isNew,
      isFeatured: Boolean(art.isFeatured),
    };

    return { item, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const result: FeaturedArticleItem[] = [];
  const seenSlugs = new Set<string>();

  for (const { item } of scored) {
    if (!seenSlugs.has(item.slug)) {
      seenSlugs.add(item.slug);
      result.push(item);
      if (result.length === 3) break;
    }
  }

  if (result.length < 3) {
    for (const fb of FEATURED_ARTICLES_FALLBACK) {
      if (!seenSlugs.has(fb.slug)) {
        seenSlugs.add(fb.slug);
        result.push(fb);
        if (result.length === 3) break;
      }
    }
  }

  return result.slice(0, 3);
}

// =========================================================================
// MAIN COMPLETELY REDESIGNED HOMEPAGE (SCROLL-STICKY + HUMAN PHOTOGRAPHY)
// =========================================================================
export default function Homepage({
  initialArticles,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialArticles?: any[];
}) {
  const featuredArticles = prepareFeaturedArticles(initialArticles);

  return (
    <>
      <ScrollProgressRibbon />

      {/* 01. Editorial Split Hero + AEO Spec Strip + Capabilities Marquee */}
      <HeroEditorialSection />

      <section aria-labelledby="project-goal" className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <h2 id="project-goal" className="text-2xl font-bold tracking-tight sm:text-3xl">What would you like to improve?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["/services/web-development", "Build a website or web app", "Plan a new site, customer portal or digital product."],
            ["#free-audit", "Get more website enquiries", "Request a free review of what might be stopping visitors from contacting you."],
            ["/services/ecommerce-development", "Sell products online", "Make it easier to find products and complete checkout."],
            ["/services/ai-chatbot-development", "Answer customer questions", "Explore chat assistants that can pass complex enquiries to your team."],
            ["/services/ai-automation-solutions", "Automate lead follow-up", "Connect forms, customer records and follow-up tasks."],
            ["/agency-partnership", "Outsource a client project", "Hire Nexovio to design and develop under your agency brand."],
          ].map(([href, title, detail]) => (
            <Link key={href} href={href} className="rounded-2xl border border-border-subtle p-5 hover:border-brand-cyan focus-visible:ring-2 focus-visible:ring-brand-cyan">
              <h3 className="font-bold">{title} <span aria-hidden="true">→</span></h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{detail}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 02. On-Scroll Sticky Realistic Human Photo Frame + 6 Slide-Change Disciplines */}
      <StickyScrollSlideShowcase />

      {/* 03. Full-Bleed Edge-to-Edge Studio Team Parallax Image Banner */}
      <FullBleedHumanBanner />

      {/* 04. Interactive 14-Service Studio Directory Matrix (8 Core + 6 AI) */}
      <ServiceBentoMatrix />


      {/* 06. Opposite-Column On-Scroll Sticky Process Timeline (4 Stages) */}
      <StickyMethodologyShowcase />

      {/* 07. Interactive Human Studio Featured Case Studies & Outcomes */}
      <CaseStudiesVisualStage />

      {/* 08. Authentic Client Founder Voices + Engagement & White-Label Agency Panel */}
      <HumanVoicesAndPartnershipSection />

      {/* 09. Asymmetric Editorial Insights Grid */}
      <EditorialInsightsGrid articles={featuredArticles} />

      {/* 10. Free Website & Core Web Vitals Audit Studio Section */}
      <FreeAuditSection />

      {/* 11. Frequently Asked Questions (Renders FAQPage JSON-LD) */}
      <FaqSection
        variant="white"
        badge="FAQ"
        title="Frequently Asked"
        highlightText="Questions"
        description="Clear answers on custom web development, AI search & automation, delivery sprints, code ownership, and ongoing support."
      />
    </>
  );
}
