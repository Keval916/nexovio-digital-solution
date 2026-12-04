import { ServicePageConfig } from "./types";

export const webDesignConfig: ServicePageConfig = {
  slug: "web-design",
  url: "/services/web-design",
  breadcrumbName: "Website Design",
  serviceType: "Website Design Services",
  primaryKeyword: "website design services",

  eyebrow: "CONVERSION-FOCUSED WEB DESIGN",
  h1Leading: "Strategic",
  h1Highlight: "Website Design Services",
  h1Trailing: "Built to Convert",
  heroSummary:
    "We design modern, brand-aligned corporate websites, high-converting landing pages, and responsive redesigns that earn visitor trust within three seconds and turn traffic into qualified inquiries.",
  heroDescription:
    "Great website design is not just aesthetic polish—it is visual hierarchy, persuasive messaging clarity, effortless mobile navigation, and friction-free lead capture working in harmony across every screen size.",
  heroBadges: [
    "Conversion-First Layouts",
    "Corporate Website Redesigns",
    "Mobile-Responsive Systems",
    "WCAG Contrast & Accessibility",
  ],
  heroImage: "/images/services/web-design/web-design-hero-workspace.jpg",
  heroImageAlt:
    "Web designer crafting a modern responsive corporate website layout in Figma",
  primaryCtaLabel: "Start Your Website Redesign",
  secondaryCtaLabel: "Book Design Review",

  aeoSummary: {
    whatItIs:
      "Visual architecture, responsive page layout, copy hierarchy, trust framing, and landing page design for corporate websites and marketing funnels.",
    bestFor:
      "Companies whose websites look dated, fail to convert ad/SEO traffic, or misrepresent their current service maturity.",
    typicalTimeline:
      "2–4 weeks for complete multi-page website design mockups and style systems ready for development.",
    engagementOptions:
      "Standalone Figma web design packages or unified Design + Next.js/WordPress implementation.",
  },

  targetCustomersTitle: "Who Our Website Design Services Help",
  targetCustomersSubtitle:
    "Focused specifically on marketing websites, corporate presence, and conversion campaigns (distinct from deep SaaS app UX research).",
  targetCustomers: [
    {
      segment: "Businesses Outgrowing Dated Sites",
      need: "A credible, trustworthy visual upgrade that reflects today's pricing tier and enterprise service caliber.",
    },
    {
      segment: "Growth & Demand-Gen Teams",
      need: "Dedicated campaign landing pages engineered around clear value propositions, social proof, and higher form submission rates.",
    },
    {
      segment: "Rebranding & Expanding Companies",
      need: "Unified typography, color systems, and modular page templates that scale cleanly as new services launch.",
    },
    {
      segment: "Agencies Seeking White-Label Design",
      need: "Clean Figma marketing layouts ready for seamless developer buildout.",
    },
  ],

  problemsTitle: "Common Website Design Failures We Fix",
  problemsSolved: [
    {
      problem: "Generic Template Look That Blends Into Competitors",
      solution:
        "Custom visual identity, intentional spacing, and tailored diagrams/photography set your brand apart immediately.",
    },
    {
      problem: "Cluttered Heroes With Unclear Next Steps",
      solution:
        "Focused above-the-fold headlines paired with outcome-driven subcopy and unmistakable primary CTA hierarchy.",
    },
    {
      problem: "Broken Mobile Layouts & Tiny Tap Targets",
      solution:
        "Every breakpoint—mobile phone, tablet, laptop, and wide monitor—is crafted cleanly before code begins.",
    },
    {
      problem: "Light & Dark Theme Contrast Issues",
      solution:
        "Accessible color tokens guarantee sharp readability across both bright daylight displays and dark mode themes.",
    },
  ],

  capabilitiesEyebrow: "DESIGN CAPABILITIES",
  capabilitiesTitle: "Marketing & Corporate Website Design Scope",
  capabilitiesSubtitle:
    "Focused on brand credibility, persuasive messaging structure, and responsive visual precision.",
  capabilities: [
    {
      id: "corporate-web-redesign",
      title: "Corporate Website Redesigns",
      badge: "Authority Upgrade",
      iconName: "Layout",
      image:
        "/images/services/web-design/portfolio-breathing-home-web-design.jpg",
      imageAlt:
        "Modern responsive home wellness website redesign displayed on desktop",
      description:
        "Modern visual overhaul organizing complex service menus, trust proof, and buyer journeys into clear executive navigation.",
      deliverables: [
        "Homepage + core service & about templates",
        "Responsive desktop, tablet & mobile grids",
        "Light & dark theme styling specifications",
      ],
    },
    {
      id: "conversion-landing-pages",
      title: "Campaign & Conversion Landing Pages",
      badge: "Lead Generation",
      iconName: "TrendingUp",
      image:
        "/images/services/web-design/portfolio-crush-coffee-web-design.jpg",
      imageAlt:
        "Conversion-focused specialty coffee brand landing page design showcase",
      description:
        "Focused pages built for PPC ads, SEO pillar hubs, and product launches with benefit comparison blocks and clear inquiry forms.",
      deliverables: [
        "Above-the-fold hook & proof hierarchy",
        "Structured FAQ & objection handling blocks",
        "High-contrast form & CTA placement",
      ],
    },
    {
      id: "responsive-design-systems",
      title: "Web Style Guides & Component Libraries",
      badge: "Modular Scale",
      iconName: "Palette",
      image:
        "/images/services/web-design/portfolio-infinity-fitness-web-design.jpg",
      imageAlt:
        "Dynamic multi-breakpoint fitness brand web design showcase across devices",
      description:
        "Reusable Figma card systems, typography scales, button states, and iconography guidelines so new pages never look pieced together.",
      deliverables: [
        "Typography scale & spacing tokens",
        "Interactive hover/focus button & card specs",
        "Clean asset & SVG icon library",
      ],
    },
  ],

  deliverablesTitle: "What You Receive from a Web Design Engagement",
  deliverablesSubtitle:
    "Structured, pixel-accurate Figma files ready for our engineering team or yours.",
  deliverables: [
    {
      category: "Visual Strategy & Wireframes",
      items: [
        "Homepage & core service wireframe blueprints",
        "Competitive positioning & trust placement audit",
        "Typography, palette & contrast accessibility system",
        "Custom hero & section art direction",
      ],
    },
    {
      category: "Full Responsive Page Mockups",
      items: [
        "Desktop (1440px) & Mobile (390px) complete views",
        "Interactive header dropdown & mobile drawer states",
        "Form validation, error & success UI designs",
        "Blog & case study editorial reading templates",
      ],
    },
    {
      category: "Engineering-Ready Handoff",
      items: [
        "Clean named Figma frames & auto-layout",
        "Export-ready WebP imagery & crisp vector SVGs",
        "CSS color/shadow/radius design tokens",
        "Walkthrough review with frontend developers",
      ],
    },
  ],

  techTitle: "Web Design & Prototyping Toolset",
  techSubtitle:
    "Collaborative cloud tools giving stakeholders effortless live commenting and exact developer specs.",
  techGroups: [
    {
      category: "Visual & UI Design",
      tools: ["Figma Auto-Layout", "Figma Variables", "Adobe Illustrator", "Photoshop"],
    },
    {
      category: "Wireframing & Strategy",
      tools: ["FigJam Flows", "Loom Walkthroughs", "Contrast Checkers", "Content Matrices"],
    },
    {
      category: "Implementation Parity",
      tools: ["Tailwind Tokens", "Next.js Ready Grids", "SVG Optimization", "WebP/AVIF"],
    },
    {
      category: "Conversion Review",
      tools: ["Above-Fold Checks", "Mobile Thumb Zones", "GA4 Funnel Review", "A/B Concepts"],
    },
  ],

  applicationsTitle: "Website Design Across Business Sectors",
  applicationsSubtitle:
    "Clean visual positioning tailored to buyer expectations in each vertical.",
  applications: [
    {
      industry: "B2B Technology & SaaS",
      useCase:
        "Clarity-first product storytelling pairing sharp UI screenshots with trustworthy security & integration badges.",
      outcome: "Stronger demo request velocity from enterprise evaluators.",
      image: "/images/services/web-design/web-design-tools-showcase.jpg",
      imageAlt: "Web design system showcase comparing color tokens and typography",
    },
    {
      industry: "Healthcare & Professional Clinics",
      useCase:
        "Calm, approachable typography, empathetic color systems, and friction-free intake navigation.",
      outcome: "Improved patient confidence and higher appointment form completions.",
      image: "/images/case-studies/inside-injury/inside-injury-website-redesign-laptop-desk.jpg",
      imageAlt: "Inside Injury clean healthcare service website design on laptop",
    },
    {
      industry: "Specialty Retail & Local Leaders",
      useCase:
        "High-impact photography showcase paired with quick service lookup and prominent booking CTAs.",
      outcome: "Distinct brand recall vs. generic neighborhood templates.",
      image: "/images/services/web-design/web-design-cta-workspace.jpg",
      imageAlt: "Clean studio desk displaying custom responsive website layouts",
    },
  ],

  methodologyTitle: "Our Collaborative Website Design Workflow",
  methodologySubtitle:
    "Structured creative checkpoints so visual direction aligns cleanly with business goals before full page rollout.",
  methodology: [
    {
      step: "01",
      tag: "Discovery",
      title: "Brand & Conversion Audit",
      description:
        "Evaluate existing site bounce triggers, competitor visual positioning, and priority buyer actions.",
      deliverable: "Creative Direction & Sitemap",
    },
    {
      step: "02",
      tag: "Structure",
      title: "Page Flow & Copy Wireframes",
      description:
        "Map headline hierarchy, section rhythm, and CTA placements before colors or textures.",
      deliverable: "Low-Fidelity Wireframes",
    },
    {
      step: "03",
      tag: "Craft",
      title: "Visual Concepts & Responsive Polish",
      description:
        "Design flagship pages first for direction sign-off, then build every inner page across desktop and mobile.",
      deliverable: "Interactive Figma Design Files",
    },
    {
      step: "04",
      tag: "Handoff",
      title: "Developer Specs & Launch Review",
      description:
        "Export clean SVG/WebP assets, verify frontend build fidelity, and polish responsive spacing.",
      deliverable: "QA-Approved Visual System",
    },
  ],

  caseStudyIntro:
    "See how intentional visual redesigns improved credibility and conversions across client platforms:",
  caseStudySlugs: [
    "inside-injury",
    "infiniti-home-comfort",
    "parts-connexion",
  ],

  whyNexovioTitle: "Why Businesses Choose Nexovio for Web Design",
  whyNexovio: [
    {
      title: "Engineered With Developers in the Room",
      description:
        "Our designers collaborate directly with Next.js and SEO engineers—so animations stay smooth, fonts load cleanly, and Core Web Vitals stay green.",
    },
    {
      title: "Messaging Clarity Over Decorative Clutter",
      description:
        "Every section answers what a buyer needs next: what you deliver, who it serves, proven credibility, and how to inquire.",
    },
    {
      title: "Seamless Design-to-Production Continuity",
      description:
        "Option to stop at clean Figma handoff or let our full-stack engineers deploy the pixel-exact live site.",
    },
  ],

  faqDescription:
    "Details on website design vs. UI/UX engineering, deliverables format, copywriting alignment, and timelines.",
  faqs: [
    {
      question: "What is the difference between your Website Design and UI/UX Design services?",
      answer:
        "Website Design focuses on corporate marketing websites, conversion landing pages, brand alignment, and persuasive page layouts. UI/UX Design focuses on complex SaaS applications, user research, multi-role dashboards, usability testing, and Figma component design systems.",
    },
    {
      question: "Can Nexovio both design and build the final coded website?",
      answer:
        "Yes. Most clients engage us seamlessly across Figma web design followed directly by Next.js, WordPress, or Shopify engineering so zero visual fidelity is lost in translation.",
    },
    {
      question: "Do you supply Figma source files if we have an internal dev team?",
      answer:
        "Yes. Everything is organized in clean Figma auto-layout pages with typography styles, color tokens, responsive variants, and exportable image/SVG assets.",
    },
    {
      question: "Will the design look sharp in both Light Mode and Dark Mode?",
      answer:
        "We validate WCAG contrast ratios across all text, borders, badges, and buttons—ensuring crisp readability whether your brand prefers clean daylight white, dark mode, or adaptive theming.",
    },
  ],

  relatedServices: [
    {
      name: "UI/UX Design Services",
      href: "/services/ui-ux-design",
      description:
        "In-depth user research, SaaS interface workflows, interactive prototypes, and product design systems.",
    },
    {
      name: "Custom Web Development",
      href: "/services/web-development",
      description:
        "Turn approved web designs into fast Next.js, React, or custom WordPress production websites.",
    },
    {
      name: "Graphic Design Services",
      href: "/services/graphic-design",
      description:
        "Logo identities, custom illustrations, pitch decks, and digital campaign assets.",
    },
  ],

  buyerProofModule: {
    badge: "MARKETING REDESIGN vs. PRODUCT UX",
    title: "Website Redesign Deliverables Checklist & Boundary With Product UI/UX",
    subtitle:
      "Need a high-converting corporate marketing site refresh or deep SaaS workflow prototyping? See exactly what this redesign service includes—without opening two pages.",
    blocks: [
      {
        label: "Website Design Scope (Marketing & Lead Sites)",
        badge: "THIS SERVICE",
        tone: "info",
        summary: "Built to position your brand, clarify offers, pass mobile readability benchmarks, and turn organic/paid visits into booked calls.",
        details: [
          "Homepage, service landing pages, comparison tables & conversion funnel layout",
          "Mobile-responsive Figma templates ready for clean Web/CMS implementation",
          "Visual trust hierarchy, above-the-fold CTA placement & Core Web Vitals-friendly typography",
        ],
      },
      {
        label: "Inside Injury Redesign Benchmark",
        badge: "PROVEN EXAMPLE",
        tone: "success",
        summary: "Modernized a high-trust legal firm website with mobile thumb-friendly intake, clear case evaluation pathways, and fast LCP.",
        details: [
          "+70% website traffic growth following structural redesign & navigation clarity",
          "+55% increase in qualified client inquiries via mobile-first form UX",
          "0.8s mobile LCP load time across service pages",
        ],
      },
      {
        label: "When You Need Product UI/UX Design Instead",
        badge: "DISTINCT SCOPE",
        tone: "warning",
        summary: "Designing multi-step SaaS dashboards, authenticated customer portals, or mobile app state flows belongs in our dedicated UI/UX practice.",
        details: [
          "User interviews, task-flow mapping & clickable Figma app prototypes",
          "Design systems with complex table states, permissions & empty/error flows",
          "Explore dedicated UI/UX Product Systems if you are building software screens",
        ],
      },
    ],
    checklistTitle: "Marketing Website Redesign Checklist",
    checklistItems: [
      "Audit existing traffic pages & top exit URLs",
      "Clarify H1 offer, proof metrics & ICP fit above the fold",
      "Standardize mobile nav & zero-friction contact forms",
      "Align redesign CTAs with active sales calendar/CRM flow",
    ],
    ctaLabel: "Request Marketing Website Redesign",
    ctaHref: "/contact?service=web-design&topic=Marketing-Website-Redesign",
    secondaryLinkLabel: "Need SaaS App UX Instead? See UI/UX Design",
    secondaryLinkHref: "/services/ui-ux-design",
    proofCaseLabel: "View Inside Injury Case Study →",
    proofCaseHref: "/case-studies/inside-injury",
  },

  ctaBadge: "CONVERSION WEB DESIGN",
  ctaTitle: "Give Your Brand a Website Buyers Immediately Trust",
  ctaDescription:
    "Share your current website URL or upcoming launch goals with our design team for a focused redesign plan and quote.",
  ctaPrimaryLabel: "Request Website Design Quote",
  ctaHref: "/contact?service=web-design&topic=Marketing-Website-Redesign",
};

