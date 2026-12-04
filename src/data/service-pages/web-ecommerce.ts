import { ServicePageConfig } from "./types";

export const webDevelopmentConfig: ServicePageConfig = {
  slug: "web-development",
  url: "/services/web-development",
  breadcrumbName: "Custom Web Development",
  serviceType: "Custom Web Development Services",
  primaryKeyword: "custom web development services",

  eyebrow: "CUSTOM WEB & APPLICATION ENGINEERING",
  h1Leading: "Custom",
  h1Highlight: "Web Development Services",
  h1Trailing: "Built for Speed & Scale",
  heroSummary:
    "We engineer fast, maintainable business websites, SaaS portals, WordPress platforms, and custom web applications with Next.js, TypeScript, and resilient APIs.",
  heroDescription:
    "Off-the-shelf templates slow down under custom business logic, CRM integrations, and growing search traffic. Nexovio builds production web architectures engineered to pass Core Web Vitals, rank cleanly on Google, and handle real operational workflows.",
  heroBadges: [
    "Next.js & React App Router",
    "Core Web Vitals Optimized",
    "WordPress & Headless CMS",
    "Custom REST & GraphQL APIs",
  ],
  heroImage: "/images/services/web-development/web-dev-hero.jpg",
  heroImageAlt:
    "Senior full-stack developer building a custom Next.js web application",
  primaryCtaLabel: "Discuss Your Web Project",
  secondaryCtaLabel: "Schedule Technical Call",

  aeoSummary: {
    whatItIs:
      "Full-cycle custom engineering for business websites, interactive web applications, client portals, and third-party API integrations using Next.js, React, Node.js, or clean WordPress architectures.",
    bestFor:
      "B2B firms, SaaS startups, healthcare & service portals, and growing organizations outgrowing slow website builders.",
    typicalTimeline:
      "4–8 weeks for custom corporate websites; 8–14+ weeks for full-stack portals & SaaS platforms.",
    engagementOptions:
      "Fixed-scope milestone builds, dedicated sprint retainers, or white-label agency execution.",
  },

  targetCustomersTitle: "Who Custom Web Development Serves",
  targetCustomersSubtitle:
    "Built for teams that view their website or web portal as revenue-critical software rather than a static online brochure.",
  targetCustomers: [
    {
      segment: "B2B Companies & Service Leaders",
      need: "Fast, authoritative websites with CRM-connected intake flows, interactive calculators, and strong organic search architecture.",
    },
    {
      segment: "SaaS Founders & Product Teams",
      need: "Multi-tenant dashboards, role-based authentication, Stripe subscription billing, and reliable API backbones.",
    },
    {
      segment: "Operations-Heavy Enterprises",
      need: "Custom client portals, internal admin tools, and live sync between ERPs, databases, and customer-facing interfaces.",
    },
    {
      segment: "Digital Marketing Agencies",
      need: "Reliable engineering partners to execute complex Next.js or headless WordPress builds on predictable timelines.",
    },
  ],

  problemsTitle: "Technical Bottlenecks We Eliminate",
  problemsSolved: [
    {
      problem: "Bloated Builders & Failing Core Web Vitals",
      solution:
        "We replace plugin-heavy templates with semantic React/Next.js bundles that minimize JavaScript execution and hit green LCP and INP scores.",
    },
    {
      problem: "Disconnected CRM, ERP & Billing Tools",
      solution:
        "We build fault-tolerant webhook pipelines and REST/GraphQL middleware connecting HubSpot, Salesforce, Stripe, and internal SQL databases.",
    },
    {
      problem: "Rigid CMS Publishing & Developer Dependencies",
      solution:
        "Modular headless CMS schemas and clean ACF/Gutenberg setups empower marketing teams to launch campaign pages safely without breaking layout.",
    },
    {
      problem: "Insecure Legacy Codebases & Downtime Risk",
      solution:
        "Strict TypeScript typing, input validation, role-based authorization, automated backups, and CI/CD pipelines eliminate fragile hotfixes.",
    },
  ],

  capabilitiesEyebrow: "ENGINEERING CAPABILITIES",
  capabilitiesTitle: "What We Build in Custom Web Engineering",
  capabilitiesSubtitle:
    "Every architecture is chosen based on your publishing cadence, security requirements, and long-term maintenance budget.",
  capabilities: [
    {
      id: "nextjs-web-apps",
      title: "Next.js & React Web Applications",
      badge: "Flagship Stack",
      iconName: "Code2",
      image: "/images/home/workflow-cards/websites-web-apps.jpg",
      imageAlt: "Custom Next.js web application dashboard interface on monitor",
      description:
        "Server-rendered marketing platforms, SEO content hubs, and reactive browser applications engineered for instant page loads and clean HTML structure.",
      deliverables: [
        "App Router SSR & Static Edge caching",
        "Strict TypeScript & accessible semantics",
        "Automated XML sitemaps & JSON-LD schema",
      ],
    },
    {
      id: "saas-client-portals",
      title: "Digital Product & Client Portals",
      badge: "Full-Stack",
      iconName: "Layers",
      image: "/images/home/workflow-cards/saas-portals-products.jpg",
      imageAlt: "Cloud SaaS product portal interface showing team analytics",
      description:
        "Role-gated customer dashboards, onboarding flows, document vaults, and subscription portals built with PostgreSQL, MongoDB, and secure session auth.",
      deliverables: [
        "RBAC permissions & SSO/OAuth workflows",
        "Stripe billing, invoicing & usage metering",
        "Real-time tables, exports & audit trails",
      ],
    },
    {
      id: "wordpress-headless",
      title: "Custom WordPress & Headless CMS",
      badge: "Editorial Freedom",
      iconName: "Globe",
      image: "/images/services/web-development/web-dev-process-workspace.jpg",
      imageAlt: "Developers structuring clean headless CMS schemas at workspace",
      description:
        "Zero-bloat WordPress themes without slow page builders, or Sanity/Strapi/Contentful headless CMS setups feeding ultra-fast Next.js frontends.",
      deliverables: [
        "Custom post types & reusable block systems",
        "Draft previews & role-based publishing",
        "Clean URL routing & 301 redirect governance",
      ],
    },
    {
      id: "api-integrations",
      title: "API Development & System Integration",
      badge: "Connected Data",
      iconName: "Workflow",
      image: "/images/services/web-development/web-dev-team-collaboration.jpg",
      imageAlt: "Software architects reviewing API integration payloads together",
      description:
        "Custom Node.js/Python microservices, CRM lead sync, payment webhooks, and legacy database bridges designed with retry queues and monitoring.",
      deliverables: [
        "HubSpot, Salesforce, Zoho & Airtable sync",
        "Stripe, Razorpay & multi-currency checkout APIs",
        "Rate-limited, idempotent webhook workers",
      ],
    },
    {
      id: "site-speed-migrations",
      title: "Legacy Rebuilds & Platform Migrations",
      badge: "SEO Safe",
      iconName: "Gauge",
      image: "/images/services/custom-web-development-process-solutions.webp",
      imageAlt: "Engineering workflow balancing speed optimization and clean code",
      description:
        "Seamless migration from aging PHP, Wix, or heavy WordPress stacks onto modern cloud infrastructure while preserving search equity.",
      deliverables: [
        "Complete URL inventory & 301 redirect map",
        "Metadata, canonical & schema parity QA",
        "Zero-downtime DNS & Vercel/AWS rollout",
      ],
    },
    {
      id: "security-devops",
      title: "Enterprise Security & Performance QA",
      badge: "Production Hardened",
      iconName: "ShieldCheck",
      image: "/images/blog/mastering-core-web-vitals-performance.webp",
      imageAlt:
        "Software engineer inspecting Core Web Vitals speed and server telemetry dashboards",
      description:
        "OWASP input hardening, CSP security headers, automated end-to-end verification, and structured observability before any production push.",
      deliverables: [
        "CSP, HSTS & strict API validation",
        "Playwright smoke tests & Lighthouse checks",
        "Structured logging & uptime alerting",
      ],
    },
  ],

  deliverablesTitle: "Technical Deliverables Included in Every Build",
  deliverablesSubtitle:
    "Clear engineering standards from repository setup through post-launch handover.",
  deliverables: [
    {
      category: "Frontend & SEO Architecture",
      items: [
        "Responsive mobile-first UI implementation",
        "Semantic H1–H3 structure & ARIA landmarks",
        "WebP/AVIF media pipeline with explicit sizing",
        "Dynamic Open Graph, canonicals & JSON-LD schema",
      ],
    },
    {
      category: "Backend, Auth & Data Layer",
      items: [
        "Normalized PostgreSQL or MongoDB schemas",
        "Server-side Zod validation & safe error handling",
        "Role-based access & JWT/OAuth security",
        "Third-party CRM, payment & email API hooks",
      ],
    },
    {
      category: "Quality Assurance & Handover",
      items: [
        "Staging environment for live client sign-off",
        "Cross-browser & iOS/Android viewport verification",
        "Git repository transfer with clean documentation",
        "Team training video & 30-day warranty support",
      ],
    },
  ],

  techTitle: "Modern Web Technologies We Ship With",
  techSubtitle:
    "Battle-tested frameworks selected for developer maintainability, hiring ecosystem, and long-term performance.",
  techGroups: [
    {
      category: "Frontend Frameworks",
      tools: ["Next.js (App Router)", "React 18+", "TypeScript", "Tailwind CSS"],
    },
    {
      category: "Backend & Runtime",
      tools: ["Node.js", "Python / FastAPI", "PostgreSQL", "MongoDB & Prisma"],
    },
    {
      category: "CMS & Content",
      tools: ["WordPress (Custom)", "Sanity CMS", "Strapi", "Contentful"],
    },
    {
      category: "Cloud & Infrastructure",
      tools: ["Vercel Edge", "AWS S3 & EC2", "Cloudflare CDN", "GitHub Actions"],
    },
  ],

  applicationsTitle: "Business Applications We Engineer",
  applicationsSubtitle:
    "Tailored digital architectures across B2B services, cloud software, healthcare, and regulated workflows.",
  applications: [
    {
      industry: "B2B SaaS & Enterprise Cloud",
      useCase:
        "Marketing architecture paired with self-serve trial onboarding, documentation search, and telemetry dashboards.",
      outcome:
        "Clear enterprise positioning, sub-second page transitions, and qualified pipeline attribution.",
      image: "/images/case-studies/b2b-digital-platform/apex-cloud-enterprise-platform-laptop-desk.jpg",
      imageAlt: "Apex Cloud Systems B2B SaaS web platform interface on laptop",
    },
    {
      industry: "Healthcare & Legal Intake Portals",
      useCase:
        "Accessible patient/client assessment flows, HIPAA-conscious form routing, and appointment scheduling portals.",
      outcome:
        "Higher completed submissions on mobile and dramatic reduction in manual staff phone triage.",
      image: "/images/case-studies/lumina-health-patient-experience/lumina-health-telemedicine-portal-laptop-desk.jpg",
      imageAlt: "Lumina Health telemedicine web portal across desktop screen",
    },
    {
      industry: "Regional Trades & Franchise Systems",
      useCase:
        "Multi-location service architectures with instant financing estimators and calendar dispatch sync.",
      outcome:
        "Higher local organic visibility across target municipalities and automated booking confirmation.",
      image: "/images/case-studies/infiniti-home-comfort/infiniti-home-comfort-hvac-booking-platform-laptop-desk.jpg",
      imageAlt: "Infiniti Home Comfort regional web platform and booking flow",
    },
  ],

  methodologyTitle: "Our Custom Web Engineering Workflow",
  methodologySubtitle:
    "Weekly demos, transparent Git milestones, and zero surprise launch weeks.",
  methodology: [
    {
      step: "01",
      tag: "Discovery",
      title: "Architecture & Data Spec",
      description:
        "Audit existing URLs, map user workflows, define API schemas, and lock Core Web Vitals performance budgets.",
      deliverable: "Technical Spec & Sitemap Blueprint",
    },
    {
      step: "02",
      tag: "Design Sync",
      title: "Component System & UI Build",
      description:
        "Translate approved Figma tokens into accessible, reusable React components tested across mobile and desktop breakpoints.",
      deliverable: "Interactive Staging Component Library",
    },
    {
      step: "03",
      tag: "Engineering",
      title: "Backend, CMS & API Integration",
      description:
        "Build database models, secure authentication, CRM lead webhooks, and structured SEO metadata pipelines.",
      deliverable: "Connected Staging Application",
    },
    {
      step: "04",
      tag: "Launch",
      title: "QA Verification & Redirect Rollout",
      description:
        "Run Lighthouse audits, verify 301 redirects, deploy to edge hosting, and hand over code plus team documentation.",
      deliverable: "Production Site + Documentation",
    },
  ],

  caseStudyIntro:
    "Explore verified web platforms and custom portals Nexovio has delivered for growing brands:",
  caseStudySlugs: [
    "b2b-digital-platform",
    "lumina-health-patient-experience",
    "infiniti-home-comfort",
  ],

  whyNexovioTitle: "Why Engineering Leaders Partner with Nexovio",
  whyNexovio: [
    {
      title: "Code Ownership with Zero Vendor Lock-In",
      description:
        "You own 100% of the repository, infrastructure credentials, and design system from day one—written in clean TypeScript any senior engineer can maintain.",
    },
    {
      title: "SEO & Speed Engineered from Line One",
      description:
        "We never bolt SEO onto the end of a sprint. Server rendering, clean headings, canonicals, and schema markup are built directly into your core templates.",
    },
    {
      title: "Direct Access to Senior Builders",
      description:
        "Work directly with the frontend, backend, and SEO engineers shipping your product—avoiding bloated agency account layers.",
    },
  ],

  faqDescription:
    "Clear answers about our custom web development stack, WordPress vs. Next.js decisions, timelines, and code ownership.",
  faqs: [
    {
      question: "When should we choose Next.js over WordPress for a business website?",
      answer:
        "Choose Next.js when performance, Core Web Vitals speed, complex interactive tools, custom portals, or omnichannel headless scale are priorities. WordPress remains a solid option when teams need classic plugin-driven editorial workflows, which we build cleanly without heavy visual page builders.",
    },
    {
      question: "Do we keep full source code and domain ownership?",
      answer:
        "Yes. All custom source code, Git commit history, cloud hosting accounts, and Figma design assets belong 100% to your company upon milestone completion.",
    },
    {
      question: "How do you protect existing Google search rankings during a rebuild?",
      answer:
        "Before touching code, we crawl every indexed URL, export metadata and traffic baselines, preserve URL slugs wherever sensible, and program exact 301/308 redirects for every changed path before DNS cutover.",
    },
    {
      question: "Can Nexovio integrate our web app with HubSpot, Salesforce, or Stripe?",
      answer:
        "Yes. We build direct API integrations and reliable server-side webhooks so lead submissions, customer accounts, invoices, and subscription statuses synchronize cleanly without relying on fragile multi-hop connectors.",
    },
    {
      question: "What ongoing support is included after launch?",
      answer:
        "Every launch includes a 30-day warranty window to resolve any post-release edge cases, plus optional monthly engineering retainers for new features, dependency security updates, and conversion optimization.",
    },
  ],

  relatedServices: [
    {
      name: "E-Commerce Website Development",
      href: "/services/ecommerce-development",
      description:
        "Custom Shopify, WooCommerce, and headless Next.js storefronts engineered for higher average order values.",
    },
    {
      name: "UI/UX Design Services",
      href: "/services/ui-ux-design",
      description:
        "SaaS UX research, interactive Figma prototyping, and component systems before frontend engineering begins.",
    },
    {
      name: "SEO & Digital Marketing",
      href: "/services/seo-digital-marketing",
      description:
        "Technical SEO remediation, Core Web Vitals tuning, and structured schema for qualified inbound growth.",
    },
  ],

  scopeMatrix: {
    badge: "SCOPE BY BUILD TYPE",
    title: "Buyer-Ready Scope Guide: Websites vs. Portals vs. SaaS",
    subtitle:
      "Select the engineering track that fits your project stage—each with fixed milestone deliverables, realistic timelines, and verified production proof.",
    columns: ["Project Track", "Core Deliverables", "Ballpark Timeline", "Qualifying Inputs"],
    rows: [
      {
        label: "High-Speed Business Website",
        cells: [
          "Next.js/WordPress architecture, mobile-first conversion layout, CMS collections, technical schema, Core Web Vitals optimization",
          "3 – 6 weeks",
          "Target sitemap, primary buyer offers, brand assets, analytics/CRM endpoints",
        ],
        proofLabel: "Infiniti Home Comfort (+185% Leads)",
        proofHref: "/case-studies/infiniti-home-comfort",
        ctaLabel: "Scope Website",
        ctaHref: "/contact?service=web-development&topic=Business-Website-Build",
      },
      {
        label: "Customer & B2B Portal",
        cells: [
          "Authenticated client dashboard, role-based access control, order/ticket/document status sync with HubSpot/ERP, audit logging",
          "6 – 10 weeks",
          "Core repetitive workflows, source system APIs, user roles & pilot group size",
        ],
        proofLabel: "Lumina Health Portal (-46% Drop-Off)",
        proofHref: "/case-studies/lumina-health-patient-experience",
        ctaLabel: "Scope Portal Pilot",
        ctaHref: "/contact?service=web-development&topic=Customer-Portal-Pilot",
      },
      {
        label: "Custom SaaS Web Application",
        cells: [
          "Multi-tenant Next.js + PostgreSQL architecture, Stripe subscription billing, SSO/permissions, API documentation & staging CI/CD",
          "8 – 16 weeks",
          "Product PRD/wireframes, tenant isolation needs, MVP feature priority list",
        ],
        proofLabel: "Apex Cloud SaaS (+240% Demos)",
        proofHref: "/case-studies/b2b-digital-platform",
        ctaLabel: "Scope SaaS Build",
        ctaHref: "/contact?service=web-development&topic=SaaS-Application-Build",
      },
    ],
    guideNote:
      "Evaluating a customer portal pilot first? Read our practical scoping breakdown on when a portal pays back.",
    guideLinkLabel: "Read Customer Self-Service Portal Guide",
    guideLinkHref: "/blog/customer-self-service-portal-business-guide",
  },

  ctaBadge: "CUSTOM WEB ARCHITECTURE",
  ctaTitle: "Ready to Upgrade Your Website or Web Application?",
  ctaDescription:
    "Share your project type, portal pilot goals, or technical bottlenecks with our engineering team for a clear scope and timeline estimate.",
  ctaPrimaryLabel: "Request Web Architecture Proposal",
  ctaHref: "/contact?service=web-development&topic=Custom-Web-Architecture-Proposal",
};

