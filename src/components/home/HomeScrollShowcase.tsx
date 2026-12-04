"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ShoppingBag,
  Palette,
  Cpu,
  TrendingUp,
  FileSpreadsheet,
  Sparkles,
  Layers,
  Smartphone,
  PenTool,
  Bot,
  MessageSquare,
  Zap,
  Search,
  BrainCircuit,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import {
  MagneticSpotlightCard,
  KineticWordCycle,
  AnimatedMetricValue,
} from "@/src/components/home/MotionPrimitives";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HERO_KINETIC_FOCUS = [
  "Next.js Web Applications",
  "High-Converting E-Commerce",
  "Citation-Backed RAG Search",
  "Autonomous AI Workflows",
  "Technical SEO Growth",
];

const CAPABILITY_TICKER_ITEMS = [
  { label: "Custom Web Development", icon: Code2 },
  { label: "E-Commerce Storefronts", icon: ShoppingBag },
  { label: "UI/UX & Figma Systems", icon: Palette },
  { label: "Mobile App Engineering", icon: Smartphone },
  { label: "AI Search & RAG Systems", icon: Search },
  { label: "Autonomous AI Agents", icon: Bot },
  { label: "Technical SEO & Growth", icon: TrendingUp },
  { label: "Data Entry & CRM Ops", icon: FileSpreadsheet },
];

const HERO_AVATARS = [
  {
    src: "/images/case-studies/parts-connexion/michael-roberts-founder-parts-connexion.jpg",
    alt: "Michael Roberts founder portrait",
  },
  {
    src: "/images/case-studies/lumina-health-patient-experience/dr-amanda-chen-cmo-lumina-health.jpg",
    alt: "Dr. Amanda Chen executive portrait",
  },
  {
    src: "/images/case-studies/infiniti-home-comfort/marcus-vance-founder-infiniti-home-comfort.jpg",
    alt: "Marcus Vance founder portrait",
  },
];

interface StickySlideItem {
  num: string;
  title: string;
  discipline: string;
  headline: string;
  description: string;
  outcomes: string[];
  href: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  metricPill: string;
}