export const uiUxDesignConfig: ServicePageConfig = {
  slug: "ui-ux-design",
  url: "/services/ui-ux-design",
  breadcrumbName: "UI/UX Design",
  serviceType: "UI/UX Design Services",
  primaryKeyword: "UI/UX design services",

  eyebrow: "SAAS PRODUCT & INTERFACE ARCHITECTURE",
  h1Leading: "Research-Driven",
  h1Highlight: "UI/UX Design Services",
  h1Trailing: "for Digital Products",
  heroSummary:
    "We provide end-to-end UX research, user flow architecture, Figma interactive prototyping, SaaS dashboard design, and tokenized design systems that boost product adoption and retention.",
  heroDescription:
    "Complex web platforms, SaaS tools, and mobile applications fail when users get lost in multi-step forms or crowded dashboards. Nexovio simplifies intricate software workflows into intuitive, learnable digital interfaces validated before engineering starts.",
  heroBadges: [
    "UX Research & Heuristic Audits",
    "SaaS Product & Portal UI",
    "Interactive Figma Prototyping",
    "Tokenized Design Systems",
  ],
  heroImage: "/images/services/uiux-hero-designer.jpg",
  heroImageAlt:
    "Product UI/UX designer testing interactive SaaS dashboard workflows in Figma",
  primaryCtaLabel: "Plan Your Product UX",
  secondaryCtaLabel: "Book UX Architecture Call",

  aeoSummary: {
    whatItIs:
      "Product UX research, information architecture, user journey mapping, clickable Figma prototypes, SaaS application interfaces, and scalable UI component libraries.",
    bestFor:
      "SaaS startups, fintech/healthtech product teams, enterprise internal tools, and platforms experiencing user onboarding drop-off.",
    typicalTimeline:
      "2–3 weeks for focused UX audits & clickable MVP prototypes; 4-8 weeks for full SaaS design systems.",
    engagementOptions:
      "Product UX discovery sprints, full MVP design, or embedded monthly product designer retainers.",
  },

  targetCustomersTitle: "Who Product UI/UX Design Is Built For",
  targetCustomersSubtitle:
    "Dedicated to interactive software, web apps, portals, and mobile products where workflow efficiency drives retention.",
  targetCustomers: [
    {
      segment: "B2B SaaS Founders & PMs",
      need: "Turn complex technical workflows into clean self-serve onboarding and clear pricing/dashboard experiences.",
    },
    {
      segment: "Fintech & Healthcare Platforms",
      need: "Clarity-critical dashboards, intuitive compliance checks, and low-error multi-step forms across desktop and mobile.",
    },
    {
      segment: "Existing Products Suffering Churn",
      need: "UX heuristic audits and usability improvements to fix confusing navigation and incomplete onboarding.",
    },
    {
      segment: "Engineering Teams Lacking Consistency",
      need: "A single source of truth Figma component library matching production React/Tailwind tokens.",
    },
  ],

  problemsTitle: "Product Usability Challenges We Solve",
  problemsSolved: [
    {
      problem: "Users Abandoning Multi-Step Onboarding Flows",
      solution:
        "Progressive disclosure, inline helper cues, and reduced cognitive load lift first-session activation rates.",
    },
    {
      problem: "Inconsistent UI Patterns Across Product Modules",
      solution:
        "Standardized Figma design tokens, table conventions, modal specs, and empty/error states restore unity.",
    },
    {
      problem: "Costly Rework During Software Engineering",
      solution:
        "Validating edge cases, mobile views, and interactive Figma flows upfront prevents expensive sprint mid-course changes.",
    },
    {
      problem: "Dense Data Tables That Overwhelm Operators",
      solution:
        "Smart hierarchy, bulk selection patterns, slide-over detail drawers, and clear status badges speed daily tasks.",
    },
  ],

  capabilitiesEyebrow: "PRODUCT UX DISCIPLINES",
  capabilitiesTitle: "Specialized UI/UX Design Capabilities",
  capabilitiesSubtitle:
    "Focused on measurable usability, rapid prototyping, and friction-free developer collaboration.",
  capabilities: [
    {
      id: "ux-research-audits",
      title: "UX Research & Heuristic Audits",
      badge: "Evidence First",
      iconName: "Search",
      image: "/images/services/ui-ux/01-ux-research-personas.jpg",
      imageAlt:
        "UX researcher mapping user personas and product usability insights",
      description:
        "Stakeholder interviews, funnel drop-off reviews, and Nielsen heuristic teardowns uncovering exact friction points in your product.",
      deliverables: [
        "Role-based user personas & job stories",
        "Prioritized UX friction severity matrix",
        "Task completion benchmark criteria",
      ],
    },
    {
      id: "architecture-user-flows",
      title: "Information Architecture & User Flows",
      badge: "Logical Structure",
      iconName: "Workflow",
      image: "/images/services/ui-ux/03-user-flows-journey-mapping.jpg",
      imageAlt: "Product architect sketching multi-role SaaS user journey flows",
      description:
        "Mapping end-to-end decision trees, permission states, empty states, and edge cases cleanly before high-fidelity UI starts.",
      deliverables: [
        "End-to-end user task diagrams",
        "Navigation taxonomy & role views",
        "Error, loading & empty-state mapping",
      ],
    },
    {
      id: "wireframing-prototyping",
      title: "Wireframing & Interactive Figma Prototypes",
      badge: "Testable Early",
      iconName: "Layers",
      image: "/images/services/ui-ux/06-interactive-prototyping.jpg",
      imageAlt: "Interactive clickable Figma prototype running user test flow",
      description:
        "Low- and mid-fidelity clickable prototypes allowing founders and pilot customers to click through real flows before writing code.",
      deliverables: [
        "Clickable desktop & mobile prototypes",
        "Modal, drawer & form transition states",
        "Stakeholder & user test iteration loops",
      ],
    },
    {
      id: "saas-interface-design",
      title: "SaaS Dashboards & Web App UI",
      badge: "Flagship Craft",
      iconName: "Layout",
      image: "/images/services/ui-ux/05-ui-interface-design.jpg",
      imageAlt: "High-fidelity SaaS analytics and operational dashboard UI design",
      description:
        "Crisp data visualization, workspace tables, filter systems, and multi-tenant admin consoles engineered for daily power users.",
      deliverables: [
        "Clean KPI & reporting card systems",
        "Advanced filtering & bulk action UX",
        "Accessible dark & light mode palettes",
      ],
    },
    {
      id: "design-systems",
      title: "Component Libraries & Design Systems",
      badge: "Dev Aligned",
      iconName: "Sparkles",
      image: "/images/services/ui-ux/07-design-systems-components.jpg",
      imageAlt: "Modular UI component library and Figma variables system",
      description:
        "Scalable Figma component sets using Variables, Auto Layout, and strict variant states mapped cleanly to React and Tailwind.",
      deliverables: [
        "Color, spacing & radius Figma Variables",
        "Documented button, input, badge & table sets",
        "Zero-ambiguity engineer handoff specs",
      ],
    },
    {
      id: "usability-handoff",
      title: "Usability Testing & Developer QA",
      badge: "Ship Parity",
      iconName: "CheckCircle2",
      image: "/images/services/ui-ux/10-developer-handoff.jpg",
      imageAlt: "Product designer reviewing staged frontend code with engineer",
      description:
        "Moderated prototype feedback checks plus post-build visual QA inside staging environments to preserve pixel intent.",
      deliverables: [
        "Moderated user test summary & fixes",
        "Dev Mode annotation & spacing specs",
        "Staging UI implementation audit",
      ],
    },
  ],

  deliverablesTitle: "Product UI/UX Artifacts Delivered",
  deliverablesSubtitle:
    "Comprehensive research documentation, testable flows, and production-structured Figma libraries.",
  deliverables: [
    {
      category: "Research & UX Architecture",
      items: [
        "UX Audit Report or Discovery Brief",
        "Full Application Sitemap & Permission Matrix",
        "End-to-End Task Flow Diagrams",
        "Low-Fidelity Structural Wireframes",
      ],
    },
    {
      category: "High-Fidelity Product UI",
      items: [
        "Interactive Clickable Figma Prototype",
        "All Core App Views + Empty/Error/Loading States",
        "Responsive Web App & Native Mobile Breakpoints",
        "Data Visualization & Dashboard Patterns",
      ],
    },
    {
      category: "Design System & Handoff",
      items: [
        "Figma Component Library with Variables",
        "WCAG AA Accessibility Contrast Sign-off",
        "React/Tailwind Token Mapping Guide",
        "Loom Video Walkthroughs for Engineering",
      ],
    },
  ],

  techTitle: "Product UX & Prototyping Stack",
  techSubtitle:
    "Collaborative product design tools tailored for rapid user validation and frictionless code handoff.",
  techGroups: [
    {
      category: "Core Product UI",
      tools: ["Figma Variables", "Figma Dev Mode", "Auto Layout", "Interactive Prototypes"],
    },
    {
      category: "UX Flows & Research",
      tools: ["FigJam Journey Maps", "Maze / User Testing", "Heuristic Matrices", "IA Trees"],
    },
    {
      category: "Systems & Accessibility",
      tools: ["Design Tokens", "WCAG 2.1 AA Tools", "SVG Component Sets", "Motion Specs"],
    },
    {
      category: "Engineering Sync",
      tools: ["Tailwind Mapping", "React Component Specs", "Git/Linear Handoff", "Storybook Sync"],
    },
  ],

  applicationsTitle: "Product Domains We Design For",
  applicationsSubtitle:
    "Proven clarity in regulated, workflow-heavy, and consumer product categories.",
  applications: [
    {
      industry: "Fintech & Mobile Banking",
      useCase:
        "Biometric onboarding, instant ledger visibility, transfer confirmation flows, and spending insights.",
      outcome: "Friction-free financial workflows trusted by everyday mobile savers.",
      image: "/images/case-studies/fintech-mobile-app/strata-financial-mobile-banking-app-hero-showcase.jpg",
      imageAlt: "Strata Financial mobile banking UI/UX screens designed by Nexovio",
    },
    {
      industry: "Telehealth & Patient Scheduling",
      useCase:
        "Empathetic symptom intake, clinician calendar matching, and clean accessible visit summaries.",
      outcome: "Substantially faster patient intake and higher completed bookings.",
      image: "/images/case-studies/lumina-health-patient-experience/lumina-health-telemedicine-portal-laptop-desk.jpg",
      imageAlt: "Lumina Health clean accessible telehealth product UX",
    },
    {
      industry: "Cloud Ops & B2B Workspaces",
      useCase:
        "Role-based permissions dashboards, telemetry graphs, and API configuration consoles.",
      outcome: "Faster admin onboarding and lower enterprise support ticket volume.",
      image: "/images/home/workflow-cards/ui-ux-product-design.jpg",
      imageAlt: "UI/UX designer organizing SaaS interface cards and design tokens",
    },
  ],

  methodologyTitle: "Our Research-Led Product UX Process",
  methodologySubtitle:
    "Test assumptions quickly in Figma before spending engineering sprints building the wrong interface.",
  methodology: [
    {
      step: "01",
      tag: "Research",
      title: "Workflow & User Audit",
      description:
        "Interview domain experts, review analytics drop-offs, and map user roles alongside functional edge cases.",
      deliverable: "UX Findings & Architecture Flows",
    },
    {
      step: "02",
      tag: "Wireframe",
      title: "Information Flow & Prototypes",
      description:
        "Draft clean structural screens and clickable Figma navigation to validate core journeys early.",
      deliverable: "Clickable Low-Fi Flow Prototype",
    },
    {
      step: "03",
      tag: "Interface",
      title: "Visual System & Edge States",
      description:
        "Apply full typography, tokens, dashboards, dark/light themes, error handling, and mobile views.",
      deliverable: "Tokenized Figma Component System",
    },
    {
      step: "04",
      tag: "Verify",
      title: "Usability Check & Build QA",
      description:
        "Iterate from pilot user feedback and audit live staging screens alongside software engineers.",
      deliverable: "Signed-Off Production UI",
    },
  ],

  caseStudyIntro:
    "Review how structured product UX improved completion flows and usability across Nexovio client platforms:",
  caseStudySlugs: [
    "fintech-mobile-app",
    "lumina-health-patient-experience",
    "b2b-digital-platform",
  ],

  whyNexovioTitle: "Why Product Teams Choose Nexovio UX",
  whyNexovio: [
    {
      title: "We Think in Edge Cases, Not Just Happy Paths",
      description:
        "Every dashboard includes long table strings, zero-data empty states, validation errors, and permission boundaries—so developers never have to improvise.",
    },
    {
      title: "Design Tokens Built for React & Tailwind",
      description:
        "Clean Figma variable naming maps directly to engineering codebases, eliminating back-and-forth styling friction.",
    },
    {
      title: "Unified UX + Engineering Option",
      description:
        "Need just Figma designs for your internal engineers, or full React/Next.js + Mobile implementation? We flex cleanly to your roadmap.",
    },
  ],

  faqDescription:
    "Questions about our Figma UX workflow, UX audits for live apps, timelines, and developer handoff.",
  faqs: [
    {
      question: "Can you audit and redesign UX for an existing live SaaS app?",
      answer:
        "Yes. We frequently start with a focused UX Heuristic & Drop-Off Audit on live products—identifying confusing screens and proposing clean Figma improvements that ship incrementally without breaking user habits.",
    },
    {
      question: "Do we receive interactive Figma prototypes before frontend coding begins?",
      answer:
        "Yes. Every core workflow is wired as an interactive prototype in Figma so founders, product owners, and pilot users can test clicks and transitions prior to development.",
    },
    {
      question: "Are mobile app UI/UX and responsive web app states included?",
      answer:
        "Yes. Depending on your scope, we design responsive web app breakpoints alongside native iOS and Android interface guidelines cleanly in one design system.",
    },
    {
      question: "What makes UI/UX Design distinct from Marketing Website Design?",
      answer:
        "UI/UX focuses on deep software interaction design—user research, role dashboards, multi-step tools, state machines, and scalable component libraries—whereas Website Design focuses on brand positioning and marketing conversion funnels.",
    },
  ],

  relatedServices: [
    {
      name: "Mobile App Development",
      href: "/services/mobile-app-development",
      description:
        "Turn validated iOS and Android UI/UX prototypes into native-feeling React Native applications.",
    },
    {
      name: "Custom Web Development",
      href: "/services/web-development",
      description:
        "Full-stack SaaS portals and custom web applications built directly from your Figma system.",
    },
    {
      name: "Website Design Services",
      href: "/services/web-design",
      description:
        "High-converting corporate marketing pages aligned with your new SaaS product identity.",
    },
  ],

  buyerProofModule: {
    badge: "ANNOTATED HANDOFF SPECIMEN",
    title: "What a Complete Figma & Developer Handoff Package Includes",
    subtitle:
      "Before engineering writes a single component, your product lead can inspect research inputs, structured revision checkpoints, and documented Figma dev specs.",
    blocks: [
      {
        label: "Discovery & UX Research Inputs",
        badge: "INPUTS",
        tone: "info",
        summary: "Every wireframe starts from documented user friction—never guesswork.",
        details: [
          "Audit of live session funnels, drop-off points, and support ticket blockers",
          "Task-flow diagrams covering edge cases, empty states, and permission boundaries",
          "Low-fidelity structural review approved prior to high-fidelity visual polish",
        ],
      },
      {
        label: "Two Structured Revision Cycles",
        badge: "PROTOTYPE SIGN-OFF",
        tone: "default",
        summary: "Predictable stakeholder review cadence with interactive Figma prototypes.",
        details: [
          "Cycle 1: Interactive click-through prototype usability walkthrough with async Loom annotations",
          "Cycle 2: Edge-case refinement, responsive breakpoint pass & accessibility contrast QA (WCAG 2.1 AA)",
          "Full interactive prototype approved on mobile & desktop frames before handoff",
        ],
      },
      {
        label: "Developer-Ready Figma Specification",
        badge: "DEV HANDOFF",
        tone: "success",
        summary: "Clean component specs engineers can translate directly into React / Tailwind tokens.",
        details: [
          "Named CSS variable design tokens (color, spacing, type scale, dark/light modes)",
          "Every component state documented: hover, focus, active, loading, error & validation",
          "Lumina Health onboarding redesign cut drop-off by 46% using this exact handoff workflow",
        ],
      },
    ],
    ctaLabel: "Request UI/UX Discovery & Prototype",
    ctaHref: "/contact?service=ui-ux-design&topic=Product-UX-Prototype-And-Handoff",
    secondaryLinkLabel: "Need a Corporate Marketing Site Instead? →",
    secondaryLinkHref: "/services/web-design",
    proofCaseLabel: "Inspect Lumina Health Patient Portal Case Study →",
    proofCaseHref: "/case-studies/lumina-health-patient-experience",
  },

  ctaBadge: "PRODUCT UX ARCHITECTURE",
  ctaTitle: "Design Software Interfaces Users Adopt Effortlessly",
  ctaDescription:
    "Share your product brief, active app URL, or MVP feature list to map research inputs, revision rounds, and Figma developer handoff.",
  ctaPrimaryLabel: "Discuss Product UI/UX",
  ctaHref: "/contact?service=ui-ux-design&topic=Product-UX-Design-Sprint",
};

