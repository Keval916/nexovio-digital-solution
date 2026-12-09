"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Clock,
  FileSpreadsheet,
  Database,
  FileText,
  ShoppingBag,
  Search,
  ShieldCheck,
  Lock,
  Quote,
  Star,
  Calendar,
  Users,
  Rocket,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { MagneticSpotlightCard } from "@/src/components/home/MotionPrimitives";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface FeaturedArticleItem {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  featuredImage?: string;
  publishedAt?: string;
  sitemapPriority?: number;
  isNew?: boolean;
  isFeatured?: boolean;
}

const DATA_OPS_ITEMS = [
  {
    icon: FileSpreadsheet,
    title: "Excel & Google Sheets Formatting",
    desc: "Multi-tab consolidation, lookup formulas, duplicate cleanup, and uniform schema validation.",
  },
  {
    icon: Database,
    title: "Client & CRM Record Maintenance",
    desc: "Keep HubSpot, Salesforce, Zoho, and Airtable contact hierarchies deduplicated and accurate.",
  },
  {
    icon: FileText,
    title: "PDF, Invoice & Form Digitization",
    desc: "Turn scanned vendor bills, receipts, and manifests into clean import-ready CSV/XLSX tables.",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce Product & SKU Prep",
    desc: "Normalize supplier price lists, multi-variant attributes, and stock sheets for Shopify or WooCommerce.",
  },
  {
    icon: Search,
    title: "B2B Web Research & Verification",
    desc: "Verify company URLs, decision-maker titles, and prospect directories without automated noise.",
  },
  {
    icon: ShieldCheck,
    title: "99.9% Dual-Pass Human QA Audit",
    desc: "Secondary specialist spot verification under mutual NDA with transparent daily work logs.",
  },
];

const METHODOLOGY_STEPS = [
  {
    num: "01",
    tag: "Discover & Align",
    title: "Technical Audit, Buyer Goals & Architecture Spec",
    description:
      "We map business bottlenecks, audit existing search equity, verify edge cases, and lock clear architecture milestones before writing code.",
    deliverable: "Architecture Spec & KPI Blueprint",
    image: "/images/home/approach-product-team.webp",
    imageAlt:
      "Product strategists and UX leads reviewing wireframe flowcharts around studio table",
  },
  {
    num: "02",
    tag: "Prototype & Design",
    title: "Interactive Figma Systems & Brand Identity",
    description:
      "Stakeholders test clickable user journeys across desktop and mobile early, validating hierarchy and usability prior to sprint execution.",
    deliverable: "Tokenized Figma Prototype System",
    image: "/images/services/ui-ux-design-studio-team.jpg",
    imageAlt:
      "Product designers collaborating over responsive wireframes and UI tokens on dual displays",
  },
  {
    num: "03",
    tag: "Engineer & Integrate",
    title: "Clean Full-Stack Code, APIs & AI Pipelines",
    description:
      "Senior engineers ship modular Next.js, Node/Python, CMS, CRM webhooks, and retrieval/agentic workflows via staging milestones.",
    deliverable: "Staging Build & API Integration Suite",
    image: "/images/services/web-development/web-dev-hero.jpg",
    imageAlt:
      "Senior engineer writing full-stack Next.js TypeScript application on ultrawide monitor",
  },
  {
    num: "04",
    tag: "Launch & Scale",
    title: "Zero-Downtime Cutover & Search Optimization",
    description:
      "Automated Lighthouse checks, redirect governance, telemetry tracking, and post-launch iterations safeguard organic rankings and speed.",
    deliverable: "Production Deployment + Growth Telemetry",
    image:
      "/images/case-studies/hub/case-studies-hero-happy-client-team-project-success-hd.jpg",
    imageAlt:
      "Client and engineering director celebrating verified production project launch",
  },
];