const STICKY_CAPABILITY_SLIDES: StickySlideItem[] = [
  {
    num: "01",
    title: "Custom Web & SaaS",
    discipline: "WEB ENGINEERING",
    headline: "Full-Stack Next.js Websites, Portals & APIs",
    description:
      "Fast, maintainable business platforms and multi-tenant SaaS applications engineered cleanly with React, TypeScript, and PostgreSQL.",
    outcomes: [
      "Server-rendered speeds hitting green Core Web Vitals",
      "Resilient CRM, ERP, and Stripe API synchronization",
      "100% client Git repository & intellectual property ownership",
    ],
    href: "/services/web-development",
    ctaLabel: "Explore Web Development",
    image: "/images/services/web-development/web-dev-hero.jpg",
    imageAlt:
      "Senior engineer developing custom Next.js web application on ultrawide monitor",
    metricPill: "Sub-1s LCP Architecture",
  },
  {
    num: "02",
    title: "E-Commerce Stores",
    discipline: "DIGITAL COMMERCE",
    headline: "High-Converting Shopify & Headless Storefronts",
    description:
      "Revenue-focused online stores engineered for rapid mobile browsing, instant multi-SKU filtering, and friction-free express checkout.",
    outcomes: [
      "Bespoke Shopify, WooCommerce & Next.js storefront builds",
      "Automated inventory, shipping, and tax ledger hooks",
      "Clean canonical rules & rich Product schema markup",
    ],
    href: "/services/ecommerce-development",
    ctaLabel: "Explore E-Commerce Dev",
    image:
      "/images/case-studies/parts-connexion/ui-ux-designer-automotive-ecommerce-desk.jpg",
    imageAlt:
      "Storefront engineer structuring multi-category e-commerce product layouts in studio",
    metricPill: "Faster Mobile Checkout",
  },
  {
    num: "03",
    title: "UI/UX & Web Design",
    discipline: "PRODUCT & BRAND UX",
    headline: "Intuitive Figma Systems & Conversion Interfaces",
    description:
      "Simplifying complex SaaS workflows, multi-step onboarding funnels, and corporate landing journeys validated prior to engineering.",
    outcomes: [
      "Interactive clickable prototypes tested with real buyers",
      "WCAG-compliant contrast across light & dark themes",
      "Tokenized React & Tailwind component specifications",
    ],
    href: "/services/ui-ux-design",
    ctaLabel: "Explore UI/UX Design",
    image: "/images/services/ui-ux-design-studio-team.jpg",
    imageAlt:
      "Product UI/UX designers collaborating on SaaS component systems and mobile flows",
    metricPill: "-46% Drop-Off Tested",
  },
  {
    num: "04",
    title: "AI Search, RAG & Agents",
    discipline: "APPLIED AI & RAG",
    headline: "Citation-Backed Knowledge AI & Safe Tool Agents",
    description:
      "Turn internal PDFs, Confluence wikis, and SQL records into cited answers alongside deterministic workflow agents with human approvals.",
    outcomes: [
      "Hybrid vector + BM25 search with document ACL security",
      "Automated invoice parsing, ticket triage & CRM routing",
      "Strict JSON validation & zero-data-retention guardrails",
    ],
    href: "/services/ai-search-rag",
    ctaLabel: "Explore AI & RAG Systems",
    image: "/images/services/generative-ai/genai-process-collaboration.jpg",
    imageAlt:
      "AI architects planning enterprise RAG vector retrieval and agent systems at glass board",
    metricPill: "Cited Grounded Answers",
  },
  {
    num: "05",
    title: "SEO & Organic Growth",
    discipline: "TECHNICAL SEARCH",
    headline: "Code-Level Technical SEO & Qualified Lead Growth",
    description:
      "Combine crawlability fixes, clean canonical hierarchies, structured JSON-LD schema, and commercial search pages built to rank and convert.",
    outcomes: [
      "Search-intent URL mapping preventing keyword cannibalization",
      "Verified Service, FAQ, Article & Speakable schema graphs",
      "GA4 conversion tracking & Calendly booking attribution",
    ],
    href: "/services/seo-digital-marketing",
    ctaLabel: "Explore SEO Services",
    image: "/images/blog/mastering-core-web-vitals-performance.webp",
    imageAlt:
      "Performance engineer inspecting real-time green Core Web Vitals speed telemetry",
    metricPill: "+185% Lead Benchmark",
  },
  {
    num: "06",
    title: "Data Entry & CRM Ops",
    discipline: "BACK-OFFICE DATA",
    headline: "Accurate Excel Spreadsheets & Client Record Hygiene",
    description:
      "Trained virtual data specialists maintaining spotless multi-tab workbooks, clean HubSpot/Salesforce CRMs, and verified supplier catalogs.",
    outcomes: [
      "Dedicated human formatting, PDF capture & deduplication",
      "Dual-pass 99.9% QA verification under mutual NDA",
      "Daily progress logs seamlessly supporting internal teams",
    ],
    href: "/services/data-entry-services",
    ctaLabel: "Explore Data Entry Services",
    image:
      "/images/services/data-entry/client-crm-database-management-team.jpg",
    imageAlt:
      "Data operations specialists auditing client CRM metrics and spreadsheets on tablet",
    metricPill: "99.9% Verified QA",
  },
];

interface DirectoryItem {
  name: string;
  href: string;
  category: "core" | "ai";
  summary: string;
  icon: React.ElementType;
}