export const ecommerceDevelopmentConfig: ServicePageConfig = {
  slug: "ecommerce-development",
  url: "/services/ecommerce-development",
  breadcrumbName: "E-Commerce Development",
  serviceType: "E-Commerce Website Development Services",
  primaryKeyword: "e-commerce website development",

  eyebrow: "CUSTOM STOREFRONTS & DIGITAL COMMERCE",
  h1Leading: "High-Converting",
  h1Highlight: "E-Commerce Website Development",
  h1Trailing: "for Modern Brands",
  heroSummary:
    "We engineer fast, revenue-focused e-commerce platforms on Shopify, WooCommerce, and headless Next.js with instant mobile filtering, multi-gateway checkout, and live ERP/inventory sync.",
  heroDescription:
    "Slow product pages, clumsy variant selectors, and broken inventory feeds cost e-commerce brands thousands in abandoned carts every month. Nexovio builds conversion-optimized online stores designed around how real shoppers browse, filter, and check out.",
  heroBadges: [
    "Shopify & Shopify Plus",
    "Headless Next.js Commerce",
    "Custom WooCommerce Systems",
    "ERP, Inventory & GST/Tax Sync",
  ],
  heroImage: "/images/home/workflow-cards/ecommerce-online-stores.jpg",
  heroImageAlt:
    "High-speed responsive e-commerce storefront checkout experience on laptop",
  primaryCtaLabel: "Plan Your Store Build",
  secondaryCtaLabel: "Book Commerce Strategy Call",

  aeoSummary: {
    whatItIs:
      "End-to-end online store engineering covering custom Shopify themes/apps, optimized WooCommerce stores, B2B wholesale ordering portals, and headless Next.js storefronts.",
    bestFor:
      "D2C brands, automotive/industrial SKU distributors, multi-location retailers, and B2B wholesale suppliers.",
    typicalTimeline:
      "5–8 weeks for custom Shopify/WooCommerce stores; 8–14 weeks for headless high-SKU catalogs.",
    engagementOptions:
      "Full store launches, legacy platform migrations, CRO speed rescues, or dedicated catalog retainers.",
  },

  targetCustomersTitle: "Who Our E-Commerce Engineering Fits",
  targetCustomersSubtitle:
    "Built for merchants ready to move beyond cookie-cutter themes toward faster checkout and clean operational automation.",
  targetCustomers: [
    {
      segment: "High-SKU Niche Distributors",
      need: "Faceted year/make/model or specification filtering across thousands of SKUs without sluggish page loads.",
    },
    {
      segment: "Growing D2C Consumer Brands",
      need: "Distinct editorial merchandising, mobile-first upsells, subscription bundles, and crisp Core Web Vitals speed.",
    },
    {
      segment: "B2B Wholesale & Trade Suppliers",
      need: "Tiered customer pricing, net-terms invoicing, quick-order CSV uploads, and gated dealer account portals.",
    },
    {
      segment: "Merchants Migrating Off Legacy Carts",
      need: "Clean migration of products, customer orders, gift cards, and SEO URL equity with zero lost Google rankings.",
    },
  ],

  problemsTitle: "Storefront Friction We Solve",
  problemsSolved: [
    {
      problem: "Mobile Product Pages Taking 4+ Seconds",
      solution:
        "We eliminate heavy carousel scripts, optimize collection media, and stream server-rendered PDPs for snappy thumb browsing.",
    },
    {
      problem: "Clunky Search & Catalog Discovery",
      solution:
        "Instant attribute filtering, typo-tolerant search, and clean category taxonomy help buyers pinpoint the exact variant fast.",
    },
    {
      problem: "Manual Inventory & Order Re-Keying",
      solution:
        "Bidirectional API bridges keep warehouse stock, courier tracking, invoicing, and tax rules automatically synchronized.",
    },
    {
      problem: "Checkout Drop-Off & Limited Payment Options",
      solution:
        "Streamlined one-page/express checkout with Apple Pay, Stripe, Razorpay, multi-currency clarity, and transparent shipping quotes.",
    },
  ],

  capabilitiesEyebrow: "COMMERCE CAPABILITIES",
  capabilitiesTitle: "Specialized E-Commerce Engineering",
  capabilitiesSubtitle:
    "Tailored storefront technology matched cleanly to your catalog size, international footprint, and operational team.",
  capabilities: [
    {
      id: "shopify-engineering",
      title: "Custom Shopify & Plus Storefronts",
      badge: "D2C Favorite",
      iconName: "ShoppingBag",
      image:
        "/images/case-studies/parts-connexion/parts-connexion-homepage-design-laptop-mockup.jpg",
      imageAlt:
        "High-converting custom e-commerce homepage merchandising layout on laptop",
      description:
        "Bespoke Liquid OS 2.0 sections or Hydrogen storefronts without bloated third-party apps slowing down conversion.",
      deliverables: [
        "Modular merchandising blocks & mega-menus",
        "Native cart drawers & bundle upsells",
        "Custom webhook & fulfillment middleware",
      ],
    },
    {
      id: "headless-commerce",
      title: "Headless Next.js E-Commerce",
      badge: "Enterprise Speed",
      iconName: "Cpu",
      image:
        "/images/case-studies/parts-connexion/parts-connexion-ecommerce-responsive-laptop-mobile.jpg",
      imageAlt:
        "Responsive custom e-commerce interface rendered across laptop and mobile",
      description:
        "Decoupled React/Next.js frontends connected via Storefront API to unlock sub-second catalog browsing and bespoke configurators.",
      deliverables: [
        "ISR edge caching for thousands of SKUs",
        "Algolia / Typesense instant faceted search",
        "Unified editorial CMS + product storytelling",
      ],
    },
    {
      id: "b2b-wholesale-portals",
      title: "B2B Wholesale & Custom Calculators",
      badge: "High AOV",
      iconName: "Database",
      image:
        "/images/case-studies/parts-connexion/parts-connexion-consultation-strategy-desk.jpg",
      imageAlt:
        "E-commerce strategist reviewing B2B store orders and revenue dashboards on laptop",
      description:
        "Company account hierarchies, contract price books, custom volume estimators, and purchase-order checkout workflows.",
      deliverables: [
        "Customer-specific tier pricing rules",
        "Bulk SKU matrix & quote-to-order flows",
        "ERP invoice & credit-limit synchronization",
      ],
    },
    {
      id: "woocommerce-hardening",
      title: "High-Performance WooCommerce",
      badge: "WordPress Native",
      iconName: "Layers",
      image:
        "/images/case-studies/parts-connexion/ui-ux-designer-automotive-ecommerce-desk.jpg",
      imageAlt:
        "Store engineer structuring multi-category WooCommerce product catalogs on desktop",
      description:
        "Custom object caching, cleaned HPOS order tables, and streamlined checkout UX for brands invested in WordPress.",
      deliverables: [
        "High-Performance Order Storage (HPOS) tuning",
        "Bespoke theme without heavy page builders",
        "Multi-gateway tax & shipping zone setup",
      ],
    },
    {
      id: "commerce-seo",
      title: "Technical E-Commerce SEO & Schema",
      badge: "Organic Revenue",
      iconName: "Search",
      image: "/images/services/seo/google-search-seo-rankings-laptop.jpg",
      imageAlt:
        "Laptop displaying structured Google search rankings for commercial e-commerce queries",
      description:
        "Product, Offer, AggregateRating, and Breadcrumb structured data plus clean canonical handling across faceted URLs.",
      deliverables: [
        "Clean canonical rules preventing filter bloat",
        "Rich Product & FAQ JSON-LD implementation",
        "Google Merchant Center feed validation",
      ],
    },
    {
      id: "catalog-ai-assistance",
      title: "AI Product Chat & Data Entry Support",
      badge: "Full Ecosystem",
      iconName: "Sparkles",
      image: "/images/services/ai-chatbots/ecommerce-sales-chatbot-card.jpg",
      imageAlt: "AI product advisor helping an online shopper compare variants",
      description:
        "Pair clean product attribution spreadsheets with RAG-powered compatibility assistants that guide shoppers to the right item.",
      deliverables: [
        "Clean CSV/XLSX catalog normalization",
        "Compatibility Q&A & order lookup bots",
        "Automated alt-text & spec enrichment",
      ],
    },
  ],

  deliverablesTitle: "What Ships With Every E-Commerce Build",
  deliverablesSubtitle:
    "Every store launches conversion-ready, search-indexed, and cleanly connected to your fulfillment stack.",
  deliverables: [
    {
      category: "Storefront & UX Conversion",
      items: [
        "Responsive collection filters & quick-view PDPs",
        "Slide-out AJAX cart drawer with free-shipping bar",
        "Guest checkout & express wallet payments",
        "Clean transactional email branding",
      ],
    },
    {
      category: "Catalog, Tax & Operations",
      items: [
        "Clean SKU migration, variants & attribute tags",
        "Real-time shipping rate calculator rules",
        "Automated order webhook & ERP/CRM sync",
        "Abandoned cart recovery & analytics pixels",
      ],
    },
    {
      category: "SEO & Speed Compliance",
      items: [
        "Product JSON-LD markup & clean XML sitemap",
        "Faceted parameter canonicalization rules",
        "Compressed WebP catalog image delivery",
        "301 redirect preservation for migrated stores",
      ],
    },
  ],

  techTitle: "E-Commerce Platforms & Integrations",
  techSubtitle:
    "Proven commerce ecosystems combined with fast modern frontend frameworks and reliable payment rails.",
  techGroups: [
    {
      category: "Commerce Engines",
      tools: ["Shopify / Plus", "Next.js Commerce", "WooCommerce (HPOS)", "MedusaJS"],
    },
    {
      category: "Search & Merchandising",
      tools: ["Algolia Search", "Typesense", "Faceted Filtering", "Sanity CMS"],
    },
    {
      category: "Payments & Global Tax",
      tools: ["Stripe", "Shop Pay & Apple Pay", "PayPal", "Razorpay & Multi-Currency"],
    },
    {
      category: "Growth & Operations",
      tools: ["Klaviyo", "GA4 Enhanced Ecommerce", "HubSpot Sync", "ShipStation / EasyPost"],
    },
  ],

  applicationsTitle: "Commerce Models We Support",
  applicationsSubtitle:
    "From specialist high-SKU catalogs to multi-region brand storefronts.",
  applications: [
    {
      industry: "Automotive & High-SKU Catalogs",
      useCase:
        "Sub-second compatibility search, clean spec tables, and global checkout across tens of thousands of specialty SKUs.",
      outcome:
        "Measurably higher organic product discovery and smoother cart progression across mobile and desktop.",
      image:
        "/images/case-studies/parts-connexion/parts-connexion-ecommerce-responsive-laptop-mobile.jpg",
      imageAlt: "High-SKU parts e-commerce catalog experience across devices",
    },
    {
      industry: "Subscription & Consumer Wellness",
      useCase:
        "Frictionless recurring recharge portals, custom bundle builders, and retention email flows.",
      outcome:
        "Higher repeat purchase velocity and lower subscriber cancellation friction.",
      image: "/images/blog/ecommerce-solutions-business-digital-growth.webp",
      imageAlt: "Modern consumer brand e-commerce analytics and mobile shopping UX",
    },
    {
      industry: "B2B Trade & Wholesale Distribution",
      useCase:
        "Authenticated dealer pricing tiers, bulk order sheets, and automated ERP invoice generation.",
      outcome:
        "Fewer phone/email manual quote delays and faster self-serve bulk restocking.",
      image: "/images/services/data-entry/ecommerce-product-catalog-data-entry.jpg",
      imageAlt: "Catalog operations specialist auditing e-commerce SKU attributes",
    },
  ],

  methodologyTitle: "How We Architect & Launch Online Stores",
  methodologySubtitle:
    "Built to protect active revenue and search rankings throughout platform launches or migrations.",
  methodology: [
    {
      step: "01",
      tag: "Audit",
      title: "Catalog, UX & Funnel Audit",
      description:
        "Inspect existing SKU taxonomy, drop-off points in checkout, URL equity, and payment/shipping matrix requirements.",
      deliverable: "Storefront Blueprint & Redirect Map",
    },
    {
      step: "02",
      tag: "Design",
      title: "Conversion UI & Filtering UX",
      description:
        "Design intuitive collection navigation, sticky mobile buy boxes, trust badges, and friction-free cart drawers.",
      deliverable: "Interactive Figma Store Prototype",
    },
    {
      step: "03",
      tag: "Build",
      title: "Theme/Headless & ERP Sync",
      description:
        "Engineer store templates, migrate products cleanly, configure payment gateways, and test ERP/shipping webhooks.",
      deliverable: "Live Staging Storefront",
    },
    {
      step: "04",
      tag: "Launch",
      title: "Checkout QA & GA4 Verification",
      description:
        "Execute test transactions, verify purchase funnel telemetry, activate 301 redirects, and monitor live orders.",
      deliverable: "Production Store & Ops Guide",
    },
  ],

  caseStudyIntro:
    "Explore how Nexovio engineers faster storefronts and high-converting digital customer journeys:",
  caseStudySlugs: [
    "parts-connexion",
    "b2b-digital-platform",
    "pulse-logistics-organic-growth-engine",
  ],

  whyNexovioTitle: "Why Brands Build Stores With Nexovio",
  whyNexovio: [
    {
      title: "Speed First—Fewer Slow Apps",
      description:
        "Third-party app bloat destroys mobile conversion rates. We code core features like cart drawers, upsells, and mega-menus natively for lean speed.",
    },
    {
      title: "Built-In Catalog & AI Operational Support",
      description:
        "Need 5,000 supplier rows formatted or a RAG shopping assistant trained on fitment guides? Our in-house data & AI teams plug directly into your store launch.",
    },
    {
      title: "Zero-Panic Migrations",
      description:
        "Strict URL preservation, canonical governance, and full checkout regression testing mean your traffic and revenue step up safely at launch.",
    },
  ],

  faqDescription:
    "Common questions around Shopify vs. Next.js headless builds, platform migrations, SKU imports, and timeline.",
  faqs: [
    {
      question: "Should we choose Shopify, WooCommerce, or headless Next.js commerce?",
      answer:
        "Shopify fits most fast-growing D2C brands needing rapid merchandising and reliable hosted checkout. WooCommerce excels for content-heavy WordPress businesses. Headless Next.js shines when large catalogs (10,000+ SKUs), complex compatibility filters, or bespoke B2B workflows demand custom speed.",
    },
    {
      question: "Can you migrate our products, customer accounts, and SEO rankings from an older store?",
      answer:
        "Yes. We script clean migrations for SKUs, variants, customer records, and review history, while mapping every legacy product and category URL via permanent 301/308 redirects so Google visibility transfers intact.",
    },
    {
      question: "Do you help clean up messy supplier spreadsheets before importing SKUs?",
      answer:
        "Yes—unlike pure dev shops, our integrated Data Entry & Catalog Operations team can normalize supplier CSVs, deduplicate attributes, map variants, and verify image URLs before upload.",
    },
    {
      question: "Can you integrate custom B2B pricing tiers or wholesale portals?",
      answer:
        "Yes. We build customer-group price lists, tax-exempt validation flows, net-payment invoicing hooks, and bulk reorder forms tailored to trade buyers.",
    },
    {
      question: "Will GA4 purchase events and ad pixels be configured accurately?",
      answer:
        "Yes. We validate view_item, add_to_cart, begin_checkout, and purchase payloads prior to launch so marketing attribution matches backend order revenue.",
    },
  ],

  relatedServices: [
    {
      name: "Custom Web Development",
      href: "/services/web-development",
      description:
        "Custom SaaS portals, bespoke Next.js architectures, and resilient backend API integrations.",
    },
    {
      name: "Data Entry & Catalog Ops",
      href: "/services/data-entry-services",
      description:
        "Cost-effective SKU formatting, variant uploads, and inventory spreadsheet audits starting at $4/hr USD.",
    },
    {
      name: "SEO & Digital Marketing",
      href: "/services/seo-digital-marketing",
      description:
        "Product schema, category architecture optimization, and high-intent search acquisition.",
    },
  ],

  scopeMatrix: {
    badge: "PLATFORM DECISION TABLE",
    title: "Choose the Right E-Commerce Platform: Shopify vs. WooCommerce vs. Headless",
    subtitle:
      "Compare platform fit objectively across catalog complexity, URL/SEO migration risk, internal team editing workflow, and ongoing operating costs.",
    columns: ["Platform Option", "SKU & Catalog Fit", "Migration Constraints", "Team Workflow", "Operating Cost Profile"],
    rows: [
      {
        label: "Shopify / Shopify Plus",
        cells: [
          "50 – 50,000+ SKUs with fast native checkout and built-in POS/shipping ecosystems",
          "Preserves/maps collection & product URLs via 301 redirect matrix; script migration required",
          "Low developer dependency for daily promotions, bundles, and merchandising",
          "SaaS platform fee + transaction/app stack fees; predictable hosting SLA",
        ],
        proofLabel: "See Store Speed Architecture",
        proofHref: "/case-studies/parts-connexion",
        ctaLabel: "Plan Shopify Build",
        ctaHref: "/contact?service=ecommerce-development&topic=Shopify-Store-Architecture",
      },
      {
        label: "WooCommerce Engineering",
        cells: [
          "Custom B2B wholesale pricing, quote-to-cart rules, and deep WordPress content hubs",
          "Clean database & media optimization needed at >10k SKUs to keep queries sub-second",
          "Familiar WordPress editorial control alongside flexible custom PHP/REST hooks",
          "No SaaS revenue tax; pay managed cloud hosting & scheduled plugin/security upkeep",
        ],
        proofLabel: "Read E-Commerce Solutions Guide",
        proofHref: "/blog/ecommerce-solutions-for-businesses",
        ctaLabel: "Plan WooCommerce Build",
        ctaHref: "/contact?service=ecommerce-development&topic=WooCommerce-Store-Build",
      },
      {
        label: "Headless Next.js Storefront",
        cells: [
          "Multi-region brands or 100k+ technical parts SKUs needing sub-second LCP and complex search",
          "Requires structured PIM/ERP webhook sync plus careful canonical & faceted crawl rules",
          "Content editors use headless CMS while engineering ships ultra-fast React UI",
          "Higher initial build scope; minimal per-transaction app bloat and full IP control",
        ],
        proofLabel: "Parts Connexion (+60% Traffic, 0.9s LCP)",
        proofHref: "/case-studies/parts-connexion",
        ctaLabel: "Plan Headless Store",
        ctaHref: "/contact?service=ecommerce-development&topic=Headless-Ecommerce-Migration",
      },
    ],
    guideNote:
      "Comparing migration risks and catalog speed tradeoffs before replatforming?",
    guideLinkLabel: "Read Ecommerce Solutions & Migration Guide",
    guideLinkHref: "/blog/ecommerce-solutions-for-businesses",
  },

  ctaBadge: "REVENUE-READY COMMERCE",
  ctaTitle: "Ready to Launch or Scale Your Online Store?",
  ctaDescription:
    "Tell us about your SKU count, current platform, and conversion bottlenecks to receive a clear architecture recommendation.",
  ctaPrimaryLabel: "Get E-Commerce Proposal",
  ctaHref: "/contact?service=ecommerce-development&topic=Ecommerce-Platform-Proposal",
};
