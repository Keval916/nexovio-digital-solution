import {
  Code2,
  ShoppingBag,
  Palette,
  Layout,
  Smartphone,
  PenTool,
  TrendingUp,
  FileSpreadsheet,
  Sparkles,
  Cpu,
  Bot,
  MessageSquare,
  Zap,
  BrainCircuit,
  Users,
  Briefcase,
  BookOpen,
  Handshake,
  Tag,
  ShieldCheck,
} from "lucide-react";

export interface MegaMenuServiceItem {
  name: string;
  href: string;
  description: string;
  category: string;
  icon: React.ElementType;
  previewImage: string;
  previewAlt: string;
  previewHeadline: string;
  highlights: string[];
}

export const CORE_SERVICES_MENU: MegaMenuServiceItem[] = [
  {
    name: "Web Development",
    href: "/services/web-development",
    description: "Next.js apps, SaaS portals, WordPress & resilient API systems.",
    category: "Engineering",
    icon: Code2,
    previewImage: "/images/services/web-development/web-dev-hero.jpg",
    previewAlt: "Senior engineer writing Next.js web application code",
    previewHeadline: "Sub-Second Next.js & Portal Architecture",
    highlights: [
      "App Router SSR & Core Web Vitals speed",
      "REST, GraphQL & CRM API integrations",
      "100% client Git source ownership",
    ],
  },
  {
    name: "E-Commerce Development",
    href: "/services/ecommerce-development",
    description: "High-converting Shopify Plus, WooCommerce & headless stores.",
    category: "Commerce",
    icon: ShoppingBag,
    previewImage:
      "/images/case-studies/parts-connexion/ui-ux-designer-automotive-ecommerce-desk.jpg",
    previewAlt: "Storefront architect structuring multi-SKU e-commerce catalog",
    previewHeadline: "Fast Storefronts Built to Convert Buyers",
    highlights: [
      "Shopify OS 2.0, WooCommerce HPOS & Next.js",
      "Instant SKU filtering & mobile express pay",
      "Clean Product schema & ERP stock sync",
    ],
  },
  {
    name: "Web Design",
    href: "/services/web-design",
    description: "Conversion-focused corporate websites & landing redesigns.",
    category: "Design",
    icon: Palette,
    previewImage: "/images/home/hero-agency-collaboration.webp",
    previewAlt: "Design strategists reviewing website layout conversion metrics",
    previewHeadline: "Trust-Building Corporate Redesigns",
    highlights: [
      "Persuasive hierarchy built in Figma first",
      "Crisp responsive desktop & mobile grids",
      "Accessible light & dark theme parity",
    ],
  },
  {
    name: "UI/UX Design",
    href: "/services/ui-ux-design",
    description: "UX research, SaaS interfaces & interactive Figma design systems.",
    category: "Product UX",
    icon: Layout,
    previewImage: "/images/services/ui-ux-design-studio-team.jpg",
    previewAlt: "Product UI/UX designers collaborating on Figma design system",
    previewHeadline: "Intuitive SaaS Flows & Token Libraries",
    highlights: [
      "Heuristic UX audits & user journey maps",
      "Clickable Figma prototypes before build",
      "React & Tailwind matched token specs",
    ],
  },
  {
    name: "Mobile App Development",
    href: "/services/mobile-app-development",
    description: "Cross-platform iOS & Android React Native applications.",
    category: "Mobile",
    icon: Smartphone,
    previewImage:
      "/images/case-studies/fintech-mobile-app/ui-ux-designer-fintech-mobile-app-desk.jpg",
    previewAlt: "Product designer validating mobile banking screens on laptop",
    previewHeadline: "Unified iOS & Android Mobile Releases",
    highlights: [
      "Biometrics, push alerts & offline SQLite sync",
      "TestFlight & Android APK sprint previews",
      "App Store & Play Store compliance guidance",
    ],
  },
  {
    name: "Graphic Design",
    href: "/services/graphic-design",
    description: "Brand identity suites, pitch decks & marketing collateral.",
    category: "Creative",
    icon: PenTool,
    previewImage: "/images/services/graphic-design/graphic-hero-designer.jpg",
    previewAlt: "Brand designer creating vector logo suite and color swatches",
    previewHeadline: "Memorable Visual Brand Identities",
    highlights: [
      "Scalable vector logo & guideline books",
      "Investor pitch decks & social campaign kits",
      "Print-ready CMYK packaging & brochures",
    ],
  },
  {
    name: "SEO & Digital Marketing",
    href: "/services/seo-digital-marketing",
    description: "Technical SEO code fixes, structured schema & lead growth.",
    category: "Growth",
    icon: TrendingUp,
    previewImage: "/images/blog/mastering-core-web-vitals-performance.webp",
    previewAlt: "Performance specialist auditing live Core Web Vitals telemetry",
    previewHeadline: "Code-Level SEO & Compounding Leads",
    highlights: [
      "Canonical, sitemap & Web Vitals code fixes",
      "Commercial keyword intent & JSON-LD schema",
      "Transparent GA4 conversion attribution",
    ],
  },
  {
    name: "Data Entry & Excel",
    href: "/services/data-entry-services",
    description: "Excel sheets, client CRM hygiene & catalog ops starting at $4/hr.",
    category: "From $4/hr",
    icon: FileSpreadsheet,
    previewImage:
      "/images/services/data-entry/data-quality-assurance-audit-team.jpg",
    previewAlt: "Data operations analysts reviewing client dataset accuracy",
    previewHeadline: "NDA-Protected Data Specialists ($4/hr+)",
    highlights: [
      "Excel formula cleanup & multi-tab merges",
      "HubSpot, Salesforce & Shopify SKU updates",
      "Dual-pass 99.9% human QA under mutual NDA",
    ],
  },
];

