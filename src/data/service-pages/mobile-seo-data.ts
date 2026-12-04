import { ServicePageConfig } from "./types";

export const mobileAppDevelopmentConfig: ServicePageConfig = {
  slug: "mobile-app-development",
  url: "/services/mobile-app-development",
  breadcrumbName: "Mobile App Development",
  serviceType: "Mobile App Development Services",
  primaryKeyword: "mobile app development services",

  eyebrow: "IOS, ANDROID & CROSS-PLATFORM ENGINEERING",
  h1Leading: "Custom",
  h1Highlight: "Mobile App Development Services",
  h1Trailing: "for iOS & Android",
  heroSummary:
    "We engineer fast, reliable mobile applications with React Native, TypeScript, offline-first local storage, push notifications, and secure cloud APIs for Apple App Store and Google Play.",
  heroDescription:
    "Users abandon sluggish mobile apps after a single crash or confusing login flow. Nexovio designs and engineers mobile products with smooth 60fps gestures, biometric security, reliable background sync, and unified iOS/Android maintainability.",
  heroBadges: [
    "React Native & Expo",
    "iOS & Android Stores",
    "Offline Sync & Push Notifications",
    "Biometric & OAuth Security",
  ],
  heroImage:
    "/images/services/mobile-app-development/mobile-app-development-hero.webp",
  heroImageAlt:
    "Mobile engineer testing a cross-platform iOS and Android React Native app",
  primaryCtaLabel: "Plan Your Mobile App",
  secondaryCtaLabel: "Book Mobile Architecture Call",

  aeoSummary: {
    whatItIs:
      "End-to-end iOS and Android application design, cross-platform React Native engineering, backend API development, and App Store / Google Play deployment.",
    bestFor:
      "SaaS products extending to mobile, fintech & healthcare patient apps, field-service teams needing offline modes, and D2C membership apps.",
    typicalTimeline:
      "8–12 weeks for a focused iOS & Android MVP; 12–18+ weeks for enterprise workflows and hardware integrations.",
    engagementOptions:
      "Fixed-milestone MVP builds or continuous mobile feature sprint retainers.",
  },

  targetCustomersTitle: "Who Our Mobile App Engineering Serves",
  targetCustomersSubtitle:
    "Built for businesses launching mobile-first products or extending existing web SaaS workspaces into pockets worldwide.",
  targetCustomers: [
    {
      segment: "Funded Startups & MVP Founders",
      need: "Ship to both iOS and Android from one shared codebase without burning double budget on separate native teams.",
    },
    {
      segment: "Existing SaaS & Portal Operators",
      need: "Pair mobile push alerts, quick barcode scans, or approvals with existing PostgreSQL/Node/Next.js web infrastructure.",
    },
    {
      segment: "Field Ops & Logistics Companies",
      need: "Offline-resilient checklists, GPS signature capture, and reliable reconnection syncing inside weak cellular zones.",
    },
    {
      segment: "Fintech & Consumer Brands",
      need: "Biometric FaceID logins, native Apple Pay / Stripe sheets, and polished mobile responsiveness.",
    },
  ],

  problemsTitle: "Mobile Engineering Pitfalls We Prevent",
  problemsSolved: [
    {
      problem: "Maintaining Separate Siloed iOS & Android Codebases",
      solution:
        "Shared TypeScript business logic and React Native native-bridge modules keep feature parity tight across stores.",
    },
    {
      problem: "Data Loss When Field Users Drop Offline",
      solution:
        "Local SQLite/MMKV persistence queues mutations seamlessly until LTE or Wi-Fi returns.",
    },
    {
      problem: "Surprise App Store & Google Play Rejections",
      solution:
        "Early compliance reviews covering privacy nutrition labels, IAP rules, account deletion flows, and permissions prevent launch delays.",
    },
    {
      problem: "Janky Scrolling & Slow Cold Starts",
      solution:
        "FlashList virtualization, Hermes bytecode compilation, and lean native animations maintain smooth interaction frame rates.",
    },
  ],

  capabilitiesEyebrow: "MOBILE CAPABILITIES",
  capabilitiesTitle: "Cross-Platform & Native Mobile Engineering",
  capabilitiesSubtitle:
    "Structured mobile engineering pairing responsive UX with hardened backend sync.",
  capabilities: [
    {
      id: "react-native-apps",
      title: "Cross-Platform React Native Apps",
      badge: "iOS + Android",
      iconName: "Smartphone",
      image:
        "/images/services/mobile-app-development/portfolio-fintech-banking-mobile-app.jpg",
      imageAlt: "Fintech mobile banking iOS and Android screens displaying clean UI",
      description:
        "Production React Native TypeScript apps sharing 85%+ business logic while tapping true native navigation and platform conventions.",
      deliverables: [
        "Unified iOS & Android release pipeline",
        "Native FaceID / TouchID authentication",
        "OTA JavaScript hotfix support via EAS",
      ],
    },
    {
      id: "offline-realtime-sync",
      title: "Offline Storage & Real-Time Sync",
      badge: "Field Reliable",
      iconName: "Database",
      image:
        "/images/services/mobile-app-development/mobile-app-process-wireframes.jpg",
      imageAlt: "Mobile wireframes and data state synchronization map on desk",
      description:
        "Local device persistence paired with optimistic UI updates, background queue retries, and WebSocket live notifications.",
      deliverables: [
        "Local encrypted cache & retry queues",
        "Deep linking & push notification routing",
        "Real-time WebSocket status updates",
      ],
    },
    {
      id: "commerce-wellness-apps",
      title: "Consumer, Wellness & Booking Apps",
      badge: "High Engagement",
      iconName: "Users",
      image:
        "/images/services/mobile-app-development/portfolio-fitness-wellness-mobile-app.jpg",
      imageAlt: "Mobile fitness and habit tracking interface designed by Nexovio",
      description:
        "Personalized goal tracking, booking calendars, in-app messaging, and native payment wallets built to elevate retention.",
      deliverables: [
        "Apple Pay, Google Pay & Stripe sheets",
        "Push re-engagement & reminder schedules",
        "In-app analytics & funnel telemetry",
      ],
    },
  ],

  deliverablesTitle: "Complete Mobile App Deliverables",
  deliverablesSubtitle:
    "Every milestone includes testable TestFlight and Android APK/AAB previews so stakeholders test on real hardware continuously.",
  deliverables: [
    {
      category: "Mobile UX & App Codebase",
      items: [
        "Complete Figma iOS & Android screen flows",
        "Clean React Native / TypeScript repository",
        "Push notifications, deep links & biometrics",
        "App icons, splash screens & adaptive branding",
      ],
    },
    {
      category: "Backend APIs & Cloud Sync",
      items: [
        "REST/GraphQL backend endpoints & auth tokens",
        "Encrypted S3/cloud media upload flows",
        "Admin web console to manage users & pushes",
        "Webhook triggers for payments & notifications",
      ],
    },
    {
      category: "Store Submission & Telemetry",
      items: [
        "Apple App Store & Google Play release assistance",
        "Store screenshots, privacy manifest & account deletion compliance",
        "Sentry crash tracking & performance logging",
        "CI/CD build scripts & developer documentation",
      ],
    },
  ],

  techTitle: "Mobile Frameworks & Cloud Ecosystem",
  techSubtitle:
    "Reliable cross-platform mobile stacks built around TypeScript maintainability.",
  techGroups: [
    {
      category: "Mobile Core",
      tools: ["React Native", "Expo / EAS", "TypeScript", "Reanimated & FlashList"],
    },
    {
      category: "Native Bridges",
      tools: ["FaceID / Biometrics", "Camera & QR", "GPS / Background Tasks", "SQLite Storage"],
    },
    {
      category: "APIs & Realtime",
      tools: ["Node.js / FastAPI", "PostgreSQL", "Firebase Cloud Messaging", "WebSockets"],
    },
    {
      category: "Payments & Ops",
      tools: ["Stripe SDK", "RevenueCat (IAP)", "Sentry Crashlytics", "TestFlight & Play Console"],
    },
  ],

  applicationsTitle: "Mobile Use Cases We Deliver",
  applicationsSubtitle:
    "Focused on everyday utility, low failure rates, and smooth battery/data consumption.",
  applications: [
    {
      industry: "Fintech & Consumer Wallets",
      useCase:
        "Fast biometric account switching, clear balance history, scheduled transfers, and instant security alerts.",
      outcome: "Consistent App Store usability with hardened mobile token storage.",
      image:
        "/images/services/mobile-app-development/portfolio-fintech-banking-mobile-app.jpg",
      imageAlt: "Strata Financial mobile wallet balances and transfer UI screens",
    },
    {
      industry: "Lifestyle & Brand Storefronts",
      useCase:
        "VIP mobile drops, express wallet checkout, wishlist sync, and real-time parcel push updates.",
      outcome: "Stronger repeat purchase frequency from loyal buyers.",
      image:
        "/images/services/mobile-app-development/portfolio-ecommerce-lifestyle-mobile-app.jpg",
      imageAlt: "Custom mobile e-commerce lifestyle storefront and checkout view",
    },
    {
      industry: "Health, Wellness & Booking",
      useCase:
        "Calendar scheduling, intake forms, practitioner chat, and personalized habit reminders.",
      outcome: "Fewer missed appointments and seamless pre-visit patient prep.",
      image: "/images/services/mobile-app-engineering-team.jpg",
      imageAlt: "Mobile app developers reviewing iOS and Android hardware builds",
    },
  ],

  methodologyTitle: "Our Mobile App Engineering Roadmap",
  methodologySubtitle:
    "Early TestFlight builds keep real devices in your hands throughout every sprint.",
  methodology: [
    {
      step: "01",
      tag: "Scope",
      title: "Architecture & Prototype Spec",
      description:
        "Lock core MVP screen flows, offline sync behavior, API contracts, and App Store review requirements.",
      deliverable: "Clickable App Prototype + API Spec",
    },
    {
      step: "02",
      tag: "Build",
      title: "Core UI, Nav & Auth Modules",
      description:
        "Implement responsive screens, biometric authentication, state management, and push foundations.",
      deliverable: "First TestFlight & Android Alpha",
    },
    {
      step: "03",
      tag: "Connect",
      title: "Backend APIs, Payments & Offline Sync",
      description:
        "Connect live backend endpoints, payment sheets, error boundaries, and background sync testing.",
      deliverable: "Full Feature Beta Release",
    },
    {
      step: "04",
      tag: "Publish",
      title: "QA Hardening & Store Approval",
      description:
        "Verify multiple OS screen sizes, wire Sentry telemetry, and manage Apple & Google store submission.",
      deliverable: "Live App Store & Play Listings",
    },
  ],

  caseStudyIntro:
    "Explore mobile and multi-device platforms delivered by Nexovio:",
  caseStudySlugs: [
    "fintech-mobile-app",
    "lumina-health-patient-experience",
    "parts-connexion",
  ],

  whyNexovioTitle: "Why Teams Ship Mobile Apps With Nexovio",
  whyNexovio: [
    {
      title: "Web + Mobile Engineered Together",
      description:
        "Because our team builds both the web admin portal, backend database, and mobile frontend, API changes ship smoothly without cross-vendor finger-pointing.",
    },
    {
      title: "App Store & Play Policy Readiness",
      description:
        "Account deletion endpoints, privacy manifests, and test-reviewer credentials are prepared early so launch dates hold firm.",
    },
    {
      title: "Maintainable TypeScript & Over-the-Air Updates",
      description:
        "Clean React Native conventions paired with EAS updates allow minor bug fixes to reach devices cleanly without waiting on long review cycles.",
    },
  ],

  faqDescription:
    "Answers regarding React Native performance, Apple/Google store approvals, offline capability, and timelines.",
  faqs: [
    {
      question: "Why does Nexovio specialize in React Native for most iOS & Android apps?",
      answer:
        "React Native renders real native UI primitives using shared TypeScript architecture—allowing our engineers to ship consistent iOS and Android experiences roughly 35–40% faster than maintaining two separate Swift and Kotlin codebases.",
    },
    {
      question: "Do you handle publishing to our Apple Developer and Google Play Console accounts?",
      answer:
        "Yes. We help set up store developer accounts under your legal organization, prepare screenshot metadata, configure signing keys, and guide the build through App Review cleanly.",
    },
    {
      question: "Can our mobile app work reliably without internet connectivity?",
      answer:
        "Yes. Using encrypted on-device storage paired with background queue reconciliation, field workers or travelers can view schedules and submit updates offline until connection resumes.",
    },
    {
      question: "Can you build a companion web admin dashboard alongside the mobile app?",
      answer:
        "Yes—nearly every mobile build includes a shared Next.js/PostgreSQL web admin dashboard to manage users, send push alerts, and audit app activity.",
    },
  ],

  relatedServices: [
    {
      name: "UI/UX Design Services",
      href: "/services/ui-ux-design",
      description:
        "Clickable mobile app prototypes, ergonomic tap zones, and iOS/Android component kits.",
    },
    {
      name: "Custom Web Development",
      href: "/services/web-development",
      description:
        "Companion admin consoles, API microservices, and web SaaS experiences synced to mobile.",
    },
    {
      name: "AI Chatbot Development",
      href: "/services/ai-chatbot-development",
      description:
        "Embed helpful in-app RAG conversational assistants inside mobile support tabs.",
    },
  ],

  buyerProofModule: {
    badge: "MOBILE RELEASE READINESS",
    title: "Buyer Launch-Readiness Checklist & Proven FinTech Onboarding Proof",
    subtitle:
      "Prepare these 4 operational areas early so your iOS App Store and Google Play launch ships cleanly without approval delays or blind telemetry.",
    blocks: [
      {
        label: "App Store & Play Console Compliance",
        badge: "STORE SUBMISSION",
        tone: "info",
        summary: "Prevent week-long review rejections by preparing store assets and legal disclosures upfront.",
        details: [
          "Active Apple Developer & Google Play Console organization accounts + D-U-N-S verification",
          "In-app account deletion workflow, privacy manifest & data-safety nutrition labels",
          "Demo credentials for Apple/Google reviewers covering authenticated KYC or paid screens",
        ],
      },
      {
        label: "Analytics, Crash Reporting & Physical QA",
        badge: "QUALITY & TELEMETRY",
        tone: "default",
        summary: "Validate stability and conversion drop-off before scaling user acquisition.",
        details: [
          "Sentry/Crashlytics real-time stack traces + non-PII Firebase/GA4 funnel event triggers",
          "Physical iOS & Android test matrix (notch sizes, slow 3G/offline cache recovery, biometric prompts)",
          "OTA hotfix pipeline (EAS/CodePush) + monthly OS compatibility maintenance cadence",
        ],
      },
      {
        label: "Strata Financial Biometric KYC Case",
        badge: "ONBOARDING PROOF",
        tone: "success",
        summary: "Cross-platform mobile banking app streamlining encrypted biometric onboarding and verification.",
        details: [
          "+42% KYC onboarding completion lift after mobile UX & offline step-save redesign",
          "99.98% crash-free session rate across real-world iOS & Android devices",
          "Sub-90s biometric identity flow & 4.8★ user rating",
        ],
      },
    ],
    checklistTitle: "Information to Include in Your Mobile App Inquiry",
    checklistItems: [
      "Target platforms (iOS, Android or both via React Native)",
      "User login, KYC, payments or hardware/camera requirements",
      "Existing web APIs / backend readiness or greenfield scope",
      "Target launch window & ongoing App Store maintenance needs",
    ],
    ctaLabel: "Discuss Mobile App & Release Roadmap",
    ctaHref: "/contact?service=mobile-app-development&topic=Mobile-App-Launch-Scope",
    proofCaseLabel: "Read Strata Financial Mobile Onboarding Case Study →",
    proofCaseHref: "/case-studies/fintech-mobile-app",
  },

  ctaBadge: "IOS & ANDROID APP LAUNCH",
  ctaTitle: "Ready to Launch a Reliable Mobile App?",
  ctaDescription:
    "Share your app idea, target platform goals, or existing web product link for an engineering scope and milestone estimate.",
  ctaPrimaryLabel: "Discuss Mobile App Project",
  ctaHref: "/contact?service=mobile-app-development&topic=Mobile-App-Project-Scope",
};

