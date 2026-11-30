"use client";

import React from "react";
import Image from "next/image";
import {
  FileSpreadsheet,
  Database,
  FileText,
  ShoppingBag,
  Search,
  ShieldCheck,
  ArrowRight,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const HOME_DATA_CAPABILITIES = [
  {
    icon: FileSpreadsheet,
    title: "Excel Sheet Management & Cleanup",
    desc: "Clean multi-tab workbooks, XLOOKUP/VLOOKUP formulas, pivot tables, formatting, and duplicate removal.",
  },
  {
    icon: Database,
    title: "Client & CRM Data Management",
    desc: "Keep HubSpot, Salesforce, Zoho & Airtable client records accurate, segmented, and always up to date.",
  },
  {
    icon: FileText,
    title: "PDF, Invoice & Document Digitization",
    desc: "Convert scanned PDFs, receipts, purchase orders & forms into structured Excel or CSV spreadsheets.",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce Catalog & SKU Entry",
    desc: "Upload product listings, clean specs, variants, pricing sheets & stock across Shopify and WooCommerce.",
  },
  {
    icon: Search,
    title: "Web Research & List Enrichment",
    desc: "Verify B2B company directories, decision-maker contacts, and market spreadsheets without bounce errors.",
  },
  {
    icon: ShieldCheck,
    title: "99.9% Dual-Verified QA Audit",
    desc: "Two-stage manual and formula validation under mutual NDA with transparent daily work logs.",
  },
];

export function DataEntryServicesSection() {
  return (
    <section
      id="data-entry-services"
      aria-label="Data Entry, Excel Sheet & Client Data Management Services"
      className="section-blue py-16 sm:py-24 relative overflow-hidden"
    >
      {/* Ambient Background Accents */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute -bottom-24 left-0 w-96 h-96 bg-brand-bright/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: What We Do in Data Entry Services */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <AnimateOnScroll variant="fadeUp" duration={0.6}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-brand-cyan/30 bg-surface-elevated text-brand-cyan shadow-sm">
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>DATA ENTRY &amp; CLIENT OPERATIONS</span>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll variant="fadeUp" duration={0.65} delay={0.05}>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white">
                Dedicated{" "}
                <span className="bg-gradient-brand bg-clip-text text-transparent">
                  Data Entry, Excel &amp; Client Data
                </span>{" "}
                Management
              </h2>
            </AnimateOnScroll>

            <AnimateOnScroll variant="fadeUp" duration={0.65} delay={0.1}>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Keep your spreadsheets spotless and your client databases organized without adding full-time administrative overhead. From cleaning complex{" "}
                <strong className="text-foreground font-semibold">
                  Excel workbooks
                </strong>{" "}
                and updating live{" "}
                <strong className="text-foreground font-semibold">
                  client CRM records
                </strong>{" "}
                to digitizing invoices and managing e-commerce catalogs, our trained specialists handle every record with{" "}
                <strong className="text-foreground font-semibold">
                  99.9% verified accuracy
                </strong>
                .
              </p>
            </AnimateOnScroll>

            {/* 6 Capability Highlights */}
            <AnimateOnScroll variant="fadeUp" duration={0.65} delay={0.15}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {HOME_DATA_CAPABILITIES.map((cap) => {
                  const CapIcon = cap.icon;
                  return (
                    <div
                      key={cap.title}
                      className="p-3.5 rounded-2xl bg-white dark:bg-[#071328] border border-slate-200/85 dark:border-white/10 hover:border-brand-cyan/45 transition-colors flex items-start gap-3 shadow-xs"
                    >
                      <div className="w-9 h-9 rounded-xl bg-brand-cyan/10 border border-brand-cyan/25 text-brand-electric dark:text-brand-cyan flex items-center justify-center shrink-0">
                        <CapIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                          {cap.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-muted leading-snug mt-0.5">
                          {cap.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll variant="fadeUp" duration={0.65} delay={0.2}>
              <div className="pt-2">
                <Button
                  href="/services/data-entry-services"
                  variant="primary"
                  size="lg"
                  trackingName="home_data_entry_explore"
                  trackingLocation="home_data_entry_section"
                  icon={<ArrowRight className="w-4 h-4" />}
                  className="w-full sm:w-auto shadow-md"
                >
                  Explore Data Entry Services
                </Button>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Right Column: Realistic Workspace Photography + Workflow Highlights */}
          <div className="lg:col-span-6 space-y-5">
            <AnimateOnScroll variant="fadeLeft" duration={0.7}>
              <div className="relative rounded-3xl border border-brand-cyan/35 bg-white/80 dark:bg-[#071328]/90 p-2.5 sm:p-3 shadow-2xl overflow-hidden group">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 keep-dark">
                  <Image
                    src="/images/services/data-entry/excel-spreadsheet-management-workspace.jpg"
                    alt="Data management specialist desk with laptop displaying structured Excel tables and client data reports"
                    fill
                    sizes="(max-width: 1024px) 100vw, 550px"
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

                  {/* Top-Right Badge */}
                  <div className="absolute top-3.5 right-3.5 bg-slate-950/85 keep-dark backdrop-blur-md border border-brand-cyan/40 rounded-xl px-3 py-1.5 flex items-center gap-2 shadow-lg">
                    <Lock className="w-3.5 h-3.5 text-brand-cyan" />
                    <span className="text-[11px] font-mono font-bold text-white keep-white">
                      NDA Protected • 99.9% QA
                    </span>
                  </div>

                  {/* Bottom Floating Highlight (No Pricing on Homepage) */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-slate-950/85 keep-dark backdrop-blur-md border border-white/15 keep-border rounded-2xl p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-brand-cyan font-bold block">
                        Dedicated Spreadsheet &amp; CRM Team
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-white keep-white block truncate">
                        Excel Sheets • Client CRMs • PDF Digitization
                      </span>
                    </div>
                    <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Daily Logs</span>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