export const AI_SOLUTIONS_MENU: MegaMenuServiceItem[] = [
  {
    name: "AI Development",
    href: "/services/ai-development",
    description: "Custom ML models, OCR document vision & private cloud backends.",
    category: "Flagship",
    icon: Sparkles,
    previewImage: "/images/services/services-hero-team.jpg",
    previewAlt: "AI engineering leads reviewing custom machine learning architecture",
    previewHeadline: "Production Enterprise AI Engineering",
    highlights: [
      "Deterministic scoring & classification APIs",
      "Layout-aware OCR table & invoice capture",
      "Private VPC & zero-retention isolation",
    ],
  },
  {
    name: "Generative AI Development",
    href: "/services/generative-ai-development",
    description: "Custom LLM copilots, structured generation & prompt eval suites.",
    category: "GenAI",
    icon: Cpu,
    previewImage: "/images/home/approach-product-team.webp",
    previewAlt: "Product engineers mapping custom generative LLM workflows",
    previewHeadline: "Controlled Domain Copilots & Evals",
    highlights: [
      "Streaming SSE copilots inside SaaS UIs",
      "Strict JSON schemas & prompt version evals",
      "Multi-provider LLM router architecture",
    ],
  },
  {
    name: "AI Search & RAG Solutions",
    href: "/services/ai-search-rag",
    description: "Hybrid vector search over PDFs & SQL with verified citations.",
    category: "Enterprise RAG",
    icon: BrainCircuit,
    previewImage:
      "/images/services/generative-ai/genai-process-collaboration.jpg",
    previewAlt: "AI architects mapping hybrid vector database RAG architecture",
    previewHeadline: "Citation-Backed Private Knowledge AI",
    highlights: [
      "Dense vector + BM25 + cross-encoder rerank",
      "Document ACL filtering before synthesis",
      "Clickable inline source citations",
    ],
  },
  {
    name: "AI Agent Development",
    href: "/services/ai-agent-development",
    description: "Multi-step state-graph tool agents with human approval gates.",
    category: "Agents",
    icon: Bot,
    previewImage:
      "/images/case-studies/b2b-digital-platform/ui-ux-designer-enterprise-saas-desk.jpg",
    previewAlt: "Developer configuring autonomous AI agent execution telemetry",
    previewHeadline: "Autonomous Multi-Step Tool Workers",
    highlights: [
      "Typed REST/SQL tool execution boundaries",
      "Human-in-the-loop pause/approve queues",
      "Full span tracing & spend circuit breakers",
    ],
  },
  {
    name: "AI Chatbot Development",
    href: "/services/ai-chatbot-development",
    description: "24/7 website, WhatsApp & Slack assistants synced with CRMs.",
    category: "Assistants",
    icon: MessageSquare,
    previewImage:
      "/images/services/data-entry/client-crm-database-management-team.jpg",
    previewAlt: "Support operations leads reviewing live CRM & bot handoffs",
    previewHeadline: "Omnichannel Support & Lead Assistants",
    highlights: [
      "Web chat, Meta WhatsApp & Slack integration",
      "Grounded help-center + live order lookup",
      "Smooth transcript summary handoff to staff",
    ],
  },
  {
    name: "AI Automation Solutions",
    href: "/services/ai-automation-solutions",
    description: "Automate invoice extraction, CRM routing & ticket triage pipelines.",
    category: "Automation",
    icon: Zap,
    previewImage: "/images/services/data-entry/pdf-invoice-document-data-entry.jpg",
    previewAlt: "Operations specialist overseeing automated invoice extraction pipelines",
    previewHeadline: "24/7 Back-Office Workflow Pipelines",
    highlights: [
      "Checksum-validated PDF invoice processing",
      "Resilient retry queues replacing brittle zaps",
      "n8n, Python & FastAPI scalable workers",
    ],
  },
];

