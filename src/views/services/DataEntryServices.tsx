"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileSpreadsheet,
  Database,
  FileText,
  ShoppingBag,
  Search,
  ShieldCheck,
  Clock,
  CheckCircle2,
  ArrowRight,
  Lock,
  Sparkles,
  Calculator,
  Check,
  Users,
  Layers,
  Award,
  Building2,
  Briefcase,
  TrendingUp,
  ClipboardCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/src/components/layout/Breadcrumbs";
import { Button } from "@/src/components/ui/Button";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { Card } from "@/src/components/ui/Card";
import { AnimateOnScroll } from "@/src/components/ui/AnimateOnScroll";
import { FaqSection } from "@/src/components/sections/FaqSection";
import {
  DATA_ENTRY_HOURLY_PLANS,
  DATA_ENTRY_HOUR_PACKS,
  DATA_ENTRY_SERVICES,
  DATA_ENTRY_TOOLS,
  DATA_ENTRY_PROCESS,
  DATA_ENTRY_INDUSTRIES,
  DATA_ENTRY_FAQS,
  DATA_ENTRY_HERO_IMAGE,
  DATA_ENTRY_SECURITY_IMAGE,
} from "@/src/data/data-entry";
import {
  getOrganizationSchema,
  getServiceSchema,
  getBreadcrumbSchema,
} from "@/src/lib/schema";
import { SITE_URL } from "@/src/lib/seo";

const SERVICE_ICONS: Record<string, React.ElementType> = {
  "excel-spreadsheet-management": FileSpreadsheet,
  "client-crm-data-management": Database,
  "pdf-document-digitization": FileText,
  "ecommerce-product-data-entry": ShoppingBag,
  "web-research-lead-enrichment": Search,
  "data-verification-reconciliation": ShieldCheck,
};

const INDUSTRY_ICONS: Record<string, React.ElementType> = {
  "Accounting & Finance Teams": Calculator,
  "E-Commerce & Retail Brands": ShoppingBag,
  "B2B Agencies & Sales Teams": Briefcase,
  "Real Estate & Property Groups": Building2,
  "Healthcare & Clinics": ClipboardCheck,
  "Logistics & Supply Chain": TrendingUp,
};

function getDiscountForHours(hours: number): number {
  if (hours >= 160) return 20;
  if (hours >= 80) return 15;
  if (hours >= 40) return 10;
  return 0;
}

function formatUsd(amount: number): string {
  const fixed = Math.round(amount * 100) / 100;
  if (Number.isInteger(fixed)) {
    return `$${fixed.toLocaleString("en-US")}`;
  }
  return `$${fixed.toFixed(2)}`;
}

