"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Code2,
  ShoppingBag,
  Palette,
  Layout,
  Smartphone,
  PenTool,
  TrendingUp,
  FileSpreadsheet,
  Cpu,
  BrainCircuit,
  Bot,
  MessageSquare,
  Zap,
  Database,
  ShieldCheck,
  Layers,
  Workflow,
  Search,
  Globe,
  Gauge,
  FileCheck2,
  Users,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Target,
  AlertCircle,
  Wrench,
  Award,
} from "lucide-react";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Button } from "@/src/components/ui/Button";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { FaqSection } from "@/src/components/sections/FaqSection";
import { CASE_STUDIES, CaseStudy } from "@/src/data/case-studies";
import {
  ServiceCapabilityItem,
  ServicePageConfig,
} from "@/src/data/service-pages/types";
import {
  getBreadcrumbSchema,
  getServiceSchema,
  getWebPageSpeakableSchema,
} from "@/src/lib/schema";

const CAPABILITY_ICON_MAP: Record<
  ServiceCapabilityItem["iconName"],
  React.ElementType
> = {
  Code2,
  ShoppingBag,
  Palette,
  Layout,
  Smartphone,
  PenTool,
  TrendingUp,
  FileSpreadsheet,
  Cpu,
  BrainCircuit,
  Bot,
  MessageSquare,
  Zap,
  Database,
  ShieldCheck,
  Layers,
  Workflow,
  Search,
  Globe,
  Gauge,
  FileCheck2,
  Users,
  Sparkles,
  CheckCircle2,
  Award,
};

interface ServicePageTemplateProps {
  config: ServicePageConfig;
  children?: React.ReactNode;
}