const HORIZONTAL_CASE_STUDIES = [
  {
    slug: "b2b-digital-platform",
    num: "01",
    client: "Apex Cloud Systems",
    service: "Custom Web & Programmatic SEO",
    title: "Rebuilding an Enterprise SaaS Engine for Sub-Second Speed",
    metricPrimary: "+240% Demo Signups",
    metricSecondary: "+310% Organic Traffic • 0.8s LCP",
    approach:
      "Engineered a clean Next.js edge platform with 500+ structured intent pages and an interactive cloud ROI estimator.",
    image:
      "/images/case-studies/b2b-digital-platform/ui-ux-designer-enterprise-saas-desk.jpg",
    imageAlt:
      "Software architect reviewing Apex Cloud Systems SaaS code and telemetry",
  },
  {
    slug: "fintech-mobile-app",
    num: "02",
    client: "Strata Financial",
    service: "React Native Mobile & Product UX",
    title: "Cross-Platform Mobile Banking Built for Rapid Biometric KYC",
    metricPrimary: "+42% KYC Completion",
    metricSecondary: "99.98% Crash-Free • 4.8★ App Rating",
    approach:
      "Unified iOS and Android under React Native TypeScript paired with sub-90s biometric identity onboarding.",
    image:
      "/images/case-studies/fintech-mobile-app/ui-ux-designer-fintech-mobile-app-desk.jpg",
    imageAlt:
      "Mobile product designer testing Strata Financial banking UI in studio",
  },
  {
    slug: "parts-connexion",
    num: "03",
    client: "Parts Connexion",
    service: "E-Commerce Architecture & SEO",
    title: "Scaling a 40,000+ SKU Storefront With Instant Filtering",
    metricPrimary: "+60% Website Traffic",
    metricSecondary: "0.9s Mobile LCP • +45% Inquiries",
    approach:
      "Re-engineered responsive category taxonomy, vehicle fitment search, and mobile checkout conversion flow.",
    image:
      "/images/case-studies/parts-connexion/parts-connexion-consultation-strategy-desk.jpg",
    imageAlt:
      "Digital commerce strategist analyzing Parts Connexion storefront analytics",
  },
  {
    slug: "lumina-health-patient-experience",
    num: "04",
    client: "Lumina Health",
    service: "Accessible Web Portal & UI/UX",
    title: "Telemedicine Triage Cutting Patient Intake Drop-Off by 46%",
    metricPrimary: "-46% Drop-Off Rate",
    metricSecondary: "98.2% Booking Completion • 78s Flow",
    approach:
      "Designed a conversational 4-step accessible intake flow with automated insurance validation.",
    image: "/images/home/free-website-audit-workspace.webp",
    imageAlt:
      "Specialist auditing healthcare web portal accessibility and speed metrics",
  },
  {
    slug: "pulse-logistics-organic-growth-engine",
    num: "05",
    client: "Pulse Logistics",
    service: "Programmatic Corridor SEO & Web",
    title: "Ranking High-Intent Freight Corridors Nationwide",
    metricPrimary: "+210% Freight Quotes",
    metricSecondary: "100 / 100 Lighthouse SEO • $28.5k/mo Traffic Value",
    approach:
      "Built dynamic regional freight lane hubs paired with an instant commercial spot-rate quote calculator.",
    image:
      "/images/case-studies/hub/case-studies-hero-happy-client-team-project-success-hd.jpg",
    imageAlt:
      "Operations and digital growth leads celebrating Pulse Logistics SEO milestone",
  },
];

