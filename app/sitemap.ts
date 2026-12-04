import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { ROUTES, EXCLUDED_FROM_SITEMAP } from "@/src/lib/routes";
import { CASE_STUDIES } from "@/src/data/case-studies";
import { SITE_URL } from "@/src/lib/seo";
import { getStoredBlogArticlesAsync } from "@/src/lib/blog-storage";

// Cache sitemap for 12 hours so Googlebot gets reliable lastmod dates without server load
export const revalidate = 43200;

/**
 * Per-route material update dates (derived from git history & content edits).
 * Unchanged pages preserve their distinct historical timestamp; only routes whose
 * underlying files or case-study records change receive an updated date.
 */
const VERIFIED_ROUTE_DATES: Record<string, string> = {
  "/": "2026-12-04T00:00:00.000Z",
  "/about": "2026-12-04T00:00:00.000Z",
  "/agency-partnership": "2026-12-04T00:00:00.000Z",
  "/contact": "2026-12-04T00:00:00.000Z",
  "/pricing": "2026-12-04T00:00:00.000Z",
  "/schedule-a-call": "2026-12-04T00:00:00.000Z",
  "/privacy-policy": "2026-12-04T00:00:00.000Z",
  "/terms-and-conditions": "2026-12-04T00:00:00.000Z",
  "/services": "2026-12-04T00:00:00.000Z",
  "/services/web-development": "2026-12-04T00:00:00.000Z",
  "/services/ecommerce-development": "2026-12-04T00:00:00.000Z",
  "/services/web-design": "2026-12-04T00:00:00.000Z",
  "/services/ui-ux-design": "2026-12-04T00:00:00.000Z",
  "/services/mobile-app-development": "2026-12-04T00:00:00.000Z",
  "/services/seo-digital-marketing": "2026-12-04T00:00:00.000Z",
  "/services/graphic-design": "2026-12-04T00:00:00.000Z",
  "/services/data-entry-services": "2026-12-04T00:00:00.000Z",
  "/services/ai-development": "2026-12-04T00:00:00.000Z",
  "/services/generative-ai-development": "2026-12-04T00:00:00.000Z",
  "/services/ai-search-rag": "2026-12-04T00:00:00.000Z",
  "/services/ai-agent-development": "2026-12-04T00:00:00.000Z",
  "/services/ai-chatbot-development": "2026-12-04T00:00:00.000Z",
  "/services/ai-automation-solutions": "2026-12-04T00:00:00.000Z",
  "/case-studies": "2026-12-04T00:00:00.000Z",
  "/blog": "2026-12-04T00:00:00.000Z",
};

const ROUTE_WATCHED_FILES: Record<string, string[]> = {
  "/": ["app/page.tsx", "src/components/home/HomeScrollShowcase.tsx", "src/components/home/HomeScrollProcessAndWork.tsx"],
  "/about": ["src/views/About.tsx"],
  "/agency-partnership": ["src/views/AgencyPartnership.tsx"],
  "/contact": ["src/views/Contact.tsx", "src/components/forms/ContactForm.tsx"],
  "/pricing": ["src/views/Pricing.tsx", "src/data/pricing.ts", "src/components/pricing/PricingPackages.tsx"],
  "/schedule-a-call": ["src/views/ScheduleACall.tsx"],
  "/privacy-policy": ["src/views/PrivacyPolicy.tsx"],
  "/terms-and-conditions": ["src/views/TermsAndConditions.tsx"],
  "/services": ["src/views/services/Services.tsx"],
  "/services/web-development": ["app/services/web-development/page.tsx", "src/data/service-pages/web-ecommerce.ts"],
  "/services/ecommerce-development": ["app/services/ecommerce-development/page.tsx", "src/data/service-pages/web-ecommerce.ts"],
  "/services/web-design": ["app/services/web-design/page.tsx", "src/data/service-pages/design-creative.ts"],
  "/services/ui-ux-design": ["app/services/ui-ux-design/page.tsx", "src/data/service-pages/design-creative.ts"],
  "/services/graphic-design": ["app/services/graphic-design/page.tsx", "src/data/service-pages/design-creative.ts"],
  "/services/mobile-app-development": ["app/services/mobile-app-development/page.tsx", "src/data/service-pages/mobile-seo-data.ts"],
  "/services/seo-digital-marketing": ["app/services/seo-digital-marketing/page.tsx", "src/data/service-pages/mobile-seo-data.ts"],
  "/services/data-entry-services": ["app/services/data-entry-services/page.tsx", "src/data/data-entry.ts"],
  "/services/ai-development": ["app/services/ai-development/page.tsx", "src/data/service-pages/ai-core.ts"],
  "/services/generative-ai-development": ["app/services/generative-ai-development/page.tsx", "src/data/service-pages/ai-core.ts"],
  "/services/ai-search-rag": ["app/services/ai-search-rag/page.tsx", "src/data/service-pages/ai-core.ts"],
  "/services/ai-agent-development": ["app/services/ai-agent-development/page.tsx", "src/data/service-pages/ai-applied.ts"],
  "/services/ai-chatbot-development": ["app/services/ai-chatbot-development/page.tsx", "src/data/service-pages/ai-applied.ts"],
  "/services/ai-automation-solutions": ["app/services/ai-automation-solutions/page.tsx", "src/data/service-pages/ai-applied.ts"],
  "/case-studies": ["src/views/case-studies/CaseStudies.tsx"],
  "/blog": ["src/views/blog/Blog.tsx"],
};