export function ServicePageTemplate({
  config,
  children,
}: ServicePageTemplateProps) {
  const matchedCaseStudies = config.caseStudySlugs
    .map((slug) => CASE_STUDIES.find((cs) => cs.slug === slug))
    .filter((cs): cs is CaseStudy => Boolean(cs));

  const serviceSchema = getServiceSchema({
    name: config.serviceType,
    description: config.heroSummary,
    url: config.url,
    serviceType: config.serviceType,
    image: config.heroImage,
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: config.breadcrumbName, url: config.url },
  ]);

  const speakableSchema = getWebPageSpeakableSchema(
    config.serviceType,
    config.heroSummary,
    config.url
  );

  return (
    <div className="bg-background text-foreground selection:bg-brand-cyan/20 selection:text-brand-cyan">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { name: "Services", url: "/services" },
          { name: config.breadcrumbName, url: config.url },
        ]}
        renderSchema={false}
      />

      {/* 1 & 2. HERO + CLEAR SERVICE EXPLANATION */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white dark:from-[#060C18] dark:via-[#080F1E] dark:to-background">
        <div
          className="absolute inset-x-0 -top-24 h-80 bg-gradient-radial from-brand-bright/10 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-brand-cyan/30 bg-brand-cyan/10 text-brand-bright dark:text-brand-cyan">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>{config.eyebrow}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.13]">
                {config.h1Leading}{" "}
                <span className="bg-gradient-brand bg-clip-text text-transparent">
                  {config.h1Highlight}
                </span>
                {config.h1Trailing ? ` ${config.h1Trailing}` : ""}
              </h1>

              <p className="text-base sm:text-lg font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                {config.heroSummary}
              </p>

              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {config.heroDescription}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {config.heroBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-surface-subtle border border-border-subtle text-foreground"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-bright shrink-0" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  trackingName={`${config.slug}_hero_primary`}
                  trackingLocation={`${config.slug}_hero`}
                  icon={<ArrowRight className="w-4 h-4" />}
                  className="shadow-glow"
                >
                  {config.primaryCtaLabel}
                </Button>
                <Button
                  href="/schedule-a-call"
                  variant="secondary"
                  size="lg"
                  trackingName={`${config.slug}_hero_schedule`}
                  trackingLocation={`${config.slug}_hero`}
                  icon={<Calendar className="w-4 h-4" />}
                >
                  {config.secondaryCtaLabel || "Book a Consultation"}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl border border-border-subtle bg-surface-elevated">
                <Image
                  src={config.heroImage}
                  alt={config.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* AEO / GEO Direct Answer Band */}
          <div className="aeo-summary mt-12 rounded-2xl border border-brand-cyan/25 bg-surface-elevated/95 p-5 sm:p-6 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-bright">
                  What This Service Delivers
                </span>
                <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                  {config.aeoSummary.whatItIs}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-bright">
                  Ideal For
                </span>
                <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                  {config.aeoSummary.bestFor}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-bright">
                  Typical Timeline
                </span>
                <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                  {config.aeoSummary.typicalTimeline}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-bright">
                  Engagement Models
                </span>
                <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                  {config.aeoSummary.engagementOptions}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Specialized Interactive Slot (e.g. Data Entry USD Hourly Pricing & Estimator) */}
      {children}

      {/* 3 & 4. TARGET CUSTOMERS + PROBLEMS SOLVED */}
      <section className="py-16 sm:py-20 bg-surface-subtle/50 border-y border-border-subtle/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Target Customers */}
            <div className="lg:col-span-5 rounded-3xl border border-border-subtle bg-surface-elevated p-6 sm:p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-bright mb-3">
                <Target className="w-4 h-4" />
                <span>Ideal Fit</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {config.targetCustomersTitle}
              </h2>
              <p className="text-sm text-muted mb-6 leading-relaxed">
                {config.targetCustomersSubtitle}
              </p>
              <div className="space-y-4">
                {config.targetCustomers.map((item) => (
                  <div
                    key={item.segment}
                    className="p-4 rounded-xl bg-surface border border-border-subtle"
                  >
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                      {item.segment}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {item.need}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Problems Solved */}
            <div className="lg:col-span-7 rounded-3xl border border-border-subtle bg-surface-elevated p-6 sm:p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-cyan mb-3">
                <AlertCircle className="w-4 h-4" />
                <span>Problems Eliminated</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">
                {config.problemsTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {config.problemsSolved.map((item) => (
                  <div
                    key={item.problem}
                    className="p-4 rounded-xl bg-surface border border-border-subtle space-y-2"
                  >
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {item.problem}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MAIN SERVICE CAPABILITIES */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={config.capabilitiesEyebrow}
            title={config.capabilitiesTitle}
            description={config.capabilitiesSubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.capabilities.map((cap) => {
              const IconComp = CAPABILITY_ICON_MAP[cap.iconName] || Sparkles;
              return (
                <article
                  key={cap.id}
                  id={cap.id}
                  className="rounded-2xl border border-border-subtle bg-surface-elevated overflow-hidden flex flex-col justify-between shadow-sm hover:border-brand-bright/50 hover:shadow-md transition-all duration-300"
                >
                  <div>
                    {cap.image && (
                      <div className="relative w-full aspect-[16/10] bg-surface-subtle overflow-hidden">
                        <Image
                          src={cap.image}
                          alt={cap.imageAlt || cap.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                          className="object-cover"
                        />
                        {cap.badge && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-900/90 keep-dark text-white keep-white border border-white/15">
                            {cap.badge}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 text-brand-bright flex items-center justify-center shrink-0">
                          <IconComp className="w-5 h-5" />
                        </div>
                        {!cap.image && cap.badge && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-brand-cyan/10 text-brand-bright">
                            {cap.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {cap.title}
                      </h3>

                      <p className="text-sm text-muted leading-relaxed">
                        {cap.description}
                      </p>

                      {cap.deliverables && cap.deliverables.length > 0 && (
                        <ul className="pt-2 space-y-1.5 border-t border-border-subtle/70">
                          {cap.deliverables.map((del) => (
                            <li
                              key={del}
                              className="flex items-start gap-2 text-xs text-foreground"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan shrink-0 mt-0.5" />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. DETAILED FEATURES & DELIVERABLES */}
      <section className="py-16 sm:py-20 bg-surface-subtle/40 border-y border-border-subtle/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="CONCRETE DELIVERABLES"
            title={config.deliverablesTitle}
            description={config.deliverablesSubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.deliverables.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-border-subtle bg-surface-elevated p-6 shadow-sm"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-4 pb-3 border-b border-border-subtle">
                  {group.category}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-bright shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGY & INTEGRATION OPTIONS */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="TECHNOLOGY & INTEGRATIONS"
            title={config.techTitle}
            description={config.techSubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {config.techGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-border-subtle bg-surface-elevated p-5 shadow-sm"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Wrench className="w-4 h-4 text-brand-bright shrink-0" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-surface-subtle border border-border-subtle text-foreground"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BUSINESS APPLICATIONS & EXAMPLES */}
      <section className="py-16 sm:py-20 bg-surface-subtle/40 border-y border-border-subtle/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="INDUSTRY USE CASES"
            title={config.applicationsTitle}
            description={config.applicationsSubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.applications.map((app) => (
              <div
                key={app.industry}
                className="rounded-2xl border border-border-subtle bg-surface-elevated overflow-hidden flex flex-col shadow-sm"
              >
                {app.image && (
                  <div className="relative w-full aspect-[16/9] bg-surface-subtle">
                    <Image
                      src={app.image}
                      alt={app.imageAlt || app.industry}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-bright">
                      {app.industry}
                    </span>
                    <p className="text-sm text-foreground font-medium leading-relaxed">
                      {app.useCase}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-border-subtle/70">
                    <span className="text-xs font-semibold text-brand-cyan block">
                      Operational Outcome:
                    </span>
                    <p className="text-xs text-muted mt-0.5 leading-relaxed">
                      {app.outcome}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. STEP-BY-STEP PROJECT METHODOLOGY */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="DELIVERY WORKFLOW"
            title={config.methodologyTitle}
            description={config.methodologySubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {config.methodology.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-border-subtle bg-surface-elevated p-6 flex flex-col justify-between shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-2xl font-extrabold bg-gradient-brand bg-clip-text text-transparent font-mono">
                      {step.step}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-cyan/10 text-brand-bright">
                      {step.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border-subtle/70">
                  <span className="text-[11px] font-semibold text-foreground block">
                    Output: {step.deliverable}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. RELEVANT VERIFIED CASE STUDIES */}
      {matchedCaseStudies.length > 0 && (
        <section className="py-16 sm:py-20 bg-surface-subtle/50 border-y border-border-subtle/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="PROVEN CLIENT WORK"
              title="Relevant"
              highlightText="Case Studies"
              description={config.caseStudyIntro}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchedCaseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="group rounded-2xl border border-border-subtle bg-surface-elevated overflow-hidden flex flex-col justify-between shadow-sm hover:border-brand-bright/50 hover:shadow-md transition-all"
                >
                  <div>
                    <div className="relative w-full aspect-[16/10] bg-surface-subtle overflow-hidden">
                      <Image
                        src={cs.coverImage}
                        alt={cs.coverImageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-bright">
                        {cs.industry}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-bright transition-colors leading-snug">
                        {cs.title}
                      </h3>
                      <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                        {cs.executiveMetrics}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-2 flex items-center justify-between text-xs font-semibold text-brand-bright">
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. WHY CHOOSE NEXOVIO */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="WHY NEXOVIO"
            title={config.whyNexovioTitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.whyNexovio.map((diff) => (
              <div
                key={diff.title}
                className="rounded-2xl border border-border-subtle bg-surface-elevated p-6 shadow-sm space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-bright/10 text-brand-bright flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {diff.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {diff.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. SERVICE-SPECIFIC FAQS (Renders single FAQPage JSON-LD) */}
      <FaqSection
        faqs={config.faqs}
        badge="SERVICE FAQ"
        title="Frequently Asked"
        highlightText="Questions"
        description={config.faqDescription}
        variant="white"
      />

      {/* 13. RELATED SERVICES & INTERNAL LINKS */}
      <section className="py-14 sm:py-16 bg-surface-subtle/50 border-t border-border-subtle/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-bright block mb-1">
                COMPLEMENTARY CAPABILITIES
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Explore Related Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-bright hover:underline"
            >
              <span>View All 14 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.relatedServices.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="group p-5 rounded-2xl border border-border-subtle bg-surface-elevated hover:border-brand-bright/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-bright transition-colors mb-1.5">
                    {rel.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {rel.description}
                  </p>
                </div>
                <div className="pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-bright">
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}