const HUMAN_CLIENT_VOICES = [
  {
    author: "Michael Roberts",
    role: "Founder",
    company: "Parts Connexion",
    category: "Automotive E-Commerce & Next.js",
    result: "0.9s Mobile LCP • Cart Abandonment Cut to 32.1%",
    quote:
      "Nexovio delivered a modern, user-friendly website that perfectly fits our brand and business needs. Mobile load times dropped from 4.8s to 0.9s LCP, cart abandonment fell from 68.4% to 32.1%, and we've seen +60% website traffic and +45% more qualified inquiries since launch.",
    portrait:
      "/images/case-studies/parts-connexion/michael-roberts-founder-parts-connexion.jpg",
    portraitAlt: "Portrait of Michael Roberts Founder of Parts Connexion",
  },
  {
    author: "Marcus Vance",
    role: "Founder & Operations Director",
    company: "Infiniti Home Comfort",
    category: "HVAC Booking Platform & Local SEO",
    result: "+185% Organic Leads • +54% Online Bookings",
    quote:
      "Nexovio delivered exactly what our business needed to scale. Our online booking rate grew +54%, organic leads surged +185% with Top 3 local map pack rankings, and mobile page speed dropped from 5.2s to 0.7s with zero downtime during peak summer heatwaves.",
    portrait:
      "/images/case-studies/infiniti-home-comfort/marcus-vance-founder-infiniti-home-comfort.jpg",
    portraitAlt:
      "Portrait of Marcus Vance Founder of Infiniti Home Comfort",
  },
  {
    author: "Dr. Amanda Chen",
    role: "Chief Medical Officer",
    company: "Lumina Health",
    category: "Telemedicine Portal & WCAG UX",
    result: "-46% Intake Abandonment • 98.2% Completion",
    quote:
      "Nexovio redesigned our clinical onboarding around patient clarity and accessibility. Cutting intake time down to 78 seconds directly removed our biggest barrier to scheduling care on mobile phones.",
    portrait:
      "/images/case-studies/lumina-health-patient-experience/dr-amanda-chen-cmo-lumina-health.jpg",
    portraitAlt: "Portrait of Dr. Amanda Chen CMO of Lumina Health",
  },
];