export default function DataEntryServices() {
  // Interactive Hourly Estimator State (USD only)
  const [selectedPlanId, setSelectedPlanId] = useState<string>("excel-client-data");
  const [estimatedHours, setEstimatedHours] = useState<number>(40);

  const activePlan =
    DATA_ENTRY_HOURLY_PLANS.find((p) => p.id === selectedPlanId) ||
    DATA_ENTRY_HOURLY_PLANS[1];
  const baseRate = activePlan.pricing.rate;
  const discountPct = getDiscountForHours(estimatedHours);
  const effectiveRate = baseRate * (1 - discountPct / 100);
  const rawTotal = baseRate * estimatedHours;
  const discountedTotal = effectiveRate * estimatedHours;
  const savings = rawTotal - discountedTotal;

  const starterPricing = DATA_ENTRY_HOURLY_PLANS[0].pricing;

  // JSON-LD Structured Data
  const organizationSchema = getOrganizationSchema();
  const serviceSchema = getServiceSchema({
    name: "Data Entry, Excel Spreadsheet & Client Data Management Services",
    description:
      "Dedicated hourly data entry services in USD starting from $4/hr including Excel spreadsheet management, client CRM database hygiene, PDF-to-Excel conversion, and e-commerce catalog entry with 99.9% verified QA accuracy.",
    url: "/services/data-entry-services",
    serviceType: "Data Entry and Spreadsheet Management Services",
    image: DATA_ENTRY_HERO_IMAGE.src,
  });
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Data Entry Services", url: "/services/data-entry-services" },
  ]);
  const hourlyOfferSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Hourly Data Entry Service Plans (USD)",
    url: `${SITE_URL}/services/data-entry-services#hourly-pricing`,
    itemListElement: DATA_ENTRY_HOURLY_PLANS.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description: plan.description,
      price: String(plan.pricing.rate),
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.pricing.rate,
        priceCurrency: "USD",
        unitCode: "HUR",
        unitText: "hour",
      },
      url: `${SITE_URL}${plan.ctaHref}`,
    })),
  };

  return (
    <>
      {/* Structured Data (JSON-LD) for Full SEO Coverage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hourlyOfferSchema) }}
      />

      <div className="min-h-screen bg-white dark:bg-background text-slate-900 dark:text-slate-100 selection:bg-brand-cyan/20 selection:text-brand-cyan">
        {/* Breadcrumb Bar */}
        <Breadcrumbs
          renderSchema={false}
          items={[
            { name: "Services", url: "/services" },
            { name: "Data Entry Services", url: "/services/data-entry-services" },
          ]}
        />

        {/* ================================================================= */}
        {/* 1. HERO SECTION                                                   */}
        {/* ================================================================= */}
        <section
          id="hero"
          className="pt-8 sm:pt-12 pb-16 sm:pb-20 bg-background relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-60" />
          <div className="absolute -top-36 -right-36 w-96 h-96 bg-brand-bright/15 rounded-full blur-[110px] pointer-events-none" />
          <div className="absolute -bottom-36 -left-36 w-96 h-96 bg-brand-cyan/15 rounded-full blur-[110px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-electric/10 text-brand-electric dark:text-brand-cyan border border-brand-electric/20 dark:border-brand-cyan/30">
                  <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                  <span>DATA ENTRY, EXCEL &amp; CLIENT DATA OPERATIONS</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                  Accurate{" "}
                  <span className="bg-gradient-brand bg-clip-text text-transparent">
                    Data Entry, Excel &amp; Client Data
                  </span>{" "}
                  Management Services
                </h1>

                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  Outsource tedious spreadsheet work, Excel formula cleanup, client CRM record updates, PDF-to-Excel conversion, and product catalog management to dedicated Nexovio specialists—with transparent USD hourly rates starting at{" "}
                  <strong className="text-slate-900 dark:text-white font-bold">
                    {starterPricing.display}
                    {starterPricing.unit}
                  </strong>{" "}
                  and 99.9% double-verified QA accuracy.
                </p>

                {/* 4 Key Benefit Badges */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  {[
                    {
                      icon: Clock,
                      title: "From $4/hr USD",
                      desc: "Simple $4, $6 & $8 hourly tiers",
                    },
                    {
                      icon: ShieldCheck,
                      title: "99.9% QA Accuracy",
                      desc: "Dual-check manual + formula audit",
                    },
                    {
                      icon: Lock,
                      title: "Strict NDA Privacy",
                      desc: "Encrypted access & zero sharing",
                    },
                    {
                      icon: Sparkles,
                      title: "Free 30-Row Sample",
                      desc: "Test quality before paid hours",
                    },
                  ].map((item) => {
                    const IconComp = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 shadow-xs flex items-start gap-3"
                      >
                        <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-brand-cyan/10 text-brand-electric dark:text-brand-cyan flex items-center justify-center shrink-0">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Button
                    href="/contact?service=data-entry-services"
                    variant="primary"
                    size="lg"
                    trackingName="data_entry_hero_quote"
                    trackingLocation="data_entry_hero"
                    icon={<ArrowRight className="w-4 h-4" />}
                    className="w-full sm:w-auto shadow-lg shadow-blue-600/20 font-bold"
                  >
                    Request Free Sample &amp; Quote
                  </Button>
                  <Button
                    href="#hourly-pricing"
                    variant="secondary"
                    size="lg"
                    trackingName="data_entry_view_hourly"
                    trackingLocation="data_entry_hero"
                    className="w-full sm:w-auto"
                  >
                    View Hourly Charges
                  </Button>
                </div>
              </div>

              {/* Right Column: Realistic Data Operations Photography */}
              <div className="lg:col-span-6 relative flex items-center justify-center">
                <div className="relative w-full max-w-lg lg:max-w-none">
                  <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200/90 dark:border-brand-cyan/30 shadow-[0_24px_60px_rgba(0,198,255,0.14)] bg-slate-900 keep-dark group">
                    <Image
                      src={DATA_ENTRY_HERO_IMAGE.src}
                      alt={DATA_ENTRY_HERO_IMAGE.alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent pointer-events-none" />

                    {/* Bottom Overlay Trust Strip */}
                    <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 keep-dark backdrop-blur-md border border-white/15 keep-border rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs sm:text-sm font-bold text-white keep-white block truncate">
                            Excel, Google Sheets &amp; CRM Specialists
                          </span>
                          <span className="text-[11px] text-slate-300 keep-slate block truncate">
                            Dual-Verified QA • Daily Timesheet Logs • NDA Ready
                          </span>
                        </div>
                      </div>
                      <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-brand-cyan/20 border border-brand-cyan/40 text-brand-cyan text-[11px] font-mono font-bold shrink-0">
                        99.9% QA
                      </span>
                    </div>
                  </div>

                  {/* Top-Left Floating Hourly Rate Badge */}
                  <div className="absolute -top-4 -left-2 sm:-top-5 sm:-left-5 bg-white/95 dark:bg-[#081433]/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-xl border border-slate-200/90 dark:border-white/15 flex items-center gap-3 z-20">
                    <div className="w-9 h-9 rounded-xl bg-brand-electric/10 dark:bg-brand-cyan/15 text-brand-electric dark:text-brand-cyan flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium block">
                        Starting Hourly Rate
                      </span>
                      <span className="text-base sm:text-xl font-extrabold text-brand-electric dark:text-brand-cyan block">
                        {starterPricing.display}
                        <span className="text-xs font-semibold opacity-80">
                          {starterPricing.unit}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. TRANSPARENT USD HOURLY PRICING & COST ESTIMATOR                */}
        {/* ================================================================= */}
        <section
          id="hourly-pricing"
          className="section-blue py-16 sm:py-24 border-y border-slate-200/80 dark:border-blue-900/30"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateOnScroll variant="fadeUp">
              <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-brand-cyan/30 bg-surface-elevated text-brand-cyan">
                  <Clock className="w-3.5 h-3.5" />
                  <span>TRANSPARENT USD HOURLY PRICING</span>
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Simple Hourly Rates:{" "}
                  <span className="bg-gradient-brand bg-clip-text text-transparent">
                    $4, $6 &amp; $8 Per Hour
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  All data entry engagements are billed transparently in US Dollars ($). Start at $4/hr for standard entry or lock in 10% to 20% volume discounts with monthly hour blocks.
                </p>
              </div>
            </AnimateOnScroll>

            {/* 3 Hourly Plan Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {DATA_ENTRY_HOURLY_PLANS.map((plan) => {
                const tierPrice = plan.pricing;
                const isPopular = Boolean(plan.isPopular);
                return (
                  <div
                    key={plan.id}
                    className={`relative rounded-3xl bg-white dark:bg-[#071328] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                      isPopular
                        ? "border-2 border-brand-electric dark:border-brand-cyan shadow-[0_14px_45px_rgba(23,105,255,0.18)] lg:-translate-y-1.5 z-10"
                        : "border border-slate-200/90 dark:border-white/10 shadow-sm hover:shadow-xl hover:border-brand-cyan/45"
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-brand text-white keep-white text-[10px] font-extrabold uppercase tracking-widest shadow-md whitespace-nowrap">
                        {plan.badge}
                      </div>
                    )}

                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-2">
                        {!isPopular && (
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300">
                            {plan.badge}
                          </span>
                        )}
                        <span className="text-[11px] font-mono text-brand-electric dark:text-brand-cyan font-semibold ml-auto">
                          {plan.minimumNote}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                          {plan.name}
                        </h3>
                        <p className="text-xs font-semibold text-brand-electric dark:text-brand-cyan mt-1">
                          {plan.tagline}
                        </p>
                      </div>

                      {/* Hourly Rate Display */}
                      <div className="py-4 px-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex items-baseline justify-between">
                        <div>
                          <span className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight font-mono">
                            {tierPrice.display}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 ml-1">
                            {tierPrice.unit}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                          USD Rate
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {plan.description}
                      </p>

                      <ul className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-white/10">
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                          >
                            <Check className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="p-3 rounded-xl bg-brand-cyan/5 border border-brand-cyan/20 text-xs text-slate-600 dark:text-slate-300">
                        <strong className="text-brand-electric dark:text-brand-cyan">
                          Best for:{" "}
                        </strong>
                        {plan.idealFor}
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100 dark:border-white/10">
                      <Button
                        href={plan.ctaHref}
                        variant={isPopular ? "primary" : "secondary"}
                        size="md"
                        trackingName={`data_entry_plan_${plan.id}`}
                        trackingLocation="data_entry_pricing"
                        icon={<ArrowRight className="w-4 h-4" />}
                        className="w-full justify-center font-bold"
                      >
                        {plan.ctaText}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Hourly Cost Calculator (USD) */}
            <div className="mt-12 rounded-3xl border border-brand-cyan/30 bg-white dark:bg-[#071328] p-6 sm:p-9 shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Interactive Estimator */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-brand-cyan">
                      <Calculator className="w-3.5 h-3.5" />
                      <span>Interactive USD Hourly Estimator</span>
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                      Calculate Your Exact Monthly or Project Budget
                    </h3>
                    <p className="text-xs sm:text-sm text-muted mt-1">
                      Select your service tier ($4, $6, or $8/hr) and estimated hours. Volume discounts apply automatically at 40, 80, and 160 hours.
                    </p>
                  </div>

                  {/* Tier Selector Pills */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                      1. Choose Service Tier
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {DATA_ENTRY_HOURLY_PLANS.map((plan) => {
                        const selected = selectedPlanId === plan.id;
                        return (
                          <button
                            key={plan.id}
                            type="button"
                            onClick={() => setSelectedPlanId(plan.id)}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              selected
                                ? "border-brand-cyan bg-brand-cyan/10 shadow-sm"
                                : "border-slate-200 dark:border-white/10 hover:border-brand-cyan/40 bg-slate-50/70 dark:bg-white/[0.02]"
                            }`}
                          >
                            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {plan.name}
                            </div>
                            <div className="text-xs font-mono font-bold text-brand-electric dark:text-brand-cyan mt-0.5">
                              {plan.pricing.display}
                              {plan.pricing.unit}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hours Preset + Range Slider */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        2. Select Estimated Hours
                      </span>
                      <span className="text-sm font-mono font-extrabold text-brand-electric dark:text-brand-cyan">
                        {estimatedHours} hours
                        {discountPct > 0 ? ` (${discountPct}% off)` : ""}
                      </span>
                    </div>

                    <input
                      type="range"
                      min={5}
                      max={160}
                      step={5}
                      value={estimatedHours}
                      onChange={(e) => setEstimatedHours(Number(e.target.value))}
                      aria-label="Estimated data entry hours"
                      className="w-full accent-[#1769FF] cursor-pointer"
                    />

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {DATA_ENTRY_HOUR_PACKS.map((pack) => {
                        const isChosen = estimatedHours === pack.hours;
                        return (
                          <button
                            key={pack.id}
                            type="button"
                            onClick={() => setEstimatedHours(pack.hours)}
                            className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                              isChosen
                                ? "border-brand-cyan bg-brand-cyan/15 text-slate-900 dark:text-white font-bold"
                                : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-brand-cyan/40"
                            }`}
                          >
                            {pack.hours} hrs{" "}
                            {pack.discountPercent > 0 && (
                              <span className="text-emerald-600 dark:text-emerald-400">
                                (-{pack.discountPercent}%)
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right: Estimate Summary Box */}
                <div className="lg:col-span-5 rounded-2xl bg-slate-900 keep-dark text-white keep-white p-6 sm:p-7 border border-brand-cyan/30 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 keep-border pb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-brand-cyan font-bold">
                      Estimated Quote Summary
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/10 keep-bg text-slate-200 keep-slate">
                      USD ($)
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <div className="flex justify-between text-slate-300 keep-slate">
                      <span>Selected Service</span>
                      <span className="font-semibold text-white keep-white text-right">
                        {activePlan.name}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-300 keep-slate">
                      <span>Standard Hourly Rate</span>
                      <span className="font-mono">{formatUsd(baseRate)}/hr</span>
                    </div>
                    <div className="flex justify-between text-slate-300 keep-slate">
                      <span>Hours Selected</span>
                      <span className="font-mono font-bold text-white keep-white">
                        {estimatedHours} hrs
                      </span>
                    </div>
                    {discountPct > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Volume Savings ({discountPct}% off)</span>
                        <span className="font-mono font-bold">
                          −{formatUsd(savings)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/10 keep-border flex items-baseline justify-between">
                    <div>
                      <span className="text-xs text-slate-400 keep-slate block">
                        Effective Rate: {formatUsd(effectiveRate)}/hr
                      </span>
                      <span className="text-sm font-semibold text-white keep-white">
                        Estimated Total
                      </span>
                    </div>
                    <div className="text-3xl font-black font-mono text-brand-cyan">
                      {formatUsd(discountedTotal)}
                    </div>
                  </div>

                  <Button
                    href={`/contact?service=data-entry-services&plan=${activePlan.id}&hours=${estimatedHours}`}
                    variant="primary"
                    size="md"
                    trackingName="data_entry_calculator_cta"
                    trackingLocation="data_entry_calculator"
                    icon={<ArrowRight className="w-4 h-4" />}
                    className="w-full justify-center font-bold"
                  >
                    Book {estimatedHours} Hours Estimate
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. 6 CORE DATA ENTRY SERVICES (REALISTIC PHOTO CARDS)             */}
        {/* ================================================================= */}
        <section
          id="services"
          className="bg-white dark:bg-background py-16 sm:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateOnScroll variant="fadeUp">
              <SectionHeading
                badge="OUR DATA ENTRY SERVICES"
                title="Excel Sheets, Client Records &"
                highlightText="Back-Office Data Management"
                description="Every business runs on clean data. Whether you need messy Excel files organized, CRM client profiles kept current, or supplier catalogs uploaded, our specialists handle the details accurately."
                align="center"
              />
            </AnimateOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12">
              {DATA_ENTRY_SERVICES.map((srv, idx) => {
                const Icon = SERVICE_ICONS[srv.id] || FileSpreadsheet;
                return (
                  <AnimateOnScroll
                    key={srv.id}
                    variant="fadeUp"
                    delay={(idx % 3) * 0.08}
                  >
                    <Card className="relative overflow-hidden group flex flex-col justify-between h-full bg-white dark:bg-[#071328] p-6 sm:p-7 border-slate-200/90 dark:border-white/10 hover:border-brand-cyan/60 shadow-sm hover:shadow-[0_20px_45px_rgba(0,198,255,0.14)] hover:-translate-y-1.5 transition-all duration-300 rounded-2xl">
                      <div className="space-y-4">
                        {/* Realistic Photograph Header */}
                        <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-slate-900 keep-dark">
                          <Image
                            src={srv.image}
                            alt={srv.imageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute top-2.5 left-2.5">
                            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-slate-950/85 keep-dark text-brand-cyan border border-brand-cyan/35 backdrop-blur-md">
                              {srv.hourlyFrom}
                            </span>
                          </div>
                          <div className="absolute top-2.5 right-2.5">
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-950/80 keep-dark text-white keep-white border border-white/15 keep-border backdrop-blur-md">
                              {srv.number}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 pt-1">
                          <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 border border-brand-cyan/25 flex items-center justify-center text-brand-electric dark:text-brand-cyan shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[10px] font-mono font-bold text-brand-electric dark:text-brand-cyan uppercase tracking-wider block">
                              {srv.badge}
                            </span>
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-electric dark:group-hover:text-brand-cyan transition-colors leading-snug">
                              {srv.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-xs font-semibold text-brand-electric dark:text-brand-cyan/90">
                          {srv.tagline}
                        </p>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {srv.description}
                        </p>

                        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-white/10">
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                            Key Deliverables:
                          </span>
                          <ul className="space-y-1.5">
                            {srv.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4 mt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {srv.tools.slice(0, 2).map((t) => (
                            <span
                              key={t}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-white/10"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/contact?service=data-entry-services&topic=${srv.id}`}
                          className="text-xs font-bold text-brand-electric dark:text-brand-cyan hover:underline flex items-center gap-1 shrink-0"
                        >
                          <span>Get Quote</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </Card>
                  </AnimateOnScroll>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. EXCEL SHEET & CLIENT DATA DEEP-DIVE + TOOLS MATRIX             */}
        {/* ================================================================= */}
        <section
          id="excel-and-client-data"
          className="section-blue py-16 sm:py-24 border-y border-slate-200/80 dark:border-blue-900/30"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-brand-cyan/30 bg-surface-elevated text-brand-cyan">
                  EXCEL &amp; CRM MASTERY
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Why Businesses Trust Nexovio With{" "}
                  <span className="bg-gradient-brand bg-clip-text text-transparent">
                    Excel Sheets &amp; Client Data
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Spreadsheets and client databases silently break when handled carelessly—broken formulas, duplicate contacts, inconsistent date formats, and missing phone codes derail reporting and sales outreach. Our specialists treat every cell and CRM property with engineering-grade discipline.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-white dark:bg-[#071328] border border-slate-200/90 dark:border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-brand-electric dark:text-brand-cyan font-bold text-sm">
                      <FileSpreadsheet className="w-4 h-4" />
                      <span>Excel Workbook Hygiene</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Clean headers, frozen validation lists, XLOOKUP/VLOOKUP joins, duplicate removal, split full names/addresses, and executive pivot summaries.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white dark:bg-[#071328] border border-slate-200/90 dark:border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-brand-electric dark:text-brand-cyan font-bold text-sm">
                      <Database className="w-4 h-4" />
                      <span>Client CRM Consistency</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Standardized company records, verified email/phone formatting, lifecycle stage tagging, and clean import mapping for HubSpot, Salesforce, and Zoho.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tools & Platforms Grid */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-brand-cyan/30 bg-white dark:bg-[#071328] p-6 sm:p-8 shadow-xl space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/10 pb-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-electric dark:text-brand-cyan">
                      Platforms, Tools &amp; Formats We Support
                    </span>
                    <Layers className="w-4 h-4 text-brand-cyan" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {DATA_ENTRY_TOOLS.map((tool) => (
                      <div
                        key={tool.name}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            {tool.name}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {tool.category}
                          </div>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-brand-cyan/10 border border-brand-cyan/25 flex items-center justify-between gap-4">
                    <div className="text-xs text-slate-700 dark:text-slate-200">
                      <strong className="text-slate-900 dark:text-white block">
                        Need custom Excel-to-CRM automation too?
                      </strong>
                      <span>
                        Our engineering team can automate recurring sheet imports via APIs &amp; AI.
                      </span>
                    </div>
                    <Link
                      href="/services/ai-automation-solutions"
                      className="text-xs font-bold text-brand-electric dark:text-brand-cyan hover:underline whitespace-nowrap shrink-0"
                    >
                      Explore Automation →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 5. 4-STEP QUALITY ASSURANCE & DELIVERY PROCESS                    */}
        {/* ================================================================= */}
        <section
          id="process"
          className="bg-white dark:bg-background py-16 sm:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateOnScroll variant="fadeUp">
              <SectionHeading
                badge="QUALITY ASSURANCE WORKFLOW"
                title="How We Guarantee 99.9% Accuracy"
                highlightText="On Every Hour Billed"
                description="From a zero-risk pilot sample to dual-reviewer verification and daily timesheet logs, our workflow keeps your data spotless and predictable."
                align="center"
              />
            </AnimateOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {DATA_ENTRY_PROCESS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl p-6 border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#071328] hover:border-brand-cyan/50 hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black font-mono text-brand-electric dark:text-brand-cyan">
                        {item.step}
                      </span>
                      <Award className="w-5 h-5 text-brand-cyan" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-white/10 text-[11px] font-semibold text-brand-electric dark:text-brand-cyan">
                    {item.deliverable}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. DATA SECURITY, NDA & CONFIDENTIALITY SECTION                   */}
        {/* ================================================================= */}
        <section
          id="security"
          className="section-blue py-16 sm:py-24 border-y border-slate-200/80 dark:border-blue-900/30"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Realistic Security Compliance Photo */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl border border-brand-cyan/30 bg-white dark:bg-[#071126] p-2.5 shadow-xl overflow-hidden group">
                  <div className="relative overflow-hidden rounded-xl h-[340px] sm:h-[420px] w-full bg-slate-900 keep-dark">
                    <Image
                      src={DATA_ENTRY_SECURITY_IMAGE.src}
                      alt={DATA_ENTRY_SECURITY_IMAGE.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>
              </div>

              {/* Security Copy */}
              <div className="lg:col-span-7 space-y-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-brand-cyan/30 bg-surface-elevated text-brand-cyan">
                  <Lock className="w-3.5 h-3.5" />
                  <span>CONFIDENTIALITY &amp; DATA PRIVACY</span>
                </span>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Strict NDA Protection for{" "}
                  <span className="bg-gradient-brand bg-clip-text text-transparent">
                    Client &amp; Financial Records
                  </span>
                </h2>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Client lists, vendor invoices, and financial workbooks are sensitive business assets. We enforce strict operational boundaries so your spreadsheets and CRM credentials never leave controlled environments.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    {
                      title: "Mutual NDA Before Access",
                      desc: "Formal confidentiality agreement signed prior to sharing any files or logins.",
                    },
                    {
                      title: "Role-Restricted CRM Logins",
                      desc: "Work directly inside your scoped workspace permissions with zero bulk export.",
                    },
                    {
                      title: "Encrypted File Transfers",
                      desc: "All XLSX, CSV, and PDF batches exchanged via secure, access-logged vaults.",
                    },
                    {
                      title: "Zero Third-Party Outsourcing",
                      desc: "100% handled in-house by vetted Nexovio specialists with clean purge policies.",
                    },
                  ].map((sec) => (
                    <div
                      key={sec.title}
                      className="p-4 rounded-xl bg-white dark:bg-[#071328] border border-slate-200/90 dark:border-white/10 flex items-start gap-3"
                    >
                      <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {sec.title}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
                          {sec.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 7. INDUSTRIES & USE CASES                                         */}
        {/* ================================================================= */}
        <section
          id="industries"
          className="bg-white dark:bg-background py-16 sm:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimateOnScroll variant="fadeUp">
              <SectionHeading
                badge="INDUSTRIES WE SERVE"
                title="Tailored Data Management Across"
                highlightText="High-Volume Industries"
                description="Explore how operations, finance, sales, and e-commerce teams delegate spreadsheet and client data management to Nexovio."
                align="center"
              />
            </AnimateOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {DATA_ENTRY_INDUSTRIES.map((ind) => {
                const IndIcon = INDUSTRY_ICONS[ind.title] || Users;
                return (
                  <div
                    key={ind.title}
                    className="p-6 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#071328] hover:border-brand-cyan/50 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-9 h-9 rounded-xl bg-brand-cyan/10 border border-brand-cyan/25 flex items-center justify-center text-brand-electric dark:text-brand-cyan">
                          <IndIcon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-brand-cyan/10 text-brand-electric dark:text-brand-cyan border border-brand-cyan/25">
                          {ind.badge}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {ind.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {ind.tasks}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-white/10 text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{ind.outcome}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 8. FAQ SECTION (AUTO-GENERATES FAQPAGE SCHEMA)                    */}
        {/* ================================================================= */}
        <FaqSection
          faqs={DATA_ENTRY_FAQS}
          badge="DATA ENTRY FAQS"
          title="Frequently Asked"
          highlightText="Questions"
          description="Clear answers on our USD hourly data entry charges ($4, $6 & $8/hr), Excel spreadsheet cleanup, CRM client data security, free pilot samples, and turnaround times."
          variant="white"
        />
      </div>
    </>
  );
}
