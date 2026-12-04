"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calculator,
  Check,
  DollarSign,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { AnimateOnScroll } from "@/src/components/ui/AnimateOnScroll";
import {
  DATA_ENTRY_HOURLY_PLANS,
  DATA_ENTRY_HOUR_PACKS,
  DATA_ENTRY_SECURITY_IMAGE,
} from "@/src/data/data-entry";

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

export function DataEntryPricingPanels() {
  // Interactive Hourly Estimator State (USD only: $4, $6, $8 tiers)
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    "excel-client-data"
  );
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

  return (
    <>
      {/* USD HOURLY RATES ($4, $6, $8) & INTERACTIVE ESTIMATOR */}
      <section
        id="hourly-rates"
        className="section-blue py-16 sm:py-24 border-y border-slate-200/80 dark:border-blue-900/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll variant="fadeUp">
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-brand-cyan/30 bg-white dark:bg-brand-cyan/10 text-brand-electric dark:text-brand-cyan">
                <DollarSign className="w-3.5 h-3.5" />
                <span>TRANSPARENT USD PRICING • NO HIDDEN FEES</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Simple Hourly Rates:{" "}
                <span className="bg-gradient-brand bg-clip-text text-transparent">
                  $4, $6 &amp; $8 Per Hour
                </span>
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                All data entry engagements are billed transparently in US Dollars
                ($). Start at $4/hr for standard entry or lock in 10% to 20%
                volume discounts with monthly hour blocks.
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

          {/* Minimum Hours & Free Sample Batch Clarity Box */}
          <div className="mt-8 rounded-2xl border border-brand-cyan/30 bg-white/90 dark:bg-[#071328]/90 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1.5 text-left">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-brand-bright">
                Minimum Commitment &amp; Free Trial Batch Scope
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <strong>Minimum start:</strong> 5 hours for one-off sheet cleanup ($20 USD at $4/hr) or 10-hour Starter Pilot — zero long-term contracts. <strong>Free sample:</strong> send up to <strong>20–30 sample rows</strong> and receive cleaned XLSX/CSV formatting plus exact hourly speed benchmarks before committing paid hours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                href="/contact?service=data-entry-services&plan=standard-data-entry&hours=5&topic=20-30-Row-Free-Trial-Batch"
                variant="outline"
                size="sm"
                trackingName="data_entry_trial_sample_cta"
                trackingLocation="data_entry_pricing_clarity"
                icon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Request 20–30 Row Trial Batch
              </Button>
            </div>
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
                    Select your service tier ($4, $6, or $8/hr) and estimated
                    hours. Volume discounts apply automatically at 40, 80, and
                    160 hours.
                  </p>
                </div>

                {/* Tier Selector Pills */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    Choose Service Tier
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
                      Select Estimated Hours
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

      {/* DATA SECURITY, NDA & CONFIDENTIALITY SECTION */}
      <section
        id="security"
        className="py-14 sm:py-20 bg-background border-b border-border-subtle/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-brand-cyan/30 bg-white dark:bg-[#071126] p-2.5 shadow-xl overflow-hidden group">
                <div className="relative overflow-hidden rounded-xl h-[300px] sm:h-[360px] w-full bg-slate-900 keep-dark">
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

            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-brand-cyan/30 bg-surface-elevated text-brand-cyan">
                <Lock className="w-3.5 h-3.5" />
                <span>CONFIDENTIALITY &amp; DATA PRIVACY</span>
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Strict NDA Protection for{" "}
                <span className="bg-gradient-brand bg-clip-text text-transparent">
                  Client &amp; Financial Records
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Client lists, vendor invoices, and financial workbooks are
                sensitive assets. We enforce strict operational boundaries so
                your spreadsheets and CRM logins stay protected.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    title: "Mutual NDA Before Access",
                    desc: "Formal confidentiality agreement signed prior to sharing files.",
                  },
                  {
                    title: "Role-Restricted CRM Logins",
                    desc: "Work cleanly inside scoped workspace permissions with zero export.",
                  },
                  {
                    title: "Encrypted File Transfers",
                    desc: "All XLSX, CSV, and PDF batches exchanged via logged vaults.",
                  },
                  {
                    title: "Zero Third-Party Outsourcing",
                    desc: "100% handled in-house by vetted Nexovio specialists.",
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
    </>
  );
}