// =========================================================================
// 05. OPPOSED SCROLL PARALLAX TWO-PHOTO DATA ENTRY BAND (NO PRICING)
// =========================================================================
export function DataEntryEditorialBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const backPhotoRef = useRef<HTMLDivElement>(null);
  const frontPhotoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !backPhotoRef.current || !frontPhotoRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        backPhotoRef.current,
        { y: -18 },
        {
          y: 18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        frontPhotoRef.current,
        { y: 36 },
        {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="data-entry-services"
      ref={sectionRef}
      aria-label="Dedicated Data Entry, Excel Sheet & Client Data Operations"
      className="py-16 sm:py-24 bg-background overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT: Dual Opposing-Parallax Realistic Human Photos */}
          <div className="lg:col-span-6 relative py-4">
            <div
              ref={backPhotoRef}
              className="relative rounded-[2rem] overflow-hidden border border-border-subtle shadow-2xl aspect-[4/3] bg-slate-900 keep-dark"
            >
              <Image
                src="/images/services/data-entry/data-quality-assurance-audit-team.jpg"
                alt="Data quality assurance team auditing spreadsheet metrics and client datasets"
                fill
                sizes="(max-width: 1024px) 100vw, 580px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/85 keep-dark backdrop-blur-md border border-brand-cyan/40 text-xs font-mono font-bold text-white keep-white">
                <Lock className="w-3.5 h-3.5 text-brand-cyan" />
                <span>Mutual NDA • 99.9% Verified Accuracy</span>
              </div>
            </div>

            <div
              ref={frontPhotoRef}
              className="hidden sm:block absolute -bottom-6 -right-4 w-64 rounded-2xl overflow-hidden border-4 border-background shadow-2xl bg-slate-900 keep-dark z-20"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/services/data-entry/pdf-invoice-document-data-entry.jpg"
                  alt="Operations specialist digitizing vendor invoices and Excel financial ledgers"
                  fill
                  sizes="260px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 right-3 text-[11px] font-mono font-bold text-white keep-white">
                  Daily Logs &amp; Dual-Pass Audit
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Magnetic Data Capability Cards (Zero Pricing on Home) */}
          <div className="lg:col-span-6 space-y-6 text-left lg:pl-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider border border-brand-cyan/30 bg-brand-cyan/10 text-brand-bright">
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>BACK-OFFICE DATA OPERATIONS</span>
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              Dedicated Specialists for{" "}
              <span className="bg-gradient-brand bg-clip-text text-transparent">
                Excel Sheets &amp; Client Data
              </span>
            </h2>

            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Free your internal staff from messy spreadsheets, duplicate CRM records, scanned PDFs, and backlog product uploads. Our trained operations specialists manage recurring records cleanly under strict confidentiality.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {DATA_OPS_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0.85, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="group"
                  >
                    <MagneticSpotlightCard
                      className="p-4 rounded-2xl border border-border-subtle bg-surface-elevated hover:border-brand-bright/50 space-y-1.5 h-full"
                      tiltStrength={3}
                    >
                      <div className="flex items-center gap-2.5 relative z-20">
                        <Icon className="w-4 h-4 text-brand-bright shrink-0" />
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-muted leading-snug relative z-20">
                        {item.desc}
                      </p>
                    </MagneticSpotlightCard>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-2">
              <Button
                href="/services/data-entry-services"
                variant="primary"
                size="lg"
                trackingName="home_data_entry_explore"
                trackingLocation="home_data_entry_band"
                icon={<ArrowRight className="w-4 h-4" />}
                className="shadow-glow"
              >
                Explore Data Entry Services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 06. ANIMATED SCRUB TIMELINE + STICKY PEELING HUMAN STAGE
// =========================================================================
export function StickyMethodologyShowcase() {
  const [activePhase, setActivePhase] = useState(0);
  const processRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!processRef.current) return;
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>("[data-process-step]");
      steps.forEach((step, idx) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActivePhase(idx),
          onEnterBack: () => setActivePhase(idx),
        });
      });

      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: processRef.current,
              start: "top 35%",
              end: "bottom 70%",
              scrub: true,
            },
          }
        );
      }
    }, processRef);

    return () => ctx.revert();
  }, []);

  const currentPhase = METHODOLOGY_STEPS[activePhase];

  return (
    <section
      id="process"
      ref={processRef}
      aria-label="4-Phase Sticky Engineering Process"
      className="py-16 sm:py-24 bg-surface-subtle/50 border-y border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 sm:mb-16 space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider border border-brand-cyan/30 bg-surface-elevated text-brand-bright">
            DISCIPLINED STUDIO WORKFLOW
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Four Transparent Stages From{" "}
            <span className="bg-gradient-brand bg-clip-text text-transparent">
              Discovery to Live Scale
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Scroll Chapters Beside Scrubbed Vertical Line */}
          <div className="lg:col-span-6 relative lg:pl-7 space-y-6 lg:space-y-10">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-border-subtle overflow-hidden"
            >
              <div
                ref={timelineLineRef}
                className="w-full h-full bg-gradient-to-b from-brand-bright via-brand-cyan to-emerald-400 origin-top"
              />
            </div>

            {METHODOLOGY_STEPS.map((phase, idx) => {
              const isActive = activePhase === idx;
              return (
                <motion.div
                  key={phase.num}
                  data-process-step={idx}
                  onMouseEnter={() => setActivePhase(idx)}
                  onClick={() => setActivePhase(idx)}
                  initial={{ opacity: 0.85, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className={cn(
                    "relative px-6 py-6 rounded-2xl border transition-all duration-500 cursor-pointer",
                    isActive
                      ? "bg-surface-elevated border-brand-bright shadow-lg"
                      : "bg-background/60 border-border-subtle opacity-80 hover:opacity-100"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center justify-center text-xs font-mono font-extrabold px-3 py-1 rounded-full mb-3",
                      isActive
                        ? "bg-gradient-brand text-white keep-white shadow-sm"
                        : "bg-surface-subtle text-muted"
                    )}
                  >
                    PHASE {phase.num} • {phase.tag}
                  </span>

                  <div className="lg:hidden relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-slate-900 keep-dark">
                    <Image
                      src={phase.image}
                      alt={phase.imageAlt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-3">
                    {phase.description}
                  </p>
                  <div className="text-xs font-mono font-bold text-brand-bright">
                    Output → {phase.deliverable}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT: Sticky Peeling 3D AnimatePresence Photo Stage */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative w-full h-[520px] rounded-[2rem] overflow-hidden border border-border-subtle shadow-2xl bg-slate-900 keep-dark">
              <AnimatePresence mode="sync">
                <motion.div
                  key={currentPhase.num}
                  initial={{
                    clipPath: "inset(0% 100% 0% 0% round 20px)",
                    scale: 1.07,
                    opacity: 0.2,
                  }}
                  animate={{
                    clipPath: "inset(0% 0% 0% 0% round 0px)",
                    scale: 1,
                    opacity: 1,
                  }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentPhase.image}
                    alt={currentPhase.imageAlt}
                    fill
                    sizes="(max-width: 1280px) 48vw, 600px"
                    className="object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/45 to-slate-950/15"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(2, 6, 23, 0.94) 0%, rgba(2, 6, 23, 0.52) 48%, rgba(2, 6, 23, 0.14) 100%)",
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-5 left-5 z-20 px-4 py-1.5 rounded-full bg-slate-950/85 keep-dark backdrop-blur-md border border-white/15 keep-border text-xs font-mono font-bold text-brand-cyan">
                Stage {currentPhase.num} of 04 — {currentPhase.tag}
              </div>

              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`phase-copy-${currentPhase.num}`}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-1.5"
                  >
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 block">
                      Deliverable: {currentPhase.deliverable}
                    </span>
                    <h3 className="text-2xl font-extrabold text-white keep-white">
                      {currentPhase.title}
                    </h3>
                    <p className="text-sm text-slate-200 keep-slate">
                      {currentPhase.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 07. GSAP PINNED HORIZONTAL SCROLL CASE STUDIES GALLERY (DESKTOP) + SWIPE MOBILE
// =========================================================================
export function CaseStudiesVisualStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const horizontalBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !runwayRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const runway = runwayRef.current!;
        const track = trackRef.current!;
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 140);

        // Size the outer scroll runway without mutating DOM hierarchy (avoids GSAP pin-spacer removeChild crashes on Next.js route changes)
        const syncRunwayHeight = () => {
          const distance = Math.max(900, getScrollDistance());
          runway.style.height = `${Math.round(window.innerHeight + distance)}px`;
        };
        syncRunwayHeight();
        ScrollTrigger.addEventListener("refreshInit", syncRunwayHeight);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: runway,
            start: "top 84px",
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        if (horizontalBarRef.current) {
          gsap.fromTo(
            horizontalBarRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: runway,
                start: "top 84px",
                end: "bottom bottom",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", syncRunwayHeight);
          runway.style.height = "";
        };
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="trust"
      ref={sectionRef}
      aria-label="Verified Client Case Studies Horizontal Showcase"
      className="bg-background overflow-x-clip"
    >
      <div ref={runwayRef} className="relative">
        <div className="py-16 sm:py-20 lg:py-8 lg:sticky lg:top-[84px] lg:h-[calc(100vh-84px)] lg:flex lg:flex-col lg:justify-center overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-bright block">
                  HORIZONTAL CASE STUDY STAGE • SCROLL TO GLIDE
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Case Studies Proven in{" "}
                  <span className="bg-gradient-brand bg-clip-text text-transparent">
                    Live Production
                  </span>
                </h2>
              </div>

              <Button
                href="/case-studies"
                variant="secondary"
                size="md"
                trackingName="homepage_view_all_case_studies"
                trackingLocation="case_studies_stage"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                View All 7 Case Studies
              </Button>
            </div>

            {/* Horizontal Scrub Progress Bar */}
            <div className="hidden lg:block mt-5 h-[3px] w-full rounded-full bg-border-subtle overflow-hidden">
              <div
                ref={horizontalBarRef}
                className="h-full w-full bg-gradient-brand origin-left"
              />
            </div>
          </div>

          {/* Horizontal Card Track (Sticky Runway Scrub on Desktop, Horizontal Snap on Mobile) */}
          <div className="pl-4 sm:pl-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] w-full">
            <div
              ref={trackRef}
              className="flex lg:flex-nowrap gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 lg:pb-2 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
            >
              {HORIZONTAL_CASE_STUDIES.map((cs) => (
                <div
                  key={cs.slug}
                  className="shrink-0 w-[86vw] sm:w-[460px] lg:w-[540px] snap-start group"
                >
                  <Link href={`/case-studies/${cs.slug}`} className="block h-full">
                    <MagneticSpotlightCard
                      className="relative rounded-[2rem] overflow-hidden border border-border-subtle shadow-2xl bg-slate-900 keep-dark h-[430px] sm:h-[470px]"
                      tiltStrength={3}
                    >
                      <Image
                        src={cs.image}
                        alt={cs.imageAlt}
                        fill
                        sizes="(max-width: 768px) 86vw, 540px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-slate-950/15" />

                      <div className="absolute top-5 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-slate-950/85 keep-dark border border-white/15 keep-border text-xs font-mono font-bold text-brand-cyan">
                          {cs.num} • {cs.service}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-xs font-mono font-bold text-emerald-300">
                          {cs.metricPrimary}
                        </span>
                      </div>

                      <div className="absolute bottom-6 left-6 right-6 z-20 space-y-2.5">
                        <span className="text-xs font-mono font-bold text-brand-cyan block">
                          {cs.client} — {cs.metricSecondary}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white keep-white leading-snug">
                          {cs.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-200 keep-slate line-clamp-2 leading-relaxed">
                          {cs.approach}
                        </p>
                        <div className="pt-2 inline-flex items-center gap-1.5 text-xs font-bold text-brand-cyan group-hover:text-white keep-white transition-colors">
                          <span>Read Full Case Study</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </MagneticSpotlightCard>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 08. 3D STACKING TESTIMONIAL DECK + ENGAGEMENT & AGENCY PARTNERSHIP SPLIT
// =========================================================================
export function HumanVoicesAndPartnershipSection({
  onOpenModal,
}: {
  onOpenModal?: () => void;
}) {
  const [voiceIdx, setVoiceIdx] = useState(0);
  const currentVoice = HUMAN_CLIENT_VOICES[voiceIdx];

  const handleNextVoice = () => {
    setVoiceIdx((prev) => (prev + 1) % HUMAN_CLIENT_VOICES.length);
  };
  const handlePrevVoice = () => {
    setVoiceIdx(
      (prev) =>
        (prev - 1 + HUMAN_CLIENT_VOICES.length) % HUMAN_CLIENT_VOICES.length
    );
  };

  return (
    <section
      id="testimonials"
      aria-label="Client Founder Testimonials & Engagement Models"
      className="py-16 sm:py-24 bg-surface-subtle/40 border-y border-border-subtle overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part A: Interactive 3D Card-Stack Portrait Testimonial Stage */}
        <div className="rounded-[2rem] border border-border-subtle bg-surface-elevated p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Stacked 3D Portrait Cards */}
            <div className="lg:col-span-4 relative h-[340px] sm:h-[380px] flex items-center justify-center">
              {HUMAN_CLIENT_VOICES.map((item, idx) => {
                const offset =
                  (idx - voiceIdx + HUMAN_CLIENT_VOICES.length) %
                  HUMAN_CLIENT_VOICES.length;
                const isFront = offset === 0;
                return (
                  <motion.div
                    key={item.author}
                    onClick={() => setVoiceIdx(idx)}
                    animate={{
                      scale: isFront ? 1 : offset === 1 ? 0.93 : 0.86,
                      y: offset * 12,
                      x: offset * 10,
                      rotate: isFront ? 0 : offset === 1 ? 3 : -3,
                      opacity: isFront ? 1 : offset === 1 ? 0.8 : 0.5,
                      zIndex: HUMAN_CLIENT_VOICES.length - offset,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    className="absolute inset-x-2 inset-y-2 rounded-3xl overflow-hidden border border-border-subtle shadow-2xl bg-slate-900 keep-dark cursor-pointer"
                  >
                    <Image
                      src={item.portrait}
                      alt={item.portraitAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 z-10">
                      <div className="text-sm font-bold text-white keep-white">
                        {item.author}
                      </div>
                      <div className="text-xs text-slate-300 keep-slate">
                        {item.role}, {item.company}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Right: Spring Transition Quote Content + Deck Controls */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 text-amber-400">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="ml-2 text-xs font-mono font-bold text-brand-bright">
                    {currentVoice.result}
                  </span>
                </div>
                <span className="text-xs font-mono text-muted">
                  {currentVoice.category}
                </span>
              </div>

              <div className="relative min-h-[130px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentVoice.author}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Quote className="w-8 h-8 text-brand-cyan/30 mb-2" />
                    <blockquote className="text-lg sm:text-xl lg:text-2xl font-medium text-slate-900 dark:text-white leading-relaxed">
                      &ldquo;{currentVoice.quote}&rdquo;
                    </blockquote>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {HUMAN_CLIENT_VOICES.map((v, idx) => (
                    <button
                      key={v.author}
                      type="button"
                      onClick={() => setVoiceIdx(idx)}
                      className={cn(
                        "flex items-center gap-2 px-3.5 py-2 rounded-full border text-left transition-all cursor-pointer",
                        voiceIdx === idx
                          ? "border-brand-bright bg-brand-cyan/10"
                          : "border-border-subtle bg-background hover:border-border-highlight"
                      )}
                    >
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {v.company}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevVoice}
                    aria-label="Previous founder quote"
                    className="w-10 h-10 rounded-full border border-border-subtle bg-background hover:border-brand-bright flex items-center justify-center text-foreground transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextVoice}
                    aria-label="Next founder quote"
                    className="w-10 h-10 rounded-full border border-border-subtle bg-background hover:border-brand-bright flex items-center justify-center text-foreground transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: 3D Tilt Engagement Models + Agency Partnership Photo Showcase */}
        <div
          id="engagement"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-bright block">
              FLEXIBLE ENGAGEMENT MODELS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Partner How Your Stage Requires
            </h2>

            <div className="space-y-3.5 pt-2">
              {[
                {
                  icon: Rocket,
                  title: "Fixed-Scope Project Sprints (4–8 Weeks)",
                  desc: "Defined deliverables, milestone billing, full source-code ownership, and zero scope surprises for launches or rebuilds.",
                  badge: "Launch Ready",
                },
                {
                  icon: Users,
                  title: "Dedicated Senior Product Pod (Monthly)",
                  desc: "Senior React/Next.js, Python, UI/UX, or AI builders embedded straight into your Slack and GitHub with weekly shipped demos.",
                  badge: "Most Flexible",
                },
                {
                  icon: Zap,
                  title: "Technical SEO & Growth Retainers",
                  desc: "Continuous Core Web Vitals tuning, structured schema expansions, and conversion landing pages driving qualified leads.",
                  badge: "Compounding ROI",
                },
              ].map((eng) => {
                const Icon = eng.icon;
                return (
                  <div key={eng.title} className="group">
                    <MagneticSpotlightCard
                      className="p-5 rounded-2xl border border-border-subtle bg-surface-elevated flex items-start gap-4 hover:border-brand-bright/50 transition-colors"
                      tiltStrength={3}
                    >
                      <div className="w-11 h-11 rounded-xl bg-brand-cyan/10 text-brand-bright flex items-center justify-center shrink-0 relative z-20">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1 flex-1 relative z-20">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                            {eng.title}
                          </h3>
                          <span className="text-[11px] font-mono font-semibold text-brand-bright">
                            {eng.badge}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-muted leading-relaxed">
                          {eng.desc}
                        </p>
                      </div>
                    </MagneticSpotlightCard>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Button
                onClick={onOpenModal ? onOpenModal : undefined}
                href={!onOpenModal ? "/schedule-a-call" : undefined}
                variant="primary"
                size="md"
                trackingName="home_engagement_schedule"
                trackingLocation="engagement_split"
                icon={<Calendar className="w-4 h-4" />}
                className="cursor-pointer"
              >
                Book 20-Min Scope Call
              </Button>
              <Button
                href="/pricing"
                variant="secondary"
                size="md"
                trackingName="home_engagement_pricing"
                trackingLocation="engagement_split"
              >
                View Website Packages
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 group">
            <MagneticSpotlightCard
              className="relative rounded-[2rem] overflow-hidden border border-border-subtle shadow-xl bg-slate-900 keep-dark min-h-[360px] h-full"
              tiltStrength={3}
            >
              <Image
                src="/images/services/seo/seo-digital-marketing-specialist-laptop.jpg"
                alt="Agency strategist coordinating confidential white-label engineering delivery"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/20" />
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-brand-cyan/20 border border-brand-cyan/40 text-[11px] font-mono font-bold text-brand-cyan">
                  FOR AGENCIES • 100% NDA WHITE-LABEL
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white keep-white leading-snug">
                  Scale Agency Delivery Without Hiring Full-Time Overhead
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 keep-slate leading-relaxed">
                  Have a client project that needs Next.js, Shopify, UI/UX, or AI execution? Hire our in-house engineers behind your agency brand.
                </p>
                <Link
                  href="/agency-partnership"
                  className="inline-flex items-center gap-2 text-xs font-bold text-brand-cyan hover:text-white keep-white pt-1"
                >
                  <span>Hire Us for Client Builds</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </MagneticSpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 09. EDITORIAL ASYMMETRIC BLOG INSIGHTS GRID (MAGNETIC SPOTLIGHT CARDS)
// =========================================================================
export function EditorialInsightsGrid({
  articles,
}: {
  articles: FeaturedArticleItem[];
}) {
  const lead = articles[0];
  const secondary = articles.slice(1, 3);

  if (!lead) return null;

  return (
    <section
      id="insights"
      aria-label="Latest Engineering Guides and Insights"
      className="py-16 sm:py-24 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-bright block">
              ENGINEERING &amp; SEO PUBLICATIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Practical Guides from Our Studio
            </h2>
          </div>

          <Button
            href="/blog"
            variant="secondary"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
          >
            View All Articles
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 group">
            <Link href={`/blog/${lead.slug}`} className="block h-full">
              <MagneticSpotlightCard
                className="rounded-3xl border border-border-subtle bg-surface-elevated overflow-hidden flex flex-col justify-between shadow-sm hover:border-brand-bright/60 transition-all h-full"
                tiltStrength={3}
              >
                <div>
                  {lead.featuredImage && (
                    <div className="relative w-full aspect-[16/9] bg-slate-900 overflow-hidden">
                      <Image
                        src={lead.featuredImage}
                        alt={lead.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-8 space-y-3 relative z-20">
                    <div className="flex items-center gap-3 text-xs font-mono">
                      <span className="font-bold text-brand-bright uppercase">
                        {lead.category}
                      </span>
                      <span className="text-muted flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {lead.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-brand-bright transition-colors leading-snug">
                      {lead.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed line-clamp-2">
                      {lead.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 sm:px-8 pb-6 inline-flex items-center gap-1.5 text-xs font-bold text-brand-bright relative z-20">
                  <span>Read Technical Guide</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </MagneticSpotlightCard>
            </Link>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondary.map((art) => (
              <div key={art.slug} className="group flex-1">
                <Link href={`/blog/${art.slug}`} className="block h-full">
                  <MagneticSpotlightCard
                    className="rounded-3xl border border-border-subtle bg-surface-elevated p-6 flex flex-col justify-between shadow-sm hover:border-brand-bright/60 transition-all h-full"
                    tiltStrength={4}
                  >
                    <div className="space-y-2.5 relative z-20">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono">
                        <span className="font-bold text-brand-bright uppercase">
                          {art.category}
                        </span>
                        <span className="text-muted">{art.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-bright transition-colors leading-snug">
                        {art.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted leading-relaxed line-clamp-3">
                        {art.excerpt}
                      </p>
                    </div>
                    <div className="pt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-bright relative z-20">
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </MagneticSpotlightCard>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