function resolveLastModified(route: string): Date {
  // Case studies derive from each case study's published/update date plus detail template revisions
  if (route.startsWith("/case-studies/")) {
    const slug = route.replace("/case-studies/", "");
    const study = CASE_STUDIES.find((c) => c.slug === slug);
    if (study?.publishedAt) {
      return new Date(study.publishedAt);
    }
  }

  const baseline = VERIFIED_ROUTE_DATES[route] || "2026-12-02T00:00:00.000Z";
  let latestMs = new Date(baseline).getTime();

  // In local Node or writable builds, advance if the route's specific content file was edited more recently
  const watched = ROUTE_WATCHED_FILES[route];
  if (watched) {
    for (const rel of watched) {
      try {
        const st = fs.statSync(path.join(process.cwd(), rel));
        if (st.mtimeMs > latestMs) {
          latestMs = st.mtimeMs;
        }
      } catch {
        // Ignore if unavailable in isolated runtime
      }
    }
  }

  return new Date(latestMs);
}

function priorityFor(route: string): number {
  if (route === "/") return 1.0;
  const depth = route.split("/").filter(Boolean).length;
  return depth === 1 ? 0.8 : 0.64;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cleanSiteUrl = SITE_URL.endsWith("/") ? SITE_URL.slice(0, -1) : SITE_URL;

  const staticEntries: MetadataRoute.Sitemap = (ROUTES as readonly string[])
    .filter((route) => !EXCLUDED_FROM_SITEMAP.has(route) && (!route.startsWith("/blog/") || route === "/blog"))
    .map((route) => {
      const pageUrl = `${cleanSiteUrl}${route === "/" ? "" : route}`;
      return {
        url: pageUrl,
        lastModified: resolveLastModified(route),
        changeFrequency: route === "/" ? ("daily" as const) : ("weekly" as const),
        priority: priorityFor(route),
      };
    });

  const blogArticles = await getStoredBlogArticlesAsync();
  const blogEntries: MetadataRoute.Sitemap = blogArticles
    .filter((article) => !article.noIndex)
    .map((article) => {
      const pageUrl =
        article.canonicalUrl && article.canonicalUrl.startsWith(cleanSiteUrl)
          ? article.canonicalUrl
          : `${cleanSiteUrl}/blog/${article.slug}`;

      return {
        url: pageUrl,
        lastModified: article.updatedAt ? new Date(article.updatedAt) : new Date(article.publishedAt),
        changeFrequency: (article.changeFreq as "daily" | "weekly" | "monthly") || "weekly",
        priority: article.sitemapPriority || 0.8,
      };
    });

  const seen = new Set<string>();
  const uniqueSitemap: MetadataRoute.Sitemap = [];

  for (const entry of [...staticEntries, ...blogEntries]) {
    if (!seen.has(entry.url)) {
      seen.add(entry.url);
      uniqueSitemap.push(entry);
    }
  }

  return uniqueSitemap;
}