const ALL_SERVICES_DIRECTORY: DirectoryItem[] = [
  {
    name: "Custom Web Development",
    href: "/services/web-development",
    category: "core",
    summary: "Next.js apps, SaaS client portals, WordPress & scalable APIs.",
    icon: Code2,
  },
  {
    name: "E-Commerce Development",
    href: "/services/ecommerce-development",
    category: "core",
    summary: "Shopify Plus, WooCommerce HPOS & headless high-SKU catalogs.",
    icon: ShoppingBag,
  },
  {
    name: "Website Design Services",
    href: "/services/web-design",
    category: "core",
    summary: "Conversion-focused corporate redesigns and landing systems.",
    icon: Layers,
  },
  {
    name: "UI/UX Design Systems",
    href: "/services/ui-ux-design",
    category: "core",
    summary: "UX research, interactive Figma prototypes & product UI tokens.",
    icon: Palette,
  },
  {
    name: "Mobile App Development",
    href: "/services/mobile-app-development",
    category: "core",
    summary: "iOS & Android React Native apps with offline sync & biometrics.",
    icon: Smartphone,
  },
  {
    name: "Graphic Design & Branding",
    href: "/services/graphic-design",
    category: "core",
    summary: "Logo identity systems, pitch decks, packaging & social creative.",
    icon: PenTool,
  },
  {
    name: "SEO & Digital Marketing",
    href: "/services/seo-digital-marketing",
    category: "core",
    summary: "Technical SEO code fixes, schema markup & qualified lead growth.",
    icon: TrendingUp,
  },
  {
    name: "Data Entry & Excel Ops",
    href: "/services/data-entry-services",
    category: "core",
    summary: "Spreadsheet formatting, CRM hygiene, PDF capture & catalog prep.",
    icon: FileSpreadsheet,
  },
  {
    name: "Custom AI Development",
    href: "/services/ai-development",
    category: "ai",
    summary: "Private ML scoring, OCR document vision & isolated cloud endpoints.",
    icon: Cpu,
  },
  {
    name: "Generative AI & LLMs",
    href: "/services/generative-ai-development",
    category: "ai",
    summary: "Custom SaaS copilots, structured generation & prompt eval suites.",
    icon: BrainCircuit,
  },
  {
    name: "AI Search & RAG Solutions",
    href: "/services/ai-search-rag",
    category: "ai",
    summary: "Hybrid vector search with ACL permissions & clickable citations.",
    icon: Search,
  },
  {
    name: "AI Agent Development",
    href: "/services/ai-agent-development",
    category: "ai",
    summary: "Multi-step state-graph tool agents with human-in-loop approvals.",
    icon: Bot,
  },
  {
    name: "AI Chatbot Development",
    href: "/services/ai-chatbot-development",
    category: "ai",
    summary: "24/7 website, WhatsApp & Slack assistants synced to CRM/orders.",
    icon: MessageSquare,
  },
  {
    name: "AI Automation Solutions",
    href: "/services/ai-automation-solutions",
    category: "ai",
    summary: "Invoice extraction, ticket triage & resilient webhook orchestration.",
    icon: Zap,
  },
];

