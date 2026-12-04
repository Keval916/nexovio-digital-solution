export interface ServiceCapabilityItem {
  id: string;
  title: string;
  description: string;
  deliverables?: string[];
  badge?: string;
  image?: string;
  imageAlt?: string;
  iconName:
    | "Code2"
    | "ShoppingBag"
    | "Palette"
    | "Layout"
    | "Smartphone"
    | "PenTool"
    | "TrendingUp"
    | "FileSpreadsheet"
    | "Cpu"
    | "BrainCircuit"
    | "Bot"
    | "MessageSquare"
    | "Zap"
    | "Database"
    | "ShieldCheck"
    | "Layers"
    | "Workflow"
    | "Search"
    | "Globe"
    | "Gauge"
    | "FileCheck2"
    | "Users"
    | "Sparkles"
    | "CheckCircle2"
    | "Award";
}

export interface ServiceDeliverableGroup {
  category: string;
  items: string[];
}

export interface ServiceTechGroup {
  category: string;
  tools: string[];
}

export interface ServiceApplicationItem {
  industry: string;
  useCase: string;
  outcome: string;
  image?: string;
  imageAlt?: string;
}

export interface ServiceMethodologyStep {
  step: string;
  title: string;
  tag: string;
  description: string;
  deliverable: string;
}

export interface ServiceDifferentiator {
  title: string;
  description: string;
}

export interface ServiceRelatedLink {
  name: string;
  href: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceScopeMatrixRow {
  label: string;
  cells: string[];
  ctaLabel?: string;
  ctaHref?: string;
  proofLabel?: string;
  proofHref?: string;
}

export interface ServiceScopeMatrix {
  badge: string;
  title: string;
  subtitle: string;
  columns: string[];
  rows: ServiceScopeMatrixRow[];
  guideNote?: string;
  guideLinkLabel?: string;
  guideLinkHref?: string;
}

export interface ServiceProofBlock {
  label: string;
  badge?: string;
  tone?: "default" | "success" | "warning" | "info";
  summary: string;
  details: string[];
}

export interface ServiceBuyerProofModule {
  badge: string;
  title: string;
  subtitle: string;
  blocks: ServiceProofBlock[];
  checklistTitle?: string;
  checklistItems?: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLinkLabel?: string;
  secondaryLinkHref?: string;
  proofCaseLabel?: string;
  proofCaseHref?: string;
}

export interface ServicePageConfig {
  slug: string;
  url: string;
  breadcrumbName: string;
  serviceType: string;
  primaryKeyword: string;

  // 1 & 2. Hero + Service Explanation
  eyebrow: string;
  h1Leading: string;
  h1Highlight: string;
  h1Trailing?: string;
  heroSummary: string;
  heroDescription: string;
  heroBadges: string[];
  heroImage: string;
  heroImageAlt: string;
  primaryCtaLabel: string;
  secondaryCtaLabel?: string;

  // AEO / GEO Direct Answer Band
  aeoSummary: {
    whatItIs: string;
    bestFor: string;
    typicalTimeline: string;
    engagementOptions: string;
  };

  // 3 & 4. Target Customer & Problems Solved
  targetCustomersTitle: string;
  targetCustomersSubtitle: string;
  targetCustomers: {
    segment: string;
    need: string;
  }[];
  problemsTitle: string;
  problemsSolved: {
    problem: string;
    solution: string;
  }[];

  // 5. Main Service Capabilities
  capabilitiesEyebrow: string;
  capabilitiesTitle: string;
  capabilitiesSubtitle: string;
  capabilities: ServiceCapabilityItem[];

  // 6. Detailed Features & Deliverables
  deliverablesTitle: string;
  deliverablesSubtitle: string;
  deliverables: ServiceDeliverableGroup[];

  // 7. Technology & Integration Options
  techTitle: string;
  techSubtitle: string;
  techGroups: ServiceTechGroup[];

  // 8. Business Applications & Examples
  applicationsTitle: string;
  applicationsSubtitle: string;
  applications: ServiceApplicationItem[];

  // 9. Step-by-Step Project Methodology
  methodologyTitle: string;
  methodologySubtitle: string;
  methodology: ServiceMethodologyStep[];

  // 10. Relevant Case Studies
  caseStudyIntro: string;
  caseStudySlugs: string[];

  // 11. Why Choose Nexovio
  whyNexovioTitle: string;
  whyNexovio: ServiceDifferentiator[];

  // 12. Service-Specific FAQs
  faqDescription: string;
  faqs: ServiceFaqItem[];

  // 13. Related Services & Internal Links
  relatedServices: ServiceRelatedLink[];

  // Optional Buyer Scope Matrix & Interactive Proof / Handoff Specimen
  scopeMatrix?: ServiceScopeMatrix;
  buyerProofModule?: ServiceBuyerProofModule;

  // 14. Strong Project Inquiry CTA
  ctaBadge: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimaryLabel: string;
  ctaHref?: string;
}