export const EXPLORE_MENU_COLUMNS = {
  studio: [
    {
      name: "About Nexovio Studio",
      href: "/about",
      description: "Engineering philosophy, core team values & how we build.",
      icon: Users,
    },
    {
      name: "White-Label Agency Partnership",
      href: "/agency-partnership",
      description: "Hire our in-house engineers to build your agency's client projects under NDA.",
      icon: Handshake,
    },
    {
      name: "Free Technical & Speed Audit",
      href: "/#free-audit",
      description: "Actionable 24-hour Core Web Vitals & SEO architecture review.",
      icon: ShieldCheck,
    },
  ],
  resources: [
    {
      name: "Verified Case Studies (7)",
      href: "/case-studies",
      description: "Before-and-after metrics across B2B SaaS, Fintech & Commerce.",
      icon: Briefcase,
    },
    {
      name: "Engineering & SEO Blog",
      href: "/blog",
      description: "In-depth technical guides on Next.js, RAG, UX & Web Vitals.",
      icon: BookOpen,
    },
    {
      name: "Website Development Packages",
      href: "/pricing",
      description: "Transparent fixed packages mapped cleanly by business stage.",
      icon: Tag,
    },
  ],
  spotlights: [
    {
      title: "Verified Enterprise & SMB Impact",
      subtitle: "From +240% SaaS Demo Signups to +185% Local Organic Leads",
      image:
        "/images/case-studies/hub/case-studies-hero-happy-client-team-project-success-hd.jpg",
      imageAlt: "Client and project lead celebrating launch milestone at Nexovio",
      href: "/case-studies",
      cta: "Explore Case Studies",
    },
    {
      title: "24-Hour Free Technical SEO Audit",
      subtitle: "Identify Core Web Vitals, crawl & conversion leaks cleanly",
      image: "/images/home/free-website-audit-workspace.webp",
      imageAlt: "Specialist analyzing Core Web Vitals speed metrics on laptop",
      href: "/#free-audit",
      cta: "Request Free Audit",
    },
    {
      title: "Hire Us Behind Your Agency Brand",
      subtitle: "Your agency has the client project—our in-house team builds it under NDA",
      image:
        "/images/services/seo/seo-digital-marketing-specialist-laptop.jpg",
      imageAlt: "Agency consultant coordinating white-label delivery partnership",
      href: "/agency-partnership",
      cta: "Hire Us for Client Work",
    },
  ],
};
