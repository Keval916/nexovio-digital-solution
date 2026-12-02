"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Sparkles,
  BrainCircuit,
  MessageSquare,
  Handshake,
  Compass,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";
import { trackContactClick } from "@/src/lib/analytics";
import {
  CORE_SERVICES_MENU,
  AI_SOLUTIONS_MENU,
  EXPLORE_MENU_COLUMNS,
  MegaMenuServiceItem,
} from "@/src/components/layout/MegaMenuData";

const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+91-6351312234";

type DropdownId = "ai" | "services" | "explore" | null;

function InteractiveServiceMegaPanel({
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  items,
  hoveredIdx,
  onHoverItem,
  layoutHoverId,
  allHref,
  allLabel,
  footerText,
  footerCtaHref,
  footerCtaLabel,
  accentTone = "cyan",
  onNavigate,
}: {
  eyebrow: string;
  eyebrowIcon: React.ElementType;
  items: MegaMenuServiceItem[];
  hoveredIdx: number;
  onHoverItem: (idx: number) => void;
  layoutHoverId: string;
  allHref: string;
  allLabel: string;
  footerText: string;
  footerCtaHref: string;
  footerCtaLabel: string;
  accentTone?: "cyan" | "blue";
  onNavigate: () => void;
}) {
  const activeItem = items[hoveredIdx] || items[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="space-y-4"
    >
      {/* Top Panel Meta Strip */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-cyan/15 border border-brand-cyan/30 text-brand-bright flex items-center justify-center">
            <EyebrowIcon className="w-4 h-4" />
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-700 dark:text-slate-200">
            {eyebrow}
          </span>
        </div>

        <Link
          href={allHref}
          onClick={onNavigate}
          className="text-xs font-bold uppercase tracking-wider text-brand-bright hover:underline inline-flex items-center gap-1.5"
        >
          <span>{allLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 12-Col Bento Split: Interactive List Left + Dynamic Human Studio Preview Right */}
      <div className="grid grid-cols-12 gap-5 items-stretch">
        {/* Left Interactive Item Cards Grid */}
        <div className="col-span-7 xl:col-span-8 grid grid-cols-2 gap-2.5 content-start">
          {items.map((item, idx) => {
            const Icon = item.icon;
            const isHighlighted = hoveredIdx === idx;
            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.025 }}
                onMouseEnter={() => onHoverItem(idx)}
                className="relative"
              >
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "relative z-10 flex items-start gap-3 p-3 rounded-2xl border transition-colors duration-200 h-full",
                    isHighlighted
                      ? accentTone === "cyan"
                        ? "border-brand-cyan/60"
                        : "border-brand-bright/50"
                      : "border-slate-200/70 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15"
                  )}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId={layoutHoverId}
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-brand-cyan/[0.08] dark:bg-brand-cyan/[0.12] -z-10"
                    />
                  )}

                  <div
                    className={cn(
                      "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-200",
                      isHighlighted
                        ? "bg-gradient-brand text-white keep-white border-transparent shadow-sm scale-105"
                        : "bg-slate-50 dark:bg-white/5 border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "text-xs font-bold truncate transition-colors",
                          isHighlighted
                            ? "text-brand-bright dark:text-brand-cyan"
                            : "text-slate-900 dark:text-white"
                        )}
                      >
                        {item.name}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 shrink-0">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 mt-0.5 leading-snug">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Right Live Human Studio Preview Stage */}
        <div className="col-span-5 xl:col-span-4 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-slate-950 keep-dark text-white keep-white flex flex-col justify-between shadow-lg">
          {/* Dynamic Crossfading Photo */}
          <div className="relative w-full h-44 overflow-hidden bg-slate-900 keep-dark">
            <AnimatePresence mode="sync">
              <motion.div
                key={activeItem.href}
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={activeItem.previewImage}
                  alt={activeItem.previewAlt}
                  fill
                  sizes="380px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-slate-950/85 keep-dark backdrop-blur-md border border-brand-cyan/35 text-[10px] font-mono font-bold uppercase tracking-wider text-brand-cyan">
              {activeItem.category}
            </span>
          </div>

          {/* Preview Content + Checklist */}
          <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={`preview-text-${activeItem.href}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-2"
              >
                <h3 className="text-sm font-extrabold text-white keep-white leading-snug">
                  {activeItem.previewHeadline}
                </h3>
                <ul className="space-y-1.5">
                  {activeItem.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-[11px] text-slate-200 keep-slate leading-snug"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <Link
              href={activeItem.href}
              onClick={onNavigate}
              className="mt-1 w-full inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/10 keep-bg hover:bg-gradient-brand border border-white/15 keep-border text-xs font-bold text-white keep-white transition-all group"
            >
              <span>Open {activeItem.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Quick CTA */}
      <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between text-xs">
        <span className="text-slate-600 dark:text-slate-300">{footerText}</span>
        <Link
          href={footerCtaHref}
          onClick={onNavigate}
          className="font-bold text-brand-bright hover:underline inline-flex items-center gap-1"
        >
          <span>{footerCtaLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Desktop open menu state + active hovered sub-item indices
  const [activeDropdown, setActiveDropdown] = useState<DropdownId>(null);
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const [hoveredServiceIdx, setHoveredServiceIdx] = useState(0);
  const [hoveredAiIdx, setHoveredAiIdx] = useState(0);
  const [hoveredExploreIdx, setHoveredExploreIdx] = useState(0);

  // Mobile accordion states
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAiOpen, setMobileAiOpen] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);

  const headerContainerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const openMenu = (menu: DropdownId) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(menu);
  };

  const scheduleCloseMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
      setHoveredNavId(null);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setHoveredNavId(null);
    setMobileServicesOpen(false);
    setMobileAiOpen(false);
    setMobileExploreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        headerContainerRef.current &&
        !headerContainerRef.current.contains(e.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isAiRoute =
    pathname.startsWith("/services/ai-") ||
    pathname === "/services/generative-ai-development";

  const activeExploreSpotlight =
    EXPLORE_MENU_COLUMNS.spotlights[
      hoveredExploreIdx % EXPLORE_MENU_COLUMNS.spotlights.length
    ];

  return (
    <>
      {/* Screen Blur Overlay When Desktop MegaMenu Is Active */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveDropdown(null)}
            className="fixed inset-0 z-40 bg-slate-950/45 dark:bg-black/65 backdrop-blur-[3px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header
        ref={headerContainerRef}
        onMouseLeave={scheduleCloseMenu}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled || activeDropdown
            ? "bg-white/95 dark:bg-[#070D1A]/95 backdrop-blur-2xl border-b border-slate-200/80 dark:border-white/10 shadow-lg"
            : "bg-white/95 dark:bg-[#070D1A]/95 backdrop-blur-md border-b border-slate-200/60 dark:border-white/10"
        )}
      >
        {/* Top Utility Strip */}
        <div
          className="topbar-container bg-[#0f2f56] text-white keep-white text-xs py-2 px-4 border-b border-slate-800/80 hidden md:block"
          style={{ color: "#ffffff" }}
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <span
              className="flex items-center gap-1.5 text-white keep-white font-medium"
              style={{ color: "#ffffff" }}
            >
              <Sparkles
                className="w-3.5 h-3.5 text-white keep-white"
                style={{ color: "#ffffff" }}
              />
              Your Digital Growth Partner for Web Development, Web Design, SEO &amp; AI Solutions
            </span>

            <div className="flex items-center gap-3">
              <Link
                href="/agency-partnership"
                className="flex items-center gap-2 text-xs text-slate-300 keep-slate hover:text-brand-cyan transition-colors"
              >
                <Handshake className="w-3.5 h-3.5 text-brand-cyan" />
                <span>Agency Partnership</span>
              </Link>
              <span>|</span>
              <a
                href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "header_top_bar")}
                className="flex items-center gap-2 text-xs text-slate-300 keep-slate hover:text-brand-cyan transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-brand-cyan" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>
        </div>

        {/* Primary Navbar Row */}
        <div
          className={cn(
            "transition-all duration-300",
            isScrolled || activeDropdown ? "py-2" : "py-2.5 sm:py-3.5"
          )}
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {/* Brand Logo */}
              <Link
                href="/"
                className="flex items-center group outline-none focus:outline-none select-none py-0.5 px-1 transition-transform hover:opacity-95 shrink-0"
                aria-label="Nexovio Digital Solutions Homepage"
              >
                <div className="relative flex items-center">
                  <Image
                    src="/images/brand/nexovio-digital-solution.webp"
                    alt="Nexovio Digital Solutions"
                    width={380}
                    height={100}
                    priority
                    className="hidden dark:block h-9 sm:h-11 md:h-12 lg:h-13 xl:h-[56px] w-auto object-contain"
                  />
                  <Image
                    src="/images/brand/nexovio-digital-solution-light.webp"
                    alt="Nexovio Digital Solutions"
                    width={380}
                    height={100}
                    priority
                    className="block dark:hidden h-9 sm:h-11 md:h-12 lg:h-13 xl:h-[56px] w-auto object-contain"
                  />
                </div>
              </Link>

              {/* Desktop Animated Nav Pills With Shared layoutId Morphing */}
              <nav
                className="hidden lg:flex items-center gap-1 xl:gap-1.5 relative"
                aria-label="Main Navigation"
              >
                {/* 1. AI Solutions Trigger */}
                <button
                  type="button"
                  onMouseEnter={() => {
                    setHoveredNavId("ai");
                    openMenu("ai");
                  }}
                  onClick={() =>
                    activeDropdown === "ai"
                      ? setActiveDropdown(null)
                      : openMenu("ai")
                  }
                  aria-expanded={activeDropdown === "ai"}
                  className={cn(
                    "relative px-3.5 py-2 rounded-full text-xs xl:text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 outline-none cursor-pointer",
                    isAiRoute || activeDropdown === "ai"
                      ? "text-brand-bright dark:text-brand-cyan font-semibold"
                      : "text-slate-700 dark:text-slate-200 hover:text-brand-bright dark:hover:text-brand-cyan"
                  )}
                >
                  {(hoveredNavId === "ai" || activeDropdown === "ai") && (
                    <motion.span
                      layoutId="desktopNavPillBg"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brand-cyan/10 dark:bg-brand-cyan/15 border border-brand-cyan/30 -z-10"
                    />
                  )}
                  <span>AI Solutions</span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-300",
                      activeDropdown === "ai" && "rotate-180 text-brand-cyan"
                    )}
                  />
                </button>

                {/* 2. Services Trigger */}
                <button
                  type="button"
                  onMouseEnter={() => {
                    setHoveredNavId("services");
                    openMenu("services");
                  }}
                  onClick={() =>
                    activeDropdown === "services"
                      ? setActiveDropdown(null)
                      : openMenu("services")
                  }
                  aria-expanded={activeDropdown === "services"}
                  className={cn(
                    "relative px-3.5 py-2 rounded-full text-xs xl:text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 outline-none cursor-pointer",
                    (isActive("/services") && !isAiRoute) ||
                      activeDropdown === "services"
                      ? "text-brand-bright dark:text-brand-cyan font-semibold"
                      : "text-slate-700 dark:text-slate-200 hover:text-brand-bright dark:hover:text-brand-cyan"
                  )}
                >
                  {(hoveredNavId === "services" ||
                    activeDropdown === "services") && (
                    <motion.span
                      layoutId="desktopNavPillBg"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brand-cyan/10 dark:bg-brand-cyan/15 border border-brand-cyan/30 -z-10"
                    />
                  )}
                  <span>Services</span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-300",
                      activeDropdown === "services" &&
                        "rotate-180 text-brand-cyan"
                    )}
                  />
                </button>

                {/* 3. Pricing Direct Link */}
                <Link
                  href="/pricing"
                  onMouseEnter={() => {
                    setHoveredNavId("pricing");
                    setActiveDropdown(null);
                  }}
                  className={cn(
                    "relative px-3.5 py-2 rounded-full text-xs xl:text-sm font-medium transition-colors duration-200 flex items-center outline-none",
                    isActive("/pricing")
                      ? "text-brand-bright dark:text-brand-cyan font-semibold"
                      : "text-slate-700 dark:text-slate-200 hover:text-brand-bright dark:hover:text-brand-cyan"
                  )}
                >
                  {hoveredNavId === "pricing" && (
                    <motion.span
                      layoutId="desktopNavPillBg"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-slate-100 dark:bg-white/10 -z-10"
                    />
                  )}
                  <span>Pricing</span>
                </Link>

                {/* 4. Explore Rich MegaMenu Trigger */}
                <button
                  type="button"
                  onMouseEnter={() => {
                    setHoveredNavId("explore");
                    openMenu("explore");
                  }}
                  onClick={() =>
                    activeDropdown === "explore"
                      ? setActiveDropdown(null)
                      : openMenu("explore")
                  }
                  aria-expanded={activeDropdown === "explore"}
                  className={cn(
                    "relative px-3.5 py-2 rounded-full text-xs xl:text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 outline-none cursor-pointer",
                    isActive("/blog") ||
                      isActive("/case-studies") ||
                      isActive("/about") ||
                      isActive("/agency-partnership") ||
                      activeDropdown === "explore"
                      ? "text-brand-bright dark:text-brand-cyan font-semibold"
                      : "text-slate-700 dark:text-slate-200 hover:text-brand-bright dark:hover:text-brand-cyan"
                  )}
                >
                  {(hoveredNavId === "explore" ||
                    activeDropdown === "explore") && (
                    <motion.span
                      layoutId="desktopNavPillBg"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brand-cyan/10 dark:bg-brand-cyan/15 border border-brand-cyan/30 -z-10"
                    />
                  )}
                  <span>Explore</span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-300",
                      activeDropdown === "explore" &&
                        "rotate-180 text-brand-cyan"
                    )}
                  />
                </button>

                {/* 5. Contact Direct Link */}
                <Link
                  href="/contact"
                  onMouseEnter={() => {
                    setHoveredNavId("contact");
                    setActiveDropdown(null);
                  }}
                  className={cn(
                    "relative px-3.5 py-2 rounded-full text-xs xl:text-sm font-medium transition-colors duration-200 flex items-center outline-none",
                    isActive("/contact")
                      ? "text-brand-bright dark:text-brand-cyan font-semibold"
                      : "text-slate-700 dark:text-slate-200 hover:text-brand-bright dark:hover:text-brand-cyan"
                  )}
                >
                  {hoveredNavId === "contact" && (
                    <motion.span
                      layoutId="desktopNavPillBg"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-slate-100 dark:bg-white/10 -z-10"
                    />
                  )}
                  <span>Contact</span>
                </Link>
              </nav>

              {/* Desktop Right Controls */}
              <div className="hidden lg:flex items-center gap-2.5 shrink-0">
                <ThemeToggle />
                <Button
                  href="/schedule-a-call"
                  variant="primary"
                  size="md"
                  fullWidthMobile={false}
                  trackingName="header_schedule_call"
                  trackingLocation="header"
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                  className="text-sm px-4 py-3 whitespace-nowrap"
                >
                  Schedule a Call
                </Button>
              </div>

              {/* Mobile Controls */}
              <div className="flex lg:hidden items-center gap-2">
                <ThemeToggle />
                <Button
                  href="/schedule-a-call"
                  variant="primary"
                  size="sm"
                  fullWidthMobile={false}
                  trackingName="mobile_header_cta"
                  trackingLocation="header_mobile"
                  className="w-auto text-xs px-3 py-1.5 whitespace-nowrap"
                >
                  Schedule
                </Button>

                <button
                  type="button"
                  className="relative w-10 h-10 flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors focus:outline-none"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label={
                    mobileMenuOpen
                      ? "Close navigation menu"
                      : "Open navigation menu"
                  }
                  aria-expanded={mobileMenuOpen}
                >
                  <div className="w-5 h-4 flex flex-col justify-between items-center relative">
                    <span
                      className={cn(
                        "w-5 h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out origin-center",
                        mobileMenuOpen
                          ? "translate-y-[7px] rotate-45 bg-brand-cyan"
                          : ""
                      )}
                    />
                    <span
                      className={cn(
                        "w-5 h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out",
                        mobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100"
                      )}
                    />
                    <span
                      className={cn(
                        "w-5 h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out origin-center",
                        mobileMenuOpen
                          ? "-translate-y-[7px] -rotate-45 bg-brand-cyan"
                          : ""
                      )}
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* DESKTOP FULL-WIDTH CENTERED ANIMATED MEGAMENU STAGE              */}
        {/* ================================================================ */}
        <AnimatePresence>
          {activeDropdown && (
            <motion.div
              key="desktop-megamenu-stage"
              onMouseEnter={() => {
                if (closeTimeoutRef.current) {
                  clearTimeout(closeTimeoutRef.current);
                  closeTimeoutRef.current = null;
                }
              }}
              initial={{ opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block absolute top-full left-0 right-0 pt-2.5 px-4 sm:px-6 lg:px-8 z-50"
            >
              <div className="max-w-7xl mx-auto">
                <div className="relative rounded-[1.75rem] border border-slate-200/90 dark:border-brand-cyan/30 bg-white/95 dark:bg-[#070D1A]/95 backdrop-blur-2xl p-6 shadow-[0_30px_80px_rgba(15,23,42,0.18)] dark:shadow-[0_30px_80px_rgba(0,0,0,0.65)] overflow-hidden">
                  {/* Top Neon Glow Hairline */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 inset-x-10 h-[2px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent opacity-80"
                  />

                  <AnimatePresence mode="wait">
                    {activeDropdown === "services" && (
                      <InteractiveServiceMegaPanel
                        key="megapanel-services"
                        eyebrow="Nexovio Core Digital & Operations Services (8)"
                        eyebrowIcon={Code2}
                        items={CORE_SERVICES_MENU}
                        hoveredIdx={hoveredServiceIdx}
                        onHoverItem={setHoveredServiceIdx}
                        layoutHoverId="servicesRowHighlight"
                        allHref="/services"
                        allLabel="Explore All 14 Services"
                        footerText="Need senior white-label capacity or an embedded sprint pod?"
                        footerCtaHref="/agency-partnership"
                        footerCtaLabel="Agency & Dedicated Team Partnerships"
                        accentTone="blue"
                        onNavigate={() => setActiveDropdown(null)}
                      />
                    )}

                    {activeDropdown === "ai" && (
                      <InteractiveServiceMegaPanel
                        key="megapanel-ai"
                        eyebrow="Nexovio AI, RAG & Workflow Engineering (6)"
                        eyebrowIcon={BrainCircuit}
                        items={AI_SOLUTIONS_MENU}
                        hoveredIdx={hoveredAiIdx}
                        onHoverItem={setHoveredAiIdx}
                        layoutHoverId="aiRowHighlight"
                        allHref="/services/ai-development"
                        allLabel="Explore AI Practice Overview"
                        footerText="Want to validate an internal RAG, chatbot, or automation workflow?"
                        footerCtaHref="/schedule-a-call"
                        footerCtaLabel="Schedule AI Discovery Call"
                        accentTone="cyan"
                        onNavigate={() => setActiveDropdown(null)}
                      />
                    )}

                    {activeDropdown === "explore" && (
                      <motion.div
                        key="megapanel-explore"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="space-y-4"
                      >
                        {/* Header Bar */}
                        <div className="flex items-center justify-between pb-3.5 border-b border-slate-200/80 dark:border-white/10">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-brand-cyan/15 border border-brand-cyan/30 text-brand-bright flex items-center justify-center">
                              <Compass className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-700 dark:text-slate-200">
                              Explore Nexovio Studio, Proof &amp; Publications
                            </span>
                          </div>
                          <Link
                            href="/schedule-a-call"
                            onClick={() => setActiveDropdown(null)}
                            className="text-xs font-bold uppercase tracking-wider text-brand-bright hover:underline inline-flex items-center gap-1.5"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Book 20-Min Discovery Call</span>
                          </Link>
                        </div>

                        {/* 3-Region Animated Explore Grid */}
                        <div className="grid grid-cols-12 gap-5 items-stretch">
                          {/* Column 1: Studio & Partnerships */}
                          <div className="col-span-4 space-y-2">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1 block">
                              Studio &amp; Trust
                            </span>
                            {EXPLORE_MENU_COLUMNS.studio.map((item, idx) => {
                              const Icon = item.icon;
                              return (
                                <motion.div
                                  key={item.href}
                                  initial={{ opacity: 0, x: -6 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.2, delay: idx * 0.04 }}
                                  onMouseEnter={() => setHoveredExploreIdx(idx)}
                                >
                                  <Link
                                    href={item.href}
                                    onClick={() => setActiveDropdown(null)}
                                    className="group flex items-start gap-3 p-3 rounded-2xl border border-slate-200/70 dark:border-white/5 hover:border-brand-bright/50 hover:bg-brand-cyan/[0.06] transition-all"
                                  >
                                    <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 group-hover:bg-gradient-brand group-hover:text-white group-hover:border-transparent text-brand-bright flex items-center justify-center shrink-0 transition-all">
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                      <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-bright transition-colors block">
                                        {item.name}
                                      </span>
                                      <span className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 mt-0.5 leading-snug block">
                                        {item.description}
                                      </span>
                                    </div>
                                  </Link>
                                </motion.div>
                              );
                            })}
                          </div>

                          {/* Column 2: Case Studies, Blog & Packages */}
                          <div className="col-span-4 space-y-2">
                            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1 block">
                              Proof &amp; Resources
                            </span>
                            {EXPLORE_MENU_COLUMNS.resources.map((item, idx) => {
                              const Icon = item.icon;
                              return (
                                <motion.div
                                  key={item.href}
                                  initial={{ opacity: 0, x: -6 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: 0.2,
                                    delay: 0.1 + idx * 0.04,
                                  }}
                                  onMouseEnter={() => setHoveredExploreIdx(idx)}
                                >
                                  <Link
                                    href={item.href}
                                    onClick={() => setActiveDropdown(null)}
                                    className="group flex items-start gap-3 p-3 rounded-2xl border border-slate-200/70 dark:border-white/5 hover:border-brand-bright/50 hover:bg-brand-cyan/[0.06] transition-all"
                                  >
                                    <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 group-hover:bg-gradient-brand group-hover:text-white group-hover:border-transparent text-brand-bright flex items-center justify-center shrink-0 transition-all">
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                      <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-bright transition-colors block">
                                        {item.name}
                                      </span>
                                      <span className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 mt-0.5 leading-snug block">
                                        {item.description}
                                      </span>
                                    </div>
                                  </Link>
                                </motion.div>
                              );
                            })}
                          </div>

                          {/* Column 3: Dynamic Photographic Highlight Card */}
                          <div className="col-span-4 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-slate-950 keep-dark relative flex flex-col justify-end min-h-[250px] shadow-lg group">
                            <AnimatePresence mode="sync">
                              <motion.div
                                key={activeExploreSpotlight.image}
                                initial={{ opacity: 0, scale: 1.07 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.35 }}
                                className="absolute inset-0"
                              >
                                <Image
                                  src={activeExploreSpotlight.image}
                                  alt={activeExploreSpotlight.imageAlt}
                                  fill
                                  sizes="380px"
                                  className="object-cover object-center"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/15" />
                              </motion.div>
                            </AnimatePresence>

                            <div className="relative z-10 p-5 space-y-2.5">
                              <span className="inline-block px-2.5 py-0.5 rounded-full bg-brand-cyan/20 border border-brand-cyan/40 text-[10px] font-mono font-bold uppercase tracking-wider text-brand-cyan">
                                FEATURED SPOTLIGHT
                              </span>
                              <h3 className="text-base font-extrabold text-white keep-white leading-snug">
                                {activeExploreSpotlight.title}
                              </h3>
                              <p className="text-xs text-slate-200 keep-slate leading-relaxed">
                                {activeExploreSpotlight.subtitle}
                              </p>
                              <Link
                                href={activeExploreSpotlight.href}
                                onClick={() => setActiveDropdown(null)}
                                className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-brand text-white keep-white text-xs font-bold shadow-glow"
                              >
                                <span>{activeExploreSpotlight.cta}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================================================================ */}
        {/* ANIMATED MOBILE NAVIGATION DRAWER                                */}
        {/* ================================================================ */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-b border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-[#070D1A]/95 backdrop-blur-2xl shadow-2xl"
            >
              <div className="px-4 pt-3 pb-6 max-h-[82vh] overflow-y-auto">
                <nav
                  className="flex flex-col space-y-2"
                  aria-label="Mobile Navigation"
                >
                  {/* Mobile AI Solutions */}
                  <div className="rounded-2xl border border-brand-cyan/35 bg-brand-cyan/[0.04] overflow-hidden">
                    <button
                      type="button"
                      className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                      onClick={() => setMobileAiOpen(!mobileAiOpen)}
                    >
                      <span className="flex items-center gap-2">
                        <BrainCircuit className="w-4 h-4 text-brand-cyan" />
                        <span>AI Solutions (6)</span>
                      </span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-300",
                          mobileAiOpen && "rotate-180 text-brand-cyan"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {mobileAiOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden border-t border-brand-cyan/20"
                        >
                          <div className="p-3 space-y-1.5">
                            {AI_SOLUTIONS_MENU.map((svc) => {
                              const Icon = svc.icon;
                              return (
                                <Link
                                  key={svc.href}
                                  href={svc.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="flex items-center justify-between p-2.5 rounded-xl text-xs font-bold text-slate-900 dark:text-white bg-white/70 dark:bg-white/5 border border-brand-cyan/25"
                                >
                                  <span className="flex items-center gap-2.5 truncate">
                                    <Icon className="w-4 h-4 text-brand-cyan shrink-0" />
                                    <span className="truncate">{svc.name}</span>
                                  </span>
                                  <span className="text-[10px] font-mono text-brand-bright">
                                    {svc.category}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mobile Services */}
                  <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] overflow-hidden">
                    <button
                      type="button"
                      className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    >
                      <span className="flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-brand-bright" />
                        <span>Core Services (8)</span>
                      </span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-300",
                          mobileServicesOpen && "rotate-180 text-brand-cyan"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden border-t border-slate-200/70 dark:border-white/10"
                        >
                          <div className="p-3 space-y-1">
                            <Link
                              href="/services"
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-white keep-white bg-gradient-brand mb-1.5"
                            >
                              <span>Explore All 14 Digital Services</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            {CORE_SERVICES_MENU.map((svc) => {
                              const Icon = svc.icon;
                              return (
                                <Link
                                  key={svc.href}
                                  href={svc.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-white/5"
                                >
                                  <span className="flex items-center gap-2.5 truncate">
                                    <Icon className="w-4 h-4 text-brand-bright shrink-0" />
                                    <span className="truncate">{svc.name}</span>
                                  </span>
                                  <span className="text-[10px] font-mono text-slate-400">
                                    {svc.category}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mobile Explore */}
                  <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] overflow-hidden">
                    <button
                      type="button"
                      className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                      onClick={() => setMobileExploreOpen(!mobileExploreOpen)}
                    >
                      <span className="flex items-center gap-2">
                        <Compass className="w-4 h-4 text-brand-bright" />
                        <span>Explore Studio &amp; Work</span>
                      </span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-300",
                          mobileExploreOpen && "rotate-180 text-brand-cyan"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {mobileExploreOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden border-t border-slate-200/70 dark:border-white/10"
                        >
                          <div className="p-3 space-y-1">
                            {[
                              ...EXPLORE_MENU_COLUMNS.studio,
                              ...EXPLORE_MENU_COLUMNS.resources,
                            ].map((item) => {
                              const Icon = item.icon;
                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-white/5"
                                >
                                  <Icon className="w-4 h-4 text-brand-cyan shrink-0" />
                                  <span>{item.name}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Direct Pricing & Contact */}
                  <Link
                    href="/pricing"
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-xl text-sm font-semibold transition-colors",
                      isActive("/pricing")
                        ? "bg-brand-cyan/10 text-brand-bright"
                        : "text-slate-800 dark:text-slate-200"
                    )}
                  >
                    Pricing Packages
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-xl text-sm font-semibold transition-colors",
                      isActive("/contact")
                        ? "bg-brand-cyan/10 text-brand-bright"
                        : "text-slate-800 dark:text-slate-200"
                    )}
                  >
                    Contact Studio
                  </Link>

                  <div className="pt-4 mt-2 border-t border-slate-200/80 dark:border-white/10 space-y-3">
                    <ThemeToggle
                      showText
                      className="w-full justify-center py-2.5"
                    />
                    <Button
                      href="/schedule-a-call"
                      variant="primary"
                      size="lg"
                      trackingName="mobile_menu_schedule_call"
                      trackingLocation="mobile_menu"
                      className="w-full justify-center"
                    >
                      Schedule a Call
                    </Button>
                  </div>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
