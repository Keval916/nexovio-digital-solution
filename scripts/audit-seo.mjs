import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");

function extractField(content, fieldName) {
  // 1. Try double quotes with escaped quotes handling
  let match = content.match(new RegExp(`${fieldName}:\\s*"([^"\\\\]*(?:\\\\.[^"\\\\]*)*)"`, "s"));
  if (match) return match[1].replace(/\\"/g, '"').replace(/\s+/g, " ").trim();

  // 2. Try single quotes
  match = content.match(new RegExp(`${fieldName}:\\s*'([^'\\\\]*(?:\\\\.[^'\\\\]*)*)'`, "s"));
  if (match) return match[1].replace(/\\'/g, "'").replace(/\s+/g, " ").trim();

  // 3. Try template literal
  match = content.match(new RegExp(`${fieldName}:\\s*\`([^\`\\\\]*(?:\\\\.[^\`\\\\]*)*)\``, "s"));
  if (match) return match[1].replace(/\s+/g, " ").trim();

  return null;
}

async function auditSEO() {
  console.log("=================================================");
  console.log("🚀 STARTING COMPREHENSIVE SEO & SCHEMA AUDIT 🚀");
  console.log("=================================================\n");

  const manifestSrc = await readFile(join(ROOT, "src/lib/routes.ts"), "utf8");
  const routes = [...manifestSrc.matchAll(/^\s*"([^"]+)",$/gm)].map((m) => m[1]);

  // Load dynamic data for dynamic route verification
  let caseStudies = [];
  try {
    const csContent = await readFile(join(ROOT, "src/data/case-studies.ts"), "utf8");
    const slugs = [...csContent.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
    for (const slug of slugs) {
      const titleMatch = csContent.match(new RegExp(`slug:\\s*"${slug}"[\\s\\S]*?seoTitle:\\s*"([^"]+)"`));
      const descMatch = csContent.match(new RegExp(`slug:\\s*"${slug}"[\\s\\S]*?seoDescription:\\s*"([^"]+)"`));
      caseStudies.push({
        slug,
        seoTitle: titleMatch ? titleMatch[1] : null,
        seoDescription: descMatch ? descMatch[1] : null,
      });
    }
  } catch (err) {
    console.warn("Could not load case-studies.ts:", err.message);
  }

  let blogArticles = [];
  try {
    const blogJson = JSON.parse(await readFile(join(ROOT, "src/data/blog-posts.json"), "utf8"));
    blogArticles = blogJson;
  } catch (err) {
    console.warn("Could not load blog-posts.json:", err.message);
  }

  const titles = new Map();
  const descriptions = new Map();
  const issues = [];
  const report = [];

  for (const route of routes) {
    let title = null;
    let desc = null;
    let pathParam = null;

    if (route.startsWith("/case-studies/") && route !== "/case-studies") {
      const slug = route.replace("/case-studies/", "");
      const cs = caseStudies.find((c) => c.slug === slug);
      if (cs) {
        title = cs.seoTitle;
        desc = cs.seoDescription;
        pathParam = `/case-studies/${slug}`;
      } else {
        issues.push(`[${route}] Dynamic case study not found in src/data/case-studies.ts`);
      }
    } else if (route.startsWith("/blog/") && route !== "/blog") {
      const slug = route.replace("/blog/", "");
      const article = blogArticles.find((a) => a.slug === slug);
      if (article) {
        title = article.seoTitle || article.title;
        desc = article.seoDescription || article.excerpt;
        pathParam = `/blog/${slug}`;
      } else {
        issues.push(`[${route}] Dynamic blog article not found in src/data/blog-posts.json`);
      }
    } else {
      const pagePath = route === "/" ? join(ROOT, "app/page.tsx") : join(ROOT, `app${route}/page.tsx`);
      try {
        const content = await readFile(pagePath, "utf8");
        title = extractField(content, "title");
        desc = extractField(content, "description");
        pathParam = extractField(content, "path");
      } catch (err) {
        issues.push(`[${route}] Error reading ${pagePath}: ${err.message}`);
      }
    }

    const pageReport = {
      route,
      title,
      desc,
      titleLen: title ? title.length : 0,
      descLen: desc ? desc.length : 0,
      hasCanonicalPath: !!pathParam,
    };

    if (!title) {
      issues.push(`[${route}] Missing meta title`);
    } else {
      if (titles.has(title)) {
        issues.push(`[${route}] DUPLICATE title with ${titles.get(title)}: "${title}"`);
      }
      titles.set(title, route);
    }

    if (!desc) {
      issues.push(`[${route}] Missing meta description`);
    } else {
      if (descriptions.has(desc)) {
        issues.push(`[${route}] DUPLICATE description with ${descriptions.get(desc)}: "${desc.substring(0, 40)}..."`);
      }
      descriptions.set(desc, route);
    }

    report.push(pageReport);
  }

  // Check shared ServicePageTemplate & all 14 service views for unified SEO/Schema hierarchy
  console.log("Checking Shared ServicePageTemplate & 14 Service Views...\n");
  try {
    const tplSrc = await readFile(join(ROOT, "src/components/services/ServicePageTemplate.tsx"), "utf8");
    const hasServiceSchema = tplSrc.includes("getServiceSchema") && tplSrc.includes("application/ld+json");
    const hasBreadcrumbSchema = tplSrc.includes("getBreadcrumbSchema") && tplSrc.includes("application/ld+json");
    const hasSpeakableSchema = tplSrc.includes("getWebPageSpeakableSchema") && tplSrc.includes("application/ld+json");
    const hasFaq = tplSrc.includes("<FaqSection");
    const hasAeoBox = tplSrc.includes("aeo-summary");
    const hasDupOrg = tplSrc.includes("getOrganizationSchema");
    const h1Count = [...tplSrc.matchAll(/<h1[^>]*>/gi)].length;

    console.log("📄 src/components/services/ServicePageTemplate.tsx:");
    console.log(`   - Service Schema:       ${hasServiceSchema ? "✓" : "✗"}`);
    console.log(`   - Breadcrumb Schema:    ${hasBreadcrumbSchema ? "✓" : "✗"}`);
    console.log(`   - Speakable AEO Schema: ${hasSpeakableSchema ? "✓" : "✗"}`);
    console.log(`   - AEO Summary Box:      ${hasAeoBox ? "✓" : "✗"}`);
    console.log(`   - FaqSection (FAQPage): ${hasFaq ? "✓" : "✗"}`);
    console.log(`   - Single <h1> Tag:      ${h1Count === 1 ? "✓ 1 H1" : `✗ ${h1Count}`}`);
    console.log(`   - No Duplicate Org LD:  ${!hasDupOrg ? "✓" : "✗"}`);

    if (!hasServiceSchema) issues.push("ServicePageTemplate.tsx is missing Service JSON-LD");
    if (!hasBreadcrumbSchema) issues.push("ServicePageTemplate.tsx is missing BreadcrumbList JSON-LD");
    if (!hasSpeakableSchema) issues.push("ServicePageTemplate.tsx is missing WebPage Speakable JSON-LD");
    if (!hasFaq) issues.push("ServicePageTemplate.tsx is missing <FaqSection>");
    if (!hasAeoBox) issues.push("ServicePageTemplate.tsx is missing .aeo-summary block");
    if (hasDupOrg) issues.push("ServicePageTemplate.tsx duplicates root Organization schema");
    if (h1Count !== 1) issues.push(`ServicePageTemplate.tsx has ${h1Count} <h1> tags (expected 1)`);
  } catch (e) {
    issues.push(`Could not read ServicePageTemplate.tsx: ${e.message}`);
  }

  const serviceFiles = [
    "src/views/services/WebDevelopment.tsx",
    "src/views/services/EcommerceDevelopment.tsx",
    "src/views/services/WebDesign.tsx",
    "src/views/services/UiUxDesign.tsx",
    "src/views/services/MobileAppDevelopment.tsx",
    "src/views/services/GraphicDesign.tsx",
    "src/views/services/SeoDigitalMarketing.tsx",
    "src/views/services/DataEntryServices.tsx",
    "src/views/services/AiDevelopment.tsx",
    "src/views/services/GenerativeAiDevelopment.tsx",
    "src/views/services/AiSearchRag.tsx",
    "src/views/services/AiAgentDevelopment.tsx",
    "src/views/services/AiChatbotDevelopment.tsx",
    "src/views/services/AiAutomationSolutions.tsx",
  ];

  for (const file of serviceFiles) {
    try {
      const src = await readFile(join(ROOT, file), "utf8");
      const usesTemplate = src.includes("<ServicePageTemplate");
      const inlineH1Count = [...src.matchAll(/<h1[^>]*>/gi)].length;
      const hasDupOrg = src.includes("getOrganizationSchema");

      if (!usesTemplate) issues.push(`${file} does not use shared <ServicePageTemplate>`);
      if (inlineH1Count > 0) issues.push(`${file} defines extra inline <h1> tags beside ServicePageTemplate`);
      if (hasDupOrg) issues.push(`${file} duplicates root Organization schema`);
      console.log(`   ✓ ${file} -> ServicePageTemplate`);
    } catch (e) {
      issues.push(`Could not read ${file}: ${e.message}`);
    }
  }

  console.log("\n=================================================");
  console.log(`📊 ROUTE METADATA AUDIT REPORT (All ${routes.length} Routes):`);
  console.log("=================================================");
  for (const r of report) {
    const tStatus = r.titleLen >= 30 && r.titleLen <= 75 ? "✓" : "⚠️";
    const dStatus = r.descLen >= 90 && r.descLen <= 180 ? "✓" : "⚠️";
    console.log(
      `${r.route.padEnd(48)} | Title (${String(r.titleLen).padStart(2)}) ${tStatus} | Desc (${String(r.descLen).padStart(3)}) ${dStatus} | Path: ${r.hasCanonicalPath ? "✓" : "✗"}`
    );
  }

  console.log("\n=================================================");
  if (issues.length === 0) {
    console.log("🎉 ALL SEO, METADATA & SCHEMA CHECKS PASSED WITH 0 ISSUES! 🎉");
  } else {
    console.log(`⚠️ FOUND ${issues.length} ISSUE(S):`);
    for (const issue of issues) {
      console.log(`  - ${issue}`);
    }
  }
  console.log("=================================================");

  if (issues.length > 0) {
    process.exit(1);
  }
}

auditSEO();