export const seoDigitalMarketingConfig: ServicePageConfig = {
  slug: "seo-digital-marketing",
  url: "/services/seo-digital-marketing",
  breadcrumbName: "SEO & Digital Marketing",
  serviceType: "SEO & Digital Marketing Services",
  primaryKeyword: "SEO & digital marketing services",

  eyebrow: "TECHNICAL SEO & ORGANIC PIPELINE GROWTH",
  h1Leading: "Data-Backed",
  h1Highlight: "SEO & Digital Marketing Services",
  h1Trailing: "for Qualified Leads",
  heroSummary:
    "We unite deep technical SEO remediation, schema markup, commercial keyword mapping, Core Web Vitals engineering, and conversion-focused content campaigns to generate durable organic search pipeline.",
  heroDescription:
    "Publishing blog posts onto a slow site with duplicate titles, orphaned URLs, and missing structured data wastes budget. Nexovio starts with technical site architecture—fixing crawlability, speed, search intent alignment, and internal linking before scaling demand.",
  heroBadges: [
    "Technical SEO & Code Fixes",
    "JSON-LD & AEO/GEO Structure",
    "Commercial Keyword Architecture",
    "Conversion & Analytics Clarity",
  ],
  heroImage: "/images/services/seo/seo-digital-marketing-specialist-laptop.jpg",
  heroImageAlt:
    "SEO and digital growth strategist auditing search rankings and technical crawl telemetry",
  primaryCtaLabel: "Request Free SEO & Growth Plan",
  secondaryCtaLabel: "Schedule Growth Consultation",

  aeoSummary: {
    whatItIs:
      "Combined engineering-level technical SEO, on-page search-intent optimization, JSON-LD structured data, authority content strategy, and targeted PPC/conversion growth.",
    bestFor:
      "B2B firms, e-commerce catalogs, SaaS teams, and multi-location service brands seeking compounding inbound leads instead of pure ad dependency.",
    typicalTimeline:
      "Technical cleanup ships within 2–4 weeks; measurable organic ranking & inquiry acceleration builds over 3–6 months.",
    engagementOptions:
      "Comprehensive one-time Technical SEO Overhauls or ongoing Monthly Organic Growth Retainers.",
  },

  targetCustomersTitle: "Who Our SEO & Growth Program Serves",
  targetCustomersSubtitle:
    "Built for businesses tired of vague vanity traffic reports and broken technical handoffs between agencies and developers.",
  targetCustomers: [
    {
      segment: "B2B Service & SaaS Companies",
      need: "Capture high-intent bottom-of-funnel buyer searches with clear service landing pages and proof assets.",
    },
    {
      segment: "Redesigning or Migrating Websites",
      need: "Protect and expand rankings through strict canonicals, 301 redirect maps, and clean semantic HTML.",
    },
    {
      segment: "High-SKU E-Commerce Brands",
      need: "Indexable category architecture, Product/Offer schema markup, and clean canonical governance.",
    },
    {
      segment: "Multi-Region Trades & Healthcare",
      need: "Structured regional service pages and high-converting local intake flows without thin duplicate doorway pages.",
    },
  ],

  problemsTitle: "Organic Growth Blockers We Fix",
  problemsSolved: [
    {
      problem: "Keyword Cannibalization & Unclear Search Intent",
      solution:
        "Strict one-primary-keyword-per-URL mapping eliminates overlapping pages competing against themselves.",
    },
    {
      problem: "Missing or Invalid JSON-LD Structured Data",
      solution:
        "We deploy valid Organization, Service, BreadcrumbList, Article, and FAQPage schemas directly in server HTML.",
    },
    {
      problem: "Slow Core Web Vitals Hurting Rankings & Quality Score",
      solution:
        "Because our SEO team sits beside Next.js developers, we fix LCP, INP, and layout shifts straight in the codebase.",
    },
    {
      problem: "Traffic Arriving Without Submitting Lead Inquiries",
      solution:
        "Clear GA4 conversion tracking, above-fold trust alignment, and persuasive CTA pathways lift booked-call rates.",
    },
  ],

  capabilitiesEyebrow: "SEARCH & GROWTH SCOPE",
  capabilitiesTitle: "Integrated Technical SEO & Demand Capabilities",
  capabilitiesSubtitle:
    "Engineering rigor paired with clear editorial and paid acquisition alignment.",
  capabilities: [
    {
      id: "technical-seo-remediation",
      title: "Technical SEO & Code-Level Fixes",
      badge: "Core Foundation",
      iconName: "Gauge",
      image: "/images/services/seo/google-search-seo-rankings-laptop.jpg",
      imageAlt:
        "Technical SEO crawler dashboard showing indexed pages and Core Web Vitals",
      description:
        "Comprehensive crawl diagnostics covering robots.txt, XML sitemaps, canonicals, redirect chains, semantic headings, and Web Vitals speed.",
      deliverables: [
        "Redirect chain cleanup & canonical hygiene",
        "H1–H3 & semantic landmark enforcement",
        "Next.js / WordPress asset & bundle tuning",
      ],
    },
    {
      id: "aeo-geo-schema",
      title: "On-Page SEO, Schema & AEO/GEO Optimization",
      badge: "Search + AI Answers",
      iconName: "Sparkles",
      image: "/images/home/workflow-cards/seo-organic-growth.jpg",
      imageAlt:
        "Organic search keyword strategy and structured data performance charts",
      description:
        "Search-intent page restructuring paired with Service, FAQPage, Article, and Speakable JSON-LD structured for Google and AI search citations.",
      deliverables: [
        "Commercial service-page copy & metadata maps",
        "Non-duplicated JSON-LD graph linking",
        "Direct-answer summary blocks & FAQs",
      ],
    },
    {
      id: "demand-ppc-cro",
      title: "Content Hubs, Paid Search & CRO",
      badge: "Pipeline Capture",
      iconName: "TrendingUp",
      image: "/images/services/seo/pay-per-click-ad-campaign-dashboard.jpg",
      imageAlt: "B2B paid acquisition and organic conversion tracking analytics",
      description:
        "Authoritative industry guides, comparison articles, and focused landing pages paired with clean GA4 form and booking attribution.",
      deliverables: [
        "Bottom-funnel editorial & topic clusters",
        "High-intent Google Ads & landing alignment",
        "GA4 event & Calendly lead tracking",
      ],
    },
  ],

  deliverablesTitle: "What Monthly & Project SEO Includes",
  deliverablesSubtitle:
    "Transparent deliverables tied directly to rankings, crawl health, and sales-qualified leads.",
  deliverables: [
    {
      category: "Technical & Architectural Audits",
      items: [
        "Full URL inventory & indexability scorecard",
        "Canonical, 301/308 & sitemap parity cleanup",
        "Core Web Vitals (LCP/INP/CLS) code fixes",
        "Image ALT & responsive accessibility cleanup",
      ],
    },
    {
      category: "On-Page & Schema Execution",
      items: [
        "Keyword-to-URL intent mapping spreadsheet",
        "Rewritten SERP titles, meta descriptions & H1s",
        "Service, FAQ, Article & Breadcrumb JSON-LD",
        "Contextual internal hub-and-spoke linking",
      ],
    },
    {
      category: "Content, Attribution & Reporting",
      items: [
        "Authoritative B2B guides & conversion CTAs",
        "GA4 & Search Console milestone telemetry",
        "Form submission & booking funnel validation",
        "Clear monthly action & prioritization reviews",
      ],
    },
  ],

  techTitle: "SEO Diagnostics & Analytics Stack",
  techSubtitle:
    "Real telemetry platforms combined with automated pre-deploy SEO verification.",
  techGroups: [
    {
      category: "Search Telemetry",
      tools: ["Google Search Console", "Google Analytics 4", "CrUX Telemetry", "Bing Webmaster"],
    },
    {
      category: "Crawl & Validation",
      tools: ["Screaming Frog", "Rich Results Test", "Lighthouse CI", "Custom DOM Audits"],
    },
    {
      category: "Schema & Speed",
      tools: ["JSON-LD Graphs", "Speakable AEO", "IndexNow Pings", "Edge Caching"],
    },
    {
      category: "Campaigns & CRO",
      tools: ["Google Ads Alignment", "LinkedIn Campaign Sync", "A/B Headline Tests", "CRM Lead Sync"],
    },
  ],

  applicationsTitle: "Proven Growth Models Across Verticals",
  applicationsSubtitle:
    "How structured search architecture translates into inbound pipeline without gimmicks.",
  applications: [
    {
      industry: "Freight & National Logistics",
      useCase:
        "Programmatic regional lane architecture paired with instant quote estimators targeting commercial shippers.",
      outcome:
        "210% increase in commercial shipping quotes and 100/100 Lighthouse SEO health.",
      image:
        "/images/case-studies/pulse-logistics-organic-growth-engine/pulse-logistics-freight-platform-laptop-desk.jpg",
      imageAlt:
        "Pulse Logistics organic SEO corridor pages generating commercial quote leads",
    },
    {
      industry: "Specialty Automotive E-Commerce",
      useCase:
        "Clean SKU canonical structure, sub-second category rendering, and structured Product/Offer markup.",
      outcome:
        "Stronger non-branded product visibility and healthier organic checkout conversions.",
      image:
        "/images/case-studies/parts-connexion/parts-connexion-homepage-design-laptop-mockup.jpg",
      imageAlt: "Parts Connexion e-commerce SEO catalog taxonomy and product pages",
    },
    {
      industry: "Regional Trades & Home Services",
      useCase:
        "Service-area page hierarchy paired with fast booking widgets and technical schema.",
      outcome: "Sustained local search rankings across target municipal corridors.",
      image: "/images/services/seo/digital-marketing-growth-workspace.jpg",
      imageAlt: "Growth strategist analyzing local organic keyword share metrics",
    },
  ],

  methodologyTitle: "How We Drive Sustainable Organic Growth",
  methodologySubtitle:
    "Fix structural brakes first, align every page's search intent second, then compound authority steadily.",
  methodology: [
    {
      step: "01",
      tag: "Crawl",
      title: "Full Technical & Intent Audit",
      description:
        "Audit every public URL, redirect chain, title cannibalization, Core Web Vitals bottleneck, and GA4 goal setup.",
      deliverable: "Prioritized Technical & Keyword Roadmap",
    },
    {
      step: "02",
      tag: "Fix",
      title: "Code, Schema & Architecture Cleanup",
      description:
        "Deploy canonical parity, clean H1/H2 hierarchy, internal hub linking, and verified JSON-LD straight into code.",
      deliverable: "Clean, Fast, Schema-Verified Site",
    },
    {
      step: "03",
      tag: "Expand",
      title: "Service Hubs & Authoritative Guides",
      description:
        "Build out high-intent commercial pages and deep technical guides targeting real buyer questions and AI citations.",
      deliverable: "Published Search-Intent Clusters",
    },
    {
      step: "04",
      tag: "Convert",
      title: "Lead Funnel CRO & Reporting",
      description:
        "Refine hero proof, CTA clarity, and attribution dashboards so traffic translates cleanly into qualified inquiries.",
      deliverable: "Monthly Search & Lead Scorecards",
    },
  ],

  caseStudyIntro:
    "Review documented technical SEO architecture and organic pipeline transformations led by Nexovio:",
  caseStudySlugs: [
    "pulse-logistics-organic-growth-engine",
    "parts-connexion",
    "infiniti-home-comfort",
  ],

  whyNexovioTitle: "Why Brands Trust Nexovio for Technical SEO",
  whyNexovio: [
    {
      title: "We Ship the Code Fixes Ourselves",
      description:
        "Unlike traditional marketing agencies that email static 60-page PDFs your developers ignore, our in-house engineers implement clean Next.js, WordPress, and schema fixes directly.",
    },
    {
      title: "Honest Diagnostics—Zero Inflated Vanity Metrics",
      description:
        "We separate clean organic demand and qualified inquiry conversions from meaningless automated traffic.",
    },
    {
      title: "Built for Both Classic Google SERPs & AI Answers",
      description:
        "Structured `.aeo-summary` direct-answer blocks, validated FAQs, and authoritative entity schema maximize visibility across traditional search and LLM citations.",
    },
  ],

  faqDescription:
    "Questions on technical SEO vs. content marketing, implementation ownership, timelines, and analytics.",
  faqs: [
    {
      question: "How does Nexovio's SEO differ from standard marketing agencies?",
      answer:
        "Many agencies hand you spreadsheets requesting canonical tags, speed optimizations, or JSON-LD changes your dev team lacks time to code. Because Nexovio unites technical SEOs and full-stack Next.js/WordPress engineers, we execute structural code fixes directly.",
    },
    {
      question: "Can we buy a one-time Technical SEO & Website Architecture Overhaul without a long contract?",
      answer:
        "Yes. Many businesses engage us for a focused 3–6 week Technical SEO, Schema & On-Page Architecture Overhaul first, then choose optionally whether to continue with monthly content and growth retainers.",
    },
    {
      question: "How do you measure SEO success honestly?",
      answer:
        "We align tracking around verified non-branded keyword visibility, organic landing page engagement, Core Web Vitals pass rates, and real qualified inquiry/booking submissions inside GA4 and Search Console.",
    },
    {
      question: "Do you rewrite service pages during optimization?",
      answer:
        "Yes. Thin or repetitive copy gets upgraded into sharp, human-written, search-intent-aligned service sections covering buyer objections, technical capabilities, and credible FAQs.",
    },
  ],

  relatedServices: [
    {
      name: "Custom Web Development",
      href: "/services/web-development",
      description:
        "Rebuild sluggish legacy websites onto edge-fast Next.js architectures built for organic speed.",
    },
    {
      name: "Website Design Services",
      href: "/services/web-design",
      description:
        "Improve conversion rates on incoming organic and paid traffic with clear trust visual hierarchy.",
    },
    {
      name: "E-Commerce Website Development",
      href: "/services/ecommerce-development",
      description:
        "Clean SKU canonical structures, Product schema, and fast mobile shopping pages.",
    },
  ],

  buyerProofModule: {
    badge: "REDACTED SEO AUDIT SPECIMEN",
    title: "See What a First Technical SEO & Organic Lead Audit Delivers",
    subtitle:
      "No vague automated PDF scores. Here is an anonymized sample finding format plus how we tie organic visibility work directly to qualified business inquiries.",
    blocks: [
      {
        label: "Audit Finding: Redirect Chains & Canonical Split",
        badge: "CRAWL & INDEXING",
        tone: "warning",
        summary: "Sample Domain: Legacy service URLs 302-redirected twice and pointed canonicals back to the homepage.",
        details: [
          "Root Cause: Missing direct 301 map in config + shared fallback canonical string",
          "Actionable Fix: Direct 1-hop 301 rules + unique self-canonical per landing page",
          "Verification: Search Console URL Inspection shows exact user-selected & Google-selected match",
        ],
      },
      {
        label: "Audit Finding: Overlay Contrast & High Mobile LCP",
        badge: "CORE WEB VITALS",
        tone: "info",
        summary: "Sample Domain: Hero banner image unoptimized (2.4MB PNG) and render-blocking scripts delayed INP > 320ms.",
        details: [
          "Lab vs Field Split: Checked 28-day CrUX field metrics alongside throttled mobile Lighthouse trace",
          "Actionable Fix: Priority AVIF/WebP hero preload, deferred third-party tags & zero CLS layout reserves",
          "Verification: Post-deploy LCP <= 1.8s lab & green field tracking across top entry templates",
        ],
      },
      {
        label: "How Qualified Organic Inquiries Are Measured",
        badge: "CONVERSION ATTRIBUTION",
        tone: "success",
        summary: "Traffic alone is vanity. Every SEO sprint wires organic landing-page attribution to real lead actions.",
        details: [
          "Separate accepted inquiry submissions (generate_lead) & booked calls from raw button clicks",
          "Preserves landing URL, organic/UTM attribution & selected service tag without leaking PII",
          "Monthly review maps non-brand query impressions directly to qualified pipeline leads",
        ],
      },
    ],
    ctaLabel: "Request Your Technical SEO Audit",
    ctaHref: "/contact?service=seo-digital-marketing&topic=Technical-SEO-Growth-Audit",
    secondaryLinkLabel: "Read Our Full Technical SEO Checklist →",
    secondaryLinkHref: "/blog/technical-seo-checklist-for-modern-websites",
  },

  ctaBadge: "ORGANIC VISIBILITY & LEADS",
  ctaTitle: "Turn Organic Search Into a Predictable Lead Channel",
  ctaDescription:
    "Share your domain URL and primary commercial goals for a practical technical audit, prioritized finding sample, and inquiry-attribution setup.",
  ctaPrimaryLabel: "Request SEO Strategy Call",
  ctaHref: "/contact?service=seo-digital-marketing&topic=Technical-SEO-Growth-Audit",
};