export const graphicDesignConfig: ServicePageConfig = {
  slug: "graphic-design",
  url: "/services/graphic-design",
  breadcrumbName: "Graphic Design",
  serviceType: "Graphic Design Services",
  primaryKeyword: "graphic design services",

  eyebrow: "VISUAL BRANDING & CREATIVE PRODUCTION",
  h1Leading: "Distinctive",
  h1Highlight: "Graphic Design Services",
  h1Trailing: "for Modern Brands",
  heroSummary:
    "We craft cohesive brand identities, business logo systems, investor pitch decks, digital ad creatives, and print/packaging collateral that make your company instantly recognizable across every touchpoint.",
  heroDescription:
    "Fragmented DIY graphics dilute credibility before a sales call even starts. Nexovio provides senior brand designers who build unified visual languages—covering logos, guidelines, campaign graphics, and high-stakes sales decks.",
  heroBadges: [
    "Logo & Brand Identity Systems",
    "Investor & Sales Pitch Decks",
    "Digital Ad & Social Creatives",
    "Print & Product Packaging",
  ],
  heroImage: "/images/services/graphic-design/graphic-hero-designer.jpg",
  heroImageAlt:
    "Brand graphic designer reviewing color swatches, typography, and print mockups",
  primaryCtaLabel: "Elevate Your Brand Visuals",
  secondaryCtaLabel: "Book Brand Consultation",

  aeoSummary: {
    whatItIs:
      "Commercial brand identity creation, logos, typography guidelines, presentation pitch decks, marketing brochures, packaging, and digital campaign visuals.",
    bestFor:
      "Growing startups formalizing their identity, B2B teams prepping investor or enterprise sales decks, and consumer brands launching campaigns.",
    typicalTimeline:
      "1–3 weeks for pitch decks & campaign creative; 3–5 weeks for full brand identity systems.",
    engagementOptions:
      "Fixed-scope branding packages, pitch-deck sprints, or ongoing monthly creative retainers.",
  },

  targetCustomersTitle: "Who Our Graphic Design Services Serve",
  targetCustomersSubtitle:
    "Designed for teams needing cohesive, publication-grade visual identity across digital and physical channels.",
  targetCustomers: [
    {
      segment: "New Ventures & Rebranding Companies",
      need: "A timeless logo suite, brand guidelines handbook, and unified typography/color language.",
    },
    {
      segment: "B2B Founders & Revenue Leaders",
      need: "Persuasive investor pitch decks, executive one-pagers, and polished enterprise proposal templates.",
    },
    {
      segment: "Marketing & Performance Ad Teams",
      need: "Scroll-stopping social carousel graphics, LinkedIn ad visuals, and trade-show banners on fast turnarounds.",
    },
    {
      segment: "Consumer & Retail Brands",
      need: "Print-ready product packaging dielines, menus, inserts, and cohesive digital catalog banners.",
    },
  ],

  problemsTitle: "Visual Brand Challenges We Solve",
  problemsSolved: [
    {
      problem: "Mismatched Decks, Ads & Web Visuals",
      solution:
        "Clear brand guidelines enforce exact font pairings, logo spacing, icon stroke weights, and palette rules across channels.",
    },
    {
      problem: "Crowded Sales Presentations That Lose Attention",
      solution:
        "Visual storytelling slides turn dense bullet lists into scannable diagrams, crisp charts, and persuasive proof frames.",
    },
    {
      problem: "Low Ad Click-Through From Generic Stock Templates",
      solution:
        "Custom campaign creative tailored specifically to each platform aspect ratio stops the scroll naturally.",
    },
    {
      problem: "Missing Vector & Print-Ready Source Formats",
      solution:
        "Every project ships clean master source files—AI, EPS, SVG, CMYK Print PDF, and crisp web-optimized PNG/WebP.",
    },
  ],

  capabilitiesEyebrow: "CREATIVE DISCIPLINES",
  capabilitiesTitle: "Graphic & Brand Design Services",
  capabilitiesSubtitle:
    "From foundational brand books to rapid monthly campaign production.",
  capabilities: [
    {
      id: "brand-identity",
      title: "Logo Suites & Brand Identity Systems",
      badge: "Core Identity",
      iconName: "PenTool",
      image: "/images/services/graphic-design/gallery-logos-branding.jpg",
      imageAlt: "Custom geometric brand logo marks and stationery identity suite",
      description:
        "Original primary logos, responsive icon marks, palette systems, typography hierarchies, and comprehensive brand usage manuals.",
      deliverables: [
        "Vector logo variants (dark, light, mono)",
        "Complete Brand Guidelines PDF book",
        "Business stationery & email signatures",
      ],
    },
    {
      id: "pitch-decks-collateral",
      title: "Pitch Decks & Corporate Collateral",
      badge: "B2B Sales",
      iconName: "Layers",
      image: "/images/services/graphic-design/gallery-pitch-deck.jpg",
      imageAlt: "Modern corporate presentation pitch deck layouts cleanly arranged",
      description:
        "Editable Google Slides / PowerPoint / Figma pitch decks, whitepapers, capability brochures, and custom infographics.",
      deliverables: [
        "15–25 custom master slide layouts",
        "Clean charts, architecture & timeline graphics",
        "Editable presentation deck + print PDF",
      ],
    },
    {
      id: "campaign-social-creative",
      title: "Digital Campaign & Social Media Assets",
      badge: "Growth Creative",
      iconName: "Sparkles",
      image: "/images/services/graphic-design/gallery-social-posts.jpg",
      imageAlt: "Series of cohesive social media marketing graphic templates",
      description:
        "Consistent social templates, paid acquisition ad variations, YouTube thumbnails, blog headers, and event banners.",
      deliverables: [
        "Sized multi-channel ad sets (LinkedIn/Meta)",
        "Reusable Figma social templates",
        "Consistent typography & badge overlays",
      ],
    },
    {
      id: "print-packaging",
      title: "Print Collateral & Product Packaging",
      badge: "CMYK Ready",
      iconName: "Award",
      image: "/images/services/graphic-design/gallery-packaging-cosmetics.jpg",
      imageAlt: "Premium bespoke consumer product box and label packaging design",
      description:
        "Print-checked brochures, trade-show displays, retail packaging dielines, and unboxing stationery prepared at 300 DPI.",
      deliverables: [
        "CMYK color separation & bleed-ready PDFs",
        "3D packaging & merch visualization mockups",
        "Vendor-ready printer specification sheets",
      ],
    },
  ],

  deliverablesTitle: "Print & Digital Creative Files Included",
  deliverablesSubtitle:
    "Organized source archives guaranteeing your marketing team and print vendors have every format needed.",
  deliverables: [
    {
      category: "Brand Identity & Vector Masters",
      items: [
        "Scalable SVG, EPS & Adobe Illustrator (.AI) files",
        "Primary, stacked & monochrome mark variants",
        "Hex, RGB, CMYK & Pantone color references",
        "Web & Print font licensing checklist",
      ],
    },
    {
      category: "Presentations & Brochures",
      items: [
        "Editable PowerPoint (.pptx) & Google Slides",
        "Corporate capability decks & case-study PDFs",
        "Custom icon & diagram illustrations",
        "Interactive clickable PDF navigation",
      ],
    },
    {
      category: "Campaigns & Packaging",
      items: [
        "300 DPI print-ready PDFs with crop/bleed marks",
        "Web-optimized PNG & WebP social sets",
        "Editable Canva/Figma marketing templates",
        "Structured asset delivery archive",
      ],
    },
  ],

  techTitle: "Creative Production Tools & Formats",
  techSubtitle:
    "Industry-standard creative software paired with collaborative Figma review boards.",
  techGroups: [
    {
      category: "Brand & Vector",
      tools: ["Adobe Illustrator", "Corel/Vector SVG", "Font Systems", "Grid Construction"],
    },
    {
      category: "Print & Layout",
      tools: ["Adobe InDesign", "Adobe Photoshop", "300 DPI CMYK Print", "Dieline Specs"],
    },
    {
      category: "Presentations & Social",
      tools: ["Figma Creative", "Google Slides", "PowerPoint Masters", "Motion Banners"],
    },
    {
      category: "Review & Delivery",
      tools: ["3D Mockup Staging", "WCAG Color Checks", "SVG Optimization", "Shared Asset Kits"],
    },
  ],

  applicationsTitle: "Visual Creative Across Industries",
  applicationsSubtitle:
    "Cohesive graphic design tailored to the tone, buyers, and physical/digital formats of each sector.",
  applications: [
    {
      industry: "Consumer Packaging & Food/Beverage",
      useCase:
        "Shelf-ready coffee packaging, menus, promotional banners, and seasonal offer graphics.",
      outcome: "Consistent visual identity across physical boxes and online social ads.",
      image: "/images/services/graphic-design/gallery-coffee-packaging.jpg",
      imageAlt: "Custom roasted coffee pouch and box packaging graphic design",
    },
    {
      industry: "Corporate Services & Consulting",
      useCase:
        "Multi-page capability brochures, annual reports, trade-show backdrops, and sales decks.",
      outcome: "Sharp executive credibility in high-ticket enterprise RFP reviews.",
      image: "/images/services/graphic-design/gallery-corporate-brochure.jpg",
      imageAlt: "Corporate print capability brochure spread and typography layout",
    },
    {
      industry: "Digital Campaigns & E-Commerce Promos",
      useCase:
        "High-contrast sale hero banners, product feature callout cards, and social carousels.",
      outcome: "Faster campaign launch turnaround with cohesive multi-platform branding.",
      image: "/images/services/graphic-design/gallery-sale-ad-banner.jpg",
      imageAlt: "Promotional digital e-commerce campaign banner artwork",
    },
  ],

  methodologyTitle: "How We Craft Memorable Brand Identities",
  methodologySubtitle:
    "Structured exploration ensuring distinct original work rather than off-the-shelf clip art.",
  methodology: [
    {
      step: "01",
      tag: "Briefing",
      title: "Brand Positioning & Moodboards",
      description:
        "Explore audience tone, competitor visual noise, and two distinct creative moodboard directions.",
      deliverable: "Creative Brief & Visual Moodboard",
    },
    {
      step: "02",
      tag: "Concepts",
      title: "Original Sketches & Primary Routes",
      description:
        "Present focused original logo marks, slide templates, or key visuals in realistic mockups for clear comparison.",
      deliverable: "2–3 Distinct Creative Concepts",
    },
    {
      step: "03",
      tag: "Refinement",
      title: "Detail Polishing & Guideline Build",
      description:
        "Refine geometry, color balance, contrast, and build accompanying templates, collateral, and usage rules.",
      deliverable: "Brand Guidelines & Collateral Suite",
    },
    {
      step: "04",
      tag: "Production",
      title: "Print Checks & Master Export",
      description:
        "Deliver verified vector masters, CMYK print proofs, editable decks, and web graphics cleanly zipped.",
      deliverable: "Full Production Source Archive",
    },
  ],

  caseStudyIntro:
    "See how cohesive brand presentation supports stronger digital engagement across full-stack client engagements:",
  caseStudySlugs: [
    "infiniti-home-comfort",
    "parts-connexion",
    "b2b-digital-platform",
  ],

  whyNexovioTitle: "Why Brands Work With Nexovio Designers",
  whyNexovio: [
    {
      title: "100% Original Vector Craft—Zero Generic Clip Art",
      description:
        "Every logo mark and brand motif is constructed cleanly on geometric grids so trademarks, embroideries, signage, and favicons stay razor-sharp.",
    },
    {
      title: "Built to Flow Into Digital Websites & Apps",
      description:
        "Our brand designers verify palettes, typography weights, and SVG assets directly with our web & UI/UX teams so your identity works digitally from launch day.",
    },
    {
      title: "Complete Editable Source Ownership",
      description:
        "No proprietary lock-in: every editable Illustrator, InDesign, Figma, PowerPoint, and print-ready PDF file transfers directly to your team.",
    },
  ],

  faqDescription:
    "Answers covering logo ownership, print preparation, pitch deck timelines, and monthly creative support.",
  faqs: [
    {
      question: "Do we receive editable vector source files and commercial font info?",
      answer:
        "Yes. Upon completion you receive scalable AI, EPS, SVG, and print-ready PDF source files along with web-ready PNG/WebP variants and exact font/color documentation.",
    },
    {
      question: "Can Nexovio refresh an existing logo and keep our recognizable equity?",
      answer:
        "Yes. We regularly modernize legacy marks—cleaning up line weights for digital small-screen clarity, updating typography, and standardizing colors without throwing away brand recognition.",
    },
    {
      question: "Do you handle urgent investor or enterprise sales pitch decks?",
      answer:
        "Yes. Our dedicated pitch-deck sprint cleans up messaging hierarchy, designs custom charts/architecture visuals, and delivers an editable PowerPoint, Google Slides, or Figma deck within 5–10 business days.",
    },
    {
      question: "Can we retain Nexovio monthly for ongoing campaign graphics and brochures?",
      answer:
        "Yes. Growing marketing teams and agencies frequently use flexible monthly creative retainers for continuous ad banners, social carousels, blog illustrations, and event print materials.",
    },
  ],

  relatedServices: [
    {
      name: "Website Design Services",
      href: "/services/web-design",
      description:
        "Bring your refreshed brand identity straight onto conversion-focused corporate landing pages.",
    },
    {
      name: "UI/UX Design Services",
      href: "/services/ui-ux-design",
      description:
        "Extend brand typography and palette tokens cleanly across SaaS dashboards and mobile apps.",
    },
    {
      name: "SEO & Digital Marketing",
      href: "/services/seo-digital-marketing",
      description:
        "Deploy fresh campaign graphics across paid acquisition, social channels, and content marketing.",
    },
  ],

  buyerProofModule: {
    badge: "BRAND IDENTITY & HANDOFF MINI-PORTFOLIO",
    title: "Approved Brand Identity Deliverables & Production File Handoff",
    subtitle:
      "See how our branding engagements package vector logos, application mockups, and source files—and seamlessly connect to your website redesign.",
    blocks: [
      {
        label: "Scalable Logo System & Brand Book",
        badge: "IDENTITY ASSETS",
        tone: "info",
        summary: "Clean geometric wordmarks, icon marks, light/dark lockups, and typographic hierarchy.",
        details: [
          "Primary horizontal, stacked square, and monochrome favicon variants",
          "HEX, RGB, CMYK, and Pantone color specifications with minimum contrast pairings",
          "Typography rules tested for crisp web and print legibility",
        ],
      },
      {
        label: "Digital & Marketing Application Mockups",
        badge: "CAMPAIGN READY",
        tone: "default",
        summary: "Real-world mockups validating how your new identity performs across touchpoints.",
        details: [
          "Social media, LinkedIn carousel, and paid ad banner templates",
          "Sales/investor pitch deck master layouts and one-pager PDF templates",
          "Web hero banner & email header previews aligned for website build handoff",
        ],
      },
      {
        label: "Complete Source File Handoff Kit",
        badge: "FULL OWNERSHIP",
        tone: "success",
        summary: "Zero locked proprietary formats—you receive every editable vector and production file.",
        details: [
          "Editable vector masters: SVG, AI, EPS, and high-res transparent PNG",
          "Figma brand library tokens & Canva/Figma editable social marketing kit",
          "Print-ready CMYK PDF/X exports with bleed and trim marks",
        ],
      },
    ],
    ctaLabel: "Start Brand Identity & Creative Brief",
    ctaHref: "/contact?service=graphic-design&topic=Brand-Identity-And-File-Handoff",
    secondaryLinkLabel: "Pair With a Website Redesign →",
    secondaryLinkHref: "/services/web-design",
  },

  ctaBadge: "BRAND IDENTITY & DESIGN",
  ctaTitle: "Build a Visual Identity Your Market Remembers",
  ctaDescription:
    "Whether launching a brand book, upgrading an investor deck, or scaling campaign creative, share your goals for a clean estimate.",
  ctaPrimaryLabel: "Start Creative Brief",
  ctaHref: "/contact?service=graphic-design&topic=Brand-Identity-And-Creative-Brief",
};