// =========================================================================
// 01. KINETIC EDITORIAL SPLIT HERO + 3D MOUSE-TILT HUMAN STUDIO PHOTOGRAPHY
// =========================================================================
export function HeroEditorialSection({
  onOpenModal,
}: {
  onOpenModal?: () => void;
}) {
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageWrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".hero-parallax-img", {
        yPercent: 9,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: imageWrapRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, imageWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-18 bg-background">
      {/* Subtle animated ambient aura behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-gradient-radial from-brand-bright/15 via-brand-cyan/5 to-transparent blur-3xl opacity-75"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: High-Authority Editorial Pitch */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0.9, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider border border-brand-cyan/30 bg-brand-cyan/10 text-brand-bright dark:text-brand-cyan"
            >
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-ping" />
              <span>Nexovio Studio • Engineering &amp; Applied AI</span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl lg:text-[3.15rem] font-extrabold tracking-tight text-slate-900 dark:text-white !leading-[1.1]">
              Custom Web Development Company for{" "}
              <span className="bg-gradient-brand bg-clip-text text-transparent">
                Web Apps &amp; AI Automation
              </span>
            </h1>

            {/* Kinetic Sub-Capability Highlight Strip */}
            <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100">
              <span className="text-muted font-medium">Specialized in:</span>
              <KineticWordCycle
                words={HERO_KINETIC_FOCUS}
                className="min-w-[215px]"
              />
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              We partner with ambitious companies and agencies worldwide to architect fast business websites, high-converting e-commerce stores, intuitive UI/UX systems, technical SEO growth engines, and production AI workflows.
            </p>

            {/* Primary CTA Stack */}
            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <Button
                onClick={onOpenModal ? onOpenModal : undefined}
                href={!onOpenModal ? "/contact" : undefined}
                variant="primary"
                size="lg"
                trackingName="hero_discuss_project"
                trackingLocation="hero_editorial"
                icon={<ArrowRight className="w-4 h-4" />}
                className="shadow-glow cursor-pointer"
              >
                Discuss Your Project
              </Button>

              <Button
                href="/case-studies"
                variant="secondary"
                size="lg"
                trackingName="hero_view_work"
                trackingLocation="hero_editorial"
              >
                Explore Live Case Studies
              </Button>
            </div>

            {/* Founder Avatars + Agency Link */}
            <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {HERO_AVATARS.map((av, idx) => (
                    <motion.div
                      key={av.src}
                      whileHover={{ y: -4, scale: 1.08, zIndex: 20 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      style={{ zIndex: 10 - idx }}
                      className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-background shadow-sm cursor-pointer"
                    >
                      <Image
                        src={av.src}
                        alt={av.alt}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
                <div className="text-xs leading-tight">
                  <span className="font-bold text-slate-900 dark:text-white block">
                    35+ Production Launches
                  </span>
                  <span className="text-muted">
                    US, UK, Canada, UAE &amp; Global Teams
                  </span>
                </div>
              </div>

              <Link
                href="/agency-partnership"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-bright hover:underline"
              >
                <span>White-Label Agency Delivery</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: 3D Tilt Human Photography Stage */}
          <div className="lg:col-span-6" ref={imageWrapRef}>
            <MagneticSpotlightCard
              className="rounded-[2rem] border border-border-subtle shadow-2xl bg-slate-900 keep-dark aspect-[4/3] sm:aspect-[16/12] group"
              tiltStrength={4}
            >
              <div className="hero-parallax-img absolute -inset-4">
                <Image
                  src="/images/home/hero-agency-collaboration.webp"
                  alt="Nexovio engineering and strategy team collaborating around campaign telemetry in studio"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent pointer-events-none" />

              {/* Floating Top Chip With Subtle Motion Bob */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 left-4 z-20 px-3.5 py-1.5 rounded-full bg-slate-950/85 keep-dark backdrop-blur-md border border-white/15 keep-border text-[11px] font-mono font-semibold text-white keep-white shadow-lg"
              >
                Senior Strategy • Design • Engineering
              </motion.div>

              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="hidden sm:flex absolute top-4 right-4 z-20 items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/40 text-[11px] font-mono font-bold text-emerald-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Green Core Web Vitals</span>
              </motion.div>

              {/* Bottom Editorial Overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-20 rounded-2xl bg-slate-950/85 keep-dark backdrop-blur-md border border-white/15 keep-border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-cyan block">
                    MEASURABLE CLIENT IMPACT
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-white keep-white">
                    +185% Organic Lead Growth &amp; Sub-1s Mobile Speed
                  </p>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-cyan hover:text-white keep-white shrink-0 transition-colors"
                >
                  <span>Explore 14 Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </MagneticSpotlightCard>
          </div>
        </div>

        {/* Hairline Editorial AEO / GEO Spec Strip With Staggered Motion */}
        <div className="aeo-summary mt-12 pt-8 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {[
            {
              tag: "Core Services",
              text: "8 core capabilities: Custom Web Dev, E-Commerce Stores, Web & UI/UX Design, Mobile Apps, Graphic Design, SEO, and Data Ops.",
            },
            {
              tag: "AI & RAG Systems",
              text: "6 production AI practices: Custom ML/OCR, Generative LLMs, Citation-Backed AI Search & RAG, Agents, Chatbots, and Automation.",
            },
            {
              tag: "Engagement Fit",
              text: "Built for high-growth B2B teams, D2C brands, healthcare portals, and agencies seeking white-label execution.",
            },
            {
              tag: "Code Standards",
              text: "100% client Git source ownership, green Core Web Vitals targets, clean schema architecture, and NDA protection.",
            },
          ].map((col, idx) => (
            <motion.div
              key={col.tag}
              initial={{ opacity: 0.9, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="space-y-1"
            >
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-bright">
                {col.tag}
              </span>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {col.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dual Direction Capabilities Marquee Ribbons */}
      <div className="mt-12 border-y border-border-subtle bg-surface-subtle/70 overflow-hidden py-3.5 space-y-2.5">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap select-none">
          {[...CAPABILITY_TICKER_ITEMS, ...CAPABILITY_TICKER_ITEMS, ...CAPABILITY_TICKER_ITEMS].map(
            (item, idx) => {
              const Icon = item.icon;
              return (
                <span
                  key={`${item.label}-${idx}`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-foreground"
                >
                  <Icon className="w-4 h-4 text-brand-bright shrink-0" />
                  <span>{item.label}</span>
                  <span className="text-muted/40 ml-6">•</span>
                </span>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 02. ON-SCROLL STICKY SLIDE-CHANGE SHOWCASE (GSAP SCRUB + ANIMATEPRESENCE)
// =========================================================================
export function StickyScrollSlideShowcase() {
  const [activeSlide, setActiveSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray<HTMLElement>("[data-scroll-chapter]");
      chapters.forEach((chapter, idx) => {
        ScrollTrigger.create({
          trigger: chapter,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveSlide(idx),
          onEnterBack: () => setActiveSlide(idx),
        });
      });

      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 30%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentSlide = STICKY_CAPABILITY_SLIDES[activeSlide];

  return (
    <section
      id="solutions"
      ref={containerRef}
      aria-label="Scroll-Interactive Service Capabilities Showcase"
      className="py-16 sm:py-24 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Framer Morphing Slide Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider border border-brand-cyan/30 bg-brand-cyan/10 text-brand-bright">
              <Sparkles className="w-3.5 h-3.5" />
              <span>OUR CORE CAPABILITIES</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Digital Systems Crafted Around{" "}
              <span className="bg-gradient-brand bg-clip-text text-transparent">
                How Real Teams Work
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-surface-subtle p-1.5 rounded-2xl border border-border-subtle">
            {STICKY_CAPABILITY_SLIDES.map((s, idx) => {
              const selected = activeSlide === idx;
              return (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={cn(
                    "relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer",
                    selected ? "text-white keep-white" : "text-muted hover:text-foreground"
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="solutionSlideActivePill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-brand shadow-md"
                    />
                  )}
                  <span className="relative z-10">{s.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Split Stage With Live Scrub Progress Gutter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative">
          {/* LEFT: Sticky Clip-Path AnimatePresence Human Photo Stage */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative w-full h-[545px] rounded-[2rem] overflow-hidden border border-border-subtle shadow-2xl bg-slate-900 keep-dark">
              <AnimatePresence mode="sync">
                <motion.div
                  key={currentSlide.num}
                  initial={{
                    clipPath: "inset(12% 0% 0% 0% round 24px)",
                    scale: 1.09,
                    opacity: 0,
                  }}
                  animate={{
                    clipPath: "inset(0% 0% 0% 0% round 0px)",
                    scale: 1,
                    opacity: 1,
                  }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentSlide.image}
                    alt={currentSlide.imageAlt}
                    fill
                    sizes="(max-width: 1280px) 48vw, 600px"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-slate-950/15 pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              {/* Top Overlay Animated Pill Badges */}
              <div className="absolute top-5 left-5 right-5 z-20 flex items-center justify-between gap-3">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`badge-${currentSlide.num}`}
                    initial={{ y: -8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 8, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="px-3.5 py-1.5 rounded-full bg-slate-950/85 keep-dark backdrop-blur-md border border-white/15 keep-border text-xs font-mono font-bold text-brand-cyan"
                  >
                    {currentSlide.discipline}
                  </motion.span>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.span
                    key={`metric-${currentSlide.num}`}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/40 text-xs font-mono font-bold text-emerald-300"
                  >
                    {currentSlide.metricPill}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Bottom Kinetic Caption & CTA */}
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`copy-${currentSlide.num}`}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="space-y-2"
                  >
                    <p className="text-2xl font-extrabold text-white keep-white leading-snug">
                      {currentSlide.headline}
                    </p>
                    <p className="text-sm text-slate-200 keep-slate line-clamp-2">
                      {currentSlide.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-1 flex items-center justify-between gap-4">
                  <Link
                    href={currentSlide.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-brand text-white keep-white text-xs font-bold shadow-glow hover:brightness-110 transition-all"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <div className="flex items-center gap-1.5">
                    {STICKY_CAPABILITY_SLIDES.map((item, idx) => (
                      <button
                        key={item.num}
                        type="button"
                        aria-label={`View slide ${item.title}`}
                        onClick={() => setActiveSlide(idx)}
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                          activeSlide === idx
                            ? "w-8 bg-brand-cyan"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: 6 Scroll Chapters + Vertical Scrub Spine */}
          <div className="lg:col-span-6 relative lg:pl-6">
            {/* Animated Vertical Scrub Spine (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 top-4 bottom-4 w-[3px] rounded-full bg-border-subtle overflow-hidden"
            >
              <div
                ref={progressBarRef}
                className="w-full h-full bg-gradient-to-b from-brand-cyan via-brand-bright to-emerald-400 origin-top"
              />
            </div>

            <div className="space-y-6 lg:space-y-12">
              {STICKY_CAPABILITY_SLIDES.map((slide, idx) => {
                const isActive = activeSlide === idx;
                return (
                  <motion.article
                    key={slide.num}
                    data-scroll-chapter={idx}
                    onMouseEnter={() => setActiveSlide(idx)}
                    onClick={() => setActiveSlide(idx)}
                    initial={{ opacity: 0.85, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className={cn(
                      "rounded-3xl border p-6 sm:p-8 transition-all duration-500 cursor-pointer relative group",
                      isActive
                        ? "bg-surface-elevated border-brand-bright/70 shadow-xl"
                        : "bg-surface-subtle/40 border-border-subtle opacity-85 hover:opacity-100 hover:border-border-highlight"
                    )}
                  >
                    {/* Mobile Inline Human Photo */}
                    <div className="lg:hidden relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-5 bg-slate-900 keep-dark">
                      <Image
                        src={slide.image}
                        alt={slide.imageAlt}
                        fill
                        sizes="100vw"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-bright">
                        {slide.title}
                      </span>
                      <span
                        className={cn(
                          "w-2.5 h-2.5 rounded-full transition-all",
                          isActive
                            ? "bg-brand-cyan scale-125 shadow-[0_0_12px_rgba(0,198,255,0.8)]"
                            : "bg-border-subtle"
                        )}
                      />
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug mb-2.5">
                      {slide.headline}
                    </h3>

                    <p className="text-sm text-muted leading-relaxed mb-4">
                      {slide.description}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {slide.outcomes.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground"
                        >
                          <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={slide.href}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-bright hover:underline"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 03. FULL-BLEED EXPANDING CURTAIN BANNER + ANIMATED SCROLL COUNTERS
// =========================================================================
export function FullBleedHumanBanner() {
  const outerRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!outerRef.current || !frameRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { scale: 0.92, borderRadius: "2.5rem" },
        {
          scale: 1,
          borderRadius: "0rem",
          ease: "none",
          scrollTrigger: {
            trigger: outerRef.current,
            start: "top 85%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".fullbleed-parallax-photo",
        { yPercent: -10, scale: 1.1 },
        {
          yPercent: 10,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: outerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, outerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="metrics"
      ref={outerRef}
      aria-label="Full-Width Studio Team Photography & Animated Outcomes"
      className="py-6 sm:py-10 bg-background overflow-hidden"
    >
      <div
        ref={frameRef}
        className="relative min-h-[78vh] flex items-center py-20 sm:py-28 overflow-hidden bg-slate-950 keep-dark text-white keep-white mx-auto"
      >
        <div className="fullbleed-parallax-photo absolute -inset-6 pointer-events-none">
          <Image
            src="/images/services/services-hero-team.jpg"
            alt="Nexovio engineering and product specialists collaborating over live project dashboards"
            fill
            sizes="100vw"
            className="object-cover object-center brightness-90"
          />
        </div>

        {/* Multi-layer directional dark scrim for crisp AAA text contrast in both Light and Dark themes */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/80 to-slate-950/70 pointer-events-none"
          style={{
            background:
              "linear-gradient(95deg, rgba(2, 6, 23, 0.78) 0%, rgba(2, 6, 23, 0.76) 52%, rgba(2, 6, 23, 0.68) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/80 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <motion.div
              initial={{ opacity: 0.9, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-slate-950/85 keep-dark border border-brand-cyan/50 text-brand-cyan backdrop-blur-md shadow-sm">
                DIRECT SENIOR COLLABORATION
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white keep-white leading-[1.12] drop-shadow-sm">
                Senior Designers, Engineers &amp; SEO Specialists Working Directly With You
              </h2>

              <p className="text-base sm:text-lg text-slate-100 keep-slate max-w-2xl leading-relaxed">
                We don&apos;t hand projects down through anonymous tiers. You collaborate directly with the people designing your interfaces, writing clean production TypeScript, and validating search rankings.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  trackingName="fullbleed_start_project"
                  trackingLocation="fullbleed_studio_banner"
                  icon={<ArrowRight className="w-4 h-4" />}
                  className="shadow-glow"
                >
                  Start a Conversation
                </Button>
                <Button
                  href="/about"
                  variant="outline"
                  size="lg"
                  trackingName="fullbleed_about_nexovio"
                  trackingLocation="fullbleed_studio_banner"
                  className="!bg-slate-900/90 keep-dark !text-white keep-white !border-white/30 keep-border hover:!bg-slate-800 hover:!border-brand-cyan/60 backdrop-blur-md"
                >
                  About Nexovio Studio
                </Button>
              </div>
            </motion.div>

            {/* Right: 4 3D-Tilt Animated Count-Up Metrics */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                {
                  prefix: "+",
                  target: 185,
                  suffix: "%",
                  decimals: 0,
                  label: "Organic Lead Growth",
                  note: "Infiniti Home Comfort study",
                },
                {
                  prefix: "-",
                  target: 46,
                  suffix: "%",
                  decimals: 0,
                  label: "Intake Drop-Off Cut",
                  note: "Lumina Health portal study",
                },
                {
                  prefix: "",
                  target: 99.9,
                  suffix: "%",
                  decimals: 1,
                  label: "Production Uptime",
                  note: "Managed cloud deployments",
                },
                {
                  prefix: "",
                  target: 35,
                  suffix: "+",
                  decimals: 0,
                  label: "Shipped Systems",
                  note: "Web, Stores, Apps & AI",
                },
              ].map((stat) => (
                <div key={stat.label} className="group">
                  <MagneticSpotlightCard
                    className="p-5 rounded-2xl bg-slate-950/90 keep-dark backdrop-blur-xl border border-white/20 keep-border shadow-2xl h-full"
                    spotlightColor="rgba(0, 198, 255, 0.25)"
                  >
                    <div className="relative z-20">
                      <div className="text-2xl sm:text-3xl font-extrabold font-mono text-brand-cyan">
                        <AnimatedMetricValue
                          prefix={stat.prefix}
                          target={stat.target}
                          suffix={stat.suffix}
                          decimals={stat.decimals}
                        />
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white keep-white mt-1">
                        {stat.label}
                      </div>
                      <div className="text-[11px] text-slate-200 keep-slate mt-0.5">
                        {stat.note}
                      </div>
                    </div>
                  </MagneticSpotlightCard>
                </div>
              ))}
              <div className="col-span-2 text-right">
                <Link
                  href="/case-studies/infiniti-home-comfort"
                  className="text-[11px] font-mono text-slate-300 keep-slate hover:text-brand-cyan transition-colors"
                >
                  Metrics reflect documented client case studies &amp; cloud SLA benchmarks →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 04. MAGNETIC TILT + FRAMER LAYOUT MORPHING 14-SERVICE BENTO MATRIX
// =========================================================================
export function ServiceBentoMatrix() {
  const [filter, setFilter] = useState<"all" | "core" | "ai">("all");

  const visibleServices = ALL_SERVICES_DIRECTORY.filter((item) =>
    filter === "all" ? true : item.category === filter
  );

  return (
    <section
      aria-label="Complete Service Directory"
      className="py-16 sm:py-24 bg-surface-subtle/50 border-y border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-bright block">
              FULL-SERVICE DIGITAL STUDIO
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Web Development, UI/UX &amp; SEO —{" "}
              <span className="bg-gradient-brand bg-clip-text text-transparent">
                Paired With Practical AI
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-surface-elevated p-1.5 rounded-full border border-border-subtle shadow-sm">
            {[
              { id: "all", label: "All Capabilities" },
              { id: "core", label: "Web, Design & Growth" },
              { id: "ai", label: "Applied AI & Automation" },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as "all" | "core" | "ai")}
                  className={cn(
                    "relative px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer",
                    active ? "text-white keep-white" : "text-muted hover:text-foreground"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="bentoServiceFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-brand shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sticky Brand Designer Portrait Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 group">
            <MagneticSpotlightCard
              className="rounded-3xl border border-border-subtle bg-slate-900 keep-dark shadow-xl"
              tiltStrength={3}
            >
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/4.2]">
                <Image
                  src="/images/services/graphic-design/graphic-hero-designer.jpg"
                  alt="Nexovio lead brand designer creating vector identities and UI systems"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 z-20 space-y-2.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-brand-cyan block">
                    END-TO-END STUDIO COVERAGE
                  </span>
                  <h3 className="text-xl font-bold text-white keep-white leading-snug">
                    Pick One Specialized Discipline or Combine Full-Stack Execution
                  </h3>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-cyan hover:underline pt-1"
                  >
                    <span>Browse Full Services Overview</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </MagneticSpotlightCard>
          </div>

          {/* Right Animated Bento Cards With Shared Layout Morphing */}
          <motion.div
            layout
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {visibleServices.map((svc) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={svc.href}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="group h-full"
                  >
                    <Link href={svc.href} className="block h-full">
                      <MagneticSpotlightCard
                        className="p-5 rounded-2xl border border-border-subtle bg-surface-elevated hover:border-brand-bright/60 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between gap-3 h-full"
                        tiltStrength={4}
                      >
                        <div className="flex items-start justify-between gap-3 relative z-20">
                          <div className="flex items-center gap-3">
                            <div
                              className={cn(
                                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110",
                                svc.category === "ai"
                                  ? "bg-brand-cyan/15 text-brand-bright"
                                  : "bg-surface-subtle text-slate-800 dark:text-slate-100"
                              )}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-bright transition-colors leading-snug">
                              {svc.name}
                            </h3>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-brand-bright group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                        </div>
                        <p className="text-xs text-muted leading-relaxed relative z-20">
                          {svc.summary}
                        </p>
                      </MagneticSpotlightCard>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