export const dataEntryServicesConfig: ServicePageConfig = {
  slug: "data-entry-services",
  url: "/services/data-entry-services",
  breadcrumbName: "Data Entry Services",
  serviceType: "Data Entry Services",
  primaryKeyword: "data entry services",

  eyebrow: "DEDICATED DATA OPERATIONS • STARTS AT $4/HR USD",
  h1Leading: "Accurate",
  h1Highlight: "Data Entry Services",
  h1Trailing: "for Excel & Client Records",
  heroSummary:
    "Delegate Excel spreadsheet formatting, CRM client database cleanup, PDF/invoice digitization, and e-commerce product uploads to NDA-protected virtual specialists starting at $4/hr USD.",
  heroDescription:
    "Messy spreadsheets, duplicate CRM contacts, and unformatted supplier catalogs quietly drain expensive core staff hours every week. Nexovio provides trained, dual-QA-verified human data specialists priced simply in US Dollars ($4, $6, and $8/hr)—with flexible hourly packs and zero long-term lock-in.",
  heroBadges: [
    "Transparent $4 / $6 / $8 USD Rates",
    "Dual-Pass 99.8%+ Accuracy Check",
    "Mutual NDA & Scoped Access",
    "Excel, Google Sheets, HubSpot & Shopify",
  ],
  heroImage:
    "/images/services/data-entry/data-entry-operations-specialist-hero.jpg",
  heroImageAlt:
    "Dedicated data entry specialist managing Excel spreadsheets and client database records",
  primaryCtaLabel: "Hire Data Entry Team ($4/hr+)",
  secondaryCtaLabel: "Discuss Your Sheet or CRM Scope",

  aeoSummary: {
    whatItIs:
      "Human-verified remote data entry services covering Excel spreadsheet cleanup, CRM contact deduplication, PDF/invoice digitization, B2B web research, and e-commerce catalog entry.",
    bestFor:
      "Accounting practices, e-commerce brands, B2B sales teams, real estate agencies, and busy founders offloading repetitive tabular work.",
    typicalTimeline:
      "Onboarding within 24–48 hours; flexible ad-hoc batches (5+ hrs) or recurring daily/weekly allocations.",
    engagementOptions:
      "Simple USD hourly plans starting at $4/hr ($4 standard, $6 Excel/CRM, $8 catalog & research) with 10–20% pack discounts.",
  },

  targetCustomersTitle: "Who Uses Our Data Entry Operations",
  targetCustomersSubtitle:
    "Practical back-office support tailored for fast-moving teams that refuse to sacrifice accuracy.",
  targetCustomers: [
    {
      segment: "E-Commerce & Wholesale Merchants",
      need: "Clean supplier CSV conversions, multi-variant SKU tagging, pricing updates, and spec sheet normalization.",
    },
    {
      segment: "B2B Sales & Marketing Teams",
      need: "Verified HubSpot/Salesforce CRM deduplication, lead list research, bounce cleanup, and custom tag enrichment.",
    },
    {
      segment: "Accounting, Real Estate & Legal",
      need: "Accurate extraction of multi-page PDF invoices, property listings, vendor bills, and financial schedules into Excel.",
    },
    {
      segment: "Founders & Ops Managers",
      need: "Reliable daily data hygiene and reporting sheets prepared cleanly without full-time local payroll overhead.",
    },
  ],

  problemsTitle: "Data Backlogs We Clear Quickly",
  problemsSolved: [
    {
      problem: "Duplicate Client Contacts & Messy CRM Fields",
      solution:
        "Rule-based standardization merges duplicate organizations, normalizes phone/country codes, and maps clean tags.",
    },
    {
      problem: "Broken VLOOKUPs & Unformatted Vendor Spreadsheets",
      solution:
        "Clean multi-tab Excel workbooks, consistent date/currency formats, data validation dropdowns, and pivot summaries.",
    },
    {
      problem: "Hours Lost Copying From Scanned PDFs & Receipts",
      solution:
        "Fast, human-verified tabular capture turns scanned invoices and forms into audit-ready XLSX/CSV files.",
    },
    {
      problem: "Slow Product Catalog Launches on Shopify or WooCommerce",
      solution:
        "Batch preparation of titles, SKUs, barcodes, weight classes, and variant attributes accelerates store merchandising.",
    },
  ],

  capabilitiesEyebrow: "SPECIALIZED DATA CAPABILITIES",
  capabilitiesTitle: "Core Data Entry & Back-Office Support",
  capabilitiesSubtitle:
    "Every batch follows documented field schemas and secondary QA spot validation.",
  capabilities: [
    {
      id: "excel-spreadsheet-management",
      title: "Excel & Google Sheets Management",
      badge: "From $4–$6/hr",
      iconName: "FileSpreadsheet",
      image:
        "/images/services/data-entry/excel-spreadsheet-management-workspace.jpg",
      imageAlt:
        "Specialist formatting multi-tab Excel financial formulas and data tables",
      description:
        "Tab consolidation, duplicate removal, XLOOKUP/VLOOKUP repair, pivot summary preparation, and clean schema standardization.",
      deliverables: [
        "Normalized column types & validation rules",
        "Merged multi-vendor CSV/XLSX master files",
        "Pivot dashboards & conditional audit flags",
      ],
    },
    {
      id: "client-crm-data-management",
      title: "Client Database & CRM Hygiene",
      badge: "$6/hr Tier",
      iconName: "Database",
      image:
        "/images/services/data-entry/client-crm-database-management-team.jpg",
      imageAlt: "Data team updating and deduplicating B2B CRM client contact lists",
      description:
        "Ongoing cleanup, enrichment, and structured tagging inside HubSpot, Salesforce, Zoho CRM, Pipedrive, or Airtable.",
      deliverables: [
        "Duplicate account & contact merge audits",
        "Deal stage & lead source normalization",
        "Company domain & role metadata cleanup",
      ],
    },
    {
      id: "pdf-document-digitization",
      title: "PDF, Receipt & Invoice Digitization",
      badge: "Starts at $4/hr",
      iconName: "FileCheck2",
      image: "/images/services/data-entry/pdf-invoice-document-data-entry.jpg",
      imageAlt: "Data specialist digitizing scanned vendor PDF invoices into spreadsheets",
      description:
        "Accurate manual + OCR-verified transcription from scanned PDFs, shipping manifests, forms, and images into searchable Excel workbooks.",
      deliverables: [
        "Line-item totals cross-checked with sums",
        "Consistent invoice date, tax & vendor columns",
        "Ready-to-import QuickBooks/Xero CSV batches",
      ],
    },
    {
      id: "ecommerce-product-data-entry",
      title: "E-Commerce SKU & Catalog Entry",
      badge: "Shop & Woo Ready",
      iconName: "ShoppingBag",
      image:
        "/images/services/data-entry/ecommerce-product-catalog-data-entry.jpg",
      imageAlt: "Catalog team entering e-commerce SKUs, variants, and supplier prices",
      description:
        "Accurate preparation and backend upload of product descriptions, variant grids, GTIN/UPCs, stock quantities, and supplier image filenames.",
      deliverables: [
        "Shopify Matrixify / WooCommerce CSV templates",
        "Variant matrix (size, color, part number)",
        "Quarterly supplier price & stock updates",
      ],
    },
    {
      id: "web-research-enrichment",
      title: "B2B Web Research & List Verification",
      badge: "$8/hr Specialist",
      iconName: "Search",
      image: "/images/services/data-entry/b2b-web-research-list-enrichment.jpg",
      imageAlt: "Analyst compiling and verifying B2B company contact spreadsheets",
      description:
        "Targeted human research sourcing publicly verified company websites, decision-maker titles, geographic territories, and competitor pricing.",
      deliverables: [
        "Human-checked LinkedIn & company URL lists",
        "Custom segmentation columns for outreach",
        "Verified active domain status before import",
      ],
    },
    {
      id: "data-verification-reconciliation",
      title: "Double-Pass Data Verification & QA",
      badge: "99.8%+ Quality",
      iconName: "ShieldCheck",
      image: "/images/services/data-entry/data-quality-assurance-audit-team.jpg",
      imageAlt: "Senior QA analyst auditing spreadsheet accuracy and row integrity",
      description:
        "Independent reviewer spot audits checking checksum totals, regex syntax rules, missing values, and formatting uniformity.",
      deliverables: [
        "Exception highlight logs for unclear sources",
        "Batch completion & row-count reporting",
        "Zero unverified copy-paste artifacts",
      ],
    },
  ],

  deliverablesTitle: "Clean Operational Deliverables Every Batch",
  deliverablesSubtitle:
    "Clear communication logs and import-ready spreadsheets so your internal team wastes zero time re-checking formatting.",
  deliverables: [
    {
      category: "Spreadsheet & File Standards",
      items: [
        "UTF-8 clean CSV, XLSX, or live Google Sheets",
        "Strict date (YYYY-MM-DD) & currency consistency",
        "Zero hidden trailing spaces or broken encodings",
        "Documented exception tab for unreadable source docs",
      ],
    },
    {
      category: "CRM & Platform Updates",
      items: [
        "Scoped non-admin access directly in your workspace",
        "Tagged & merged contact/organization records",
        "Product drafts staged cleanly for final publish",
        "Daily EOD progress logs & hour tracking breakdown",
      ],
    },
    {
      category: "Confidentiality & Security",
      items: [
        "Signed Mutual NDA prior to first file handoff",
        "Encrypted vault upload/download links",
        "100% in-house vetted specialists (never subcontracted)",
        "Scheduled local purge once sign-off completes",
      ],
    },
  ],

  techTitle: "Platforms, CRMs & Spreadsheets Supported",
  techSubtitle:
    "Our specialists work inside your existing operational software immediately with minimal training.",
  techGroups: [
    {
      category: "Spreadsheets & DBs",
      tools: ["Microsoft Excel", "Google Sheets", "Airtable", "Notion Databases"],
    },
    {
      category: "CRM Systems",
      tools: ["HubSpot", "Salesforce", "Zoho CRM", "Pipedrive & Monday"],
    },
    {
      category: "E-Commerce Catalogs",
      tools: ["Shopify / Matrixify", "WooCommerce", "Amazon Seller CSV", "Magento / BigCommerce"],
    },
    {
      category: "Finance & Docs",
      tools: ["QuickBooks CSV", "Xero", "Adobe PDF Forms", "Google Workspace Vaults"],
    },
  ],

  applicationsTitle: "How Different Industries Deploy Our Team",
  applicationsSubtitle:
    "Flexible capacity scaled seamlessly by project or recurring weekly hours.",
  applications: [
    {
      industry: "Accounting & Bookkeeping Practices",
      useCase:
        "Converting monthly client PDF bank statements, receipts, and vendor bills into clean, balanced spreadsheets.",
      outcome: "Senior bookkeepers reclaim hours weekly for advisory analysis.",
      image: "/images/services/data-entry/pdf-invoice-document-data-entry.jpg",
      imageAlt: "Financial vendor bills formatted accurately into clean Excel ledgers",
    },
    {
      industry: "B2B Agencies & Outbound Teams",
      useCase:
        "Cleaning bounced CRM prospects, verifying company URLs, and tagging vertical segments.",
      outcome: "Cleaner sales pipeline visibility and higher outbound deliverability.",
      image: "/images/services/data-entry/client-crm-database-management-team.jpg",
      imageAlt: "Cleaned B2B CRM accounts showing standardized phone and website columns",
    },
    {
      industry: "Online Retailers & Parts Stores",
      useCase:
        "Onboarding 1,000+ seasonal supplier SKUs with structured specs, dimensions, and variant combinations.",
      outcome: "Catalog updates ship in days instead of sitting untouched for weeks.",
      image: "/images/services/data-entry/ecommerce-product-catalog-data-entry.jpg",
      imageAlt: "E-commerce product matrix organized accurately for bulk import",
    },
  ],

  methodologyTitle: "Fast Client Onboarding & Dual-Pass QA Workflow",
  methodologySubtitle:
    "From initial file instructions to verified clean output in 24–48 hours.",
  methodology: [
    {
      step: "01",
      tag: "Scope & NDA",
      title: "Sample Schema & NDA Sign-Off",
      description:
        "Sign a Mutual NDA, review your source format, lock exact column naming conventions, and select $4, $6, or $8/hr tier.",
      deliverable: "Signed NDA & Column Mapping Rules",
    },
    {
      step: "02",
      tag: "Pilot Batch",
      title: "First Milestone Calibration",
      description:
        "Complete the opening batch promptly so you verify column style, date formats, and speed before full volume.",
      deliverable: "Verified Pilot Output Batch",
    },
    {
      step: "03",
      tag: "Production",
      title: "Daily Structured Execution",
      description:
        "Specialists process batches alongside daily EOD progress summaries and transparent USD time logs.",
      deliverable: "Daily Updated Sheets / CRM Entries",
    },
    {
      step: "04",
      tag: "Dual QA",
      title: "Secondary Review & Clean Handover",
      description:
        "Supervisor spot checks validate numeric totals, empty cells, and naming uniformity prior to final delivery.",
      deliverable: "Audit-Clean Final File + Exception Log",
    },
  ],

  caseStudyIntro:
    "See how clean structured data underpins large-scale e-commerce catalogs and enterprise operational platforms built at Nexovio:",
  caseStudySlugs: [
    "parts-connexion",
    "b2b-digital-platform",
    "pulse-logistics-organic-growth-engine",
  ],

  whyNexovioTitle: "Why Clients Trust Nexovio Data Specialists",
  whyNexovio: [
    {
      title: "Clear USD Pricing With Zero Currency Confusion",
      description:
        "Simple, predictable $4/hr, $6/hr, and $8/hr US Dollar tiers—with automatic 10% to 20% volume savings on larger weekly hour blocks.",
    },
    {
      title: "Human Precision + Automated Regex Validation",
      description:
        "Every manual sheet batch undergoes automated column-type, whitespace, duplicate-key, and total checksum validation before delivery.",
    },
    {
      title: "Seamless Bridge to Engineering & Automation",
      description:
        "Whenever repetitive manual processes outgrow human entry, our in-house AI & API engineers can automate recurring imports directly.",
    },
  ],

  faqDescription:
    "Answers covering USD hourly rates ($4/$6/$8), volume discounts, confidentiality NDAs, and daily progress tracking.",
  faqs: [
    {
      question: "How does your $4, $6, and $8/hr USD pricing work?",
      answer:
        "Standard Entry ($4/hr) covers direct copy-entry, directory population, and simple PDF-to-Excel transcription. Excel & CRM Management ($6/hr) covers formulas, deduplication, and HubSpot/Salesforce hygiene. E-Commerce Catalog & B2B Research ($8/hr) covers multi-variant SKU builds and targeted web verification.",
    },
    {
      question: "Are all rates billed in USD only?",
      answer:
        "Yes. All hourly plans and prepaid hour packs on our Data Entry service are priced clearly in US Dollars ($4/hr starting rate) with volume discounts applied automatically at 40, 80, and 160 hours.",
    },
    {
      question: "How do you protect sensitive customer lists and financial spreadsheets?",
      answer:
        "We sign a Mutual NDA prior to access, work via least-privilege scoped logins directly inside your cloud workspace where preferred, use encrypted transfers, and never subcontract to unvetted external freelancers.",
    },
    {
      question: "How quickly can a specialist start on my spreadsheets?",
      answer:
        "Most projects begin within 24 to 48 hours of confirming field formatting rules and selecting your starting hours.",
    },
  ],

  relatedServices: [
    {
      name: "E-Commerce Website Development",
      href: "/services/ecommerce-development",
      description:
        "Turn newly cleaned supplier spreadsheets into high-converting Shopify, WooCommerce, or Next.js storefronts.",
    },
    {
      name: "AI Automation Solutions",
      href: "/services/ai-automation-solutions",
      description:
        "Automate recurring PDF invoice extraction and CRM synchronization via custom Python/webhook pipelines.",
    },
    {
      name: "SEO & Digital Marketing",
      href: "/services/seo-digital-marketing",
      description:
        "Ensure product descriptions and catalog categories align cleanly with search demand.",
    },
  ],

  buyerProofModule: {
    badge: "HOW YOUR FIRST BATCH STARTS",
    title: "Clear USD Pricing Tiers, Minimum Hours & Free Sample Scope",
    subtitle:
      "Compare exact USD hourly tiers above, start risk-free with a 20–30 row formatting trial, and carry your exact tier & hour selection straight into onboarding.",
    blocks: [
      {
        label: "Free 20–30 Row Trial Sample",
        badge: "BEFORE YOU PAY",
        tone: "success",
        summary: "Verify speed, column rules, and 99.9% QA formatting on your actual spreadsheet or PDF before billing starts.",
        details: [
          "Upload or share 20–30 representative rows, invoices, or CRM sample records",
          "Receive completed XLSX/CSV sample + time-per-100-rows productivity estimate within 24 business hours",
          "Zero credit card or contract required to review sample quality",
        ],
      },
      {
        label: "Minimum Commitment: 5 Hours ($20+)",
        badge: "FLEXIBLE START",
        tone: "info",
        summary: "No rigid annual BPO lock-in—start small and scale up or pause cleanly by the hour.",
        details: [
          "$4/hr Standard Data Entry: minimum 5 hours ($20 USD) for one-off cleanup backlogs",
          "10-hr Starter Pilot Pack ($40–$80): fast validation sprint with daily progress summary",
          "Save 10% at 40 hrs/mo, 15% at 80 hrs/mo, and 20% at 160 hrs/mo dedicated allocation",
        ],
      },
      {
        label: "Direct Inquiry Context Carry-Through",
        badge: "SEAMLESS HANDOFF",
        tone: "default",
        summary: "Clicking any plan CTA ($4, $6, or $8/hr) or Calculator button automatically carries your chosen tier & hours to the contact form.",
        details: [
          "Pre-fills Service = Data Entry & Excel Management alongside selected plan & estimated hours",
          "Mutual NDA signed prior to sharing live client spreadsheets or role-scoped CRM logins",
          "Related reading: see our global outsourcing workflow guide below",
        ],
      },
    ],
    ctaLabel: "Request 20–30 Row Trial or Quote ($4/hr+)",
    ctaHref: "/contact?service=data-entry-services&plan=standard-data-entry&hours=10&topic=20-30-Row-Trial-Sample",
    secondaryLinkLabel: "Read Global Data Entry Outsourcing Guide →",
    secondaryLinkHref: "/blog/data-entry-services-worldwide",
  },

  ctaBadge: "STARTS AT $4/HR USD",
  ctaTitle: "Offload Excel & Client Data Management Today",
  ctaDescription:
    "Send your spreadsheet requirements, CRM cleanup goals, or 20–30 sample rows to lock your USD hourly plan with transparent minimums.",
  ctaPrimaryLabel: "Start Data Entry Project ($4/hr+)",
  ctaHref: "/contact?service=data-entry-services&plan=standard-data-entry&topic=Data-Entry-Onboarding",
};
