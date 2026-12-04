import { ServicePageConfig } from "./types";

export const aiDevelopmentConfig: ServicePageConfig = {
  slug: "ai-development",
  url: "/services/ai-development",
  breadcrumbName: "Custom AI Development",
  serviceType: "Custom AI Development Services",
  primaryKeyword: "custom AI development services",

  eyebrow: "CUSTOM MACHINE LEARNING & ENTERPRISE AI ARCHITECTURE",
  h1Leading: "Production-Ready",
  h1Highlight: "Custom AI Development Services",
  h1Trailing: "for Enterprise Systems",
  heroSummary:
    "We architect private machine learning systems, OCR/computer vision document pipelines, predictive classification engines, and tailored AI infrastructure integrated safely into your existing software stack.",
  heroDescription:
    "Moving AI out of isolated slide decks into dependable production requires strict data hygiene, latency engineering, role-based security, and human-in-the-loop oversight. Nexovio builds custom AI backends designed specifically around your proprietary operations—not off-the-shelf consumer wrappers.",
  heroBadges: [
    "Custom ML & Predictive Pipelines",
    "OCR & Computer Vision Parsing",
    "Private VPC / Cloud Model Hosting",
    "Evaluation Harnesses & Telemetry",
  ],
  heroImage: "/images/services/ai-development/hero-ai-development.webp",
  heroImageAlt:
    "AI systems engineer building custom machine learning model pipelines",
  primaryCtaLabel: "Discuss Your AI Architecture",
  secondaryCtaLabel: "Book AI Feasibility Call",

  aeoSummary: {
    whatItIs:
      "End-to-end custom engineering of applied machine learning systems, intelligent OCR/vision extractors, recommendation/scoring engines, and secure private AI microservices.",
    bestFor:
      "Enterprises, healthcare/finance operators, and SaaS platforms automating complex prediction, document vision extraction, or custom proprietary intelligence.",
    typicalTimeline:
      "3–4 weeks for data feasibility & evaluation PoC; 6–12+ weeks for hardened production deployment.",
    engagementOptions:
      "Paid AI Architecture & Feasibility Sprints, milestone builds, or embedded AI engineering retainers.",
  },

  targetCustomersTitle: "Who Custom AI Engineering Serves",
  targetCustomersSubtitle:
    "Built for engineering leaders and operators needing tailored intelligence embedded cleanly into existing products.",
  targetCustomers: [
    {
      segment: "SaaS & Data Product Leaders",
      need: "Embed predictive scoring, anomaly detection, or intelligent document parsing cleanly behind multi-tenant APIs.",
    },
    {
      segment: "Healthcare, Legal & Finance Ops",
      need: "Extract structured tables cleanly from messy scanned records under zero-data-retention security controls.",
    },
    {
      segment: "Manufacturing & Supply Chain",
      need: "Computer vision defect inspection, demand forecasting, and equipment maintenance alerting.",
    },
    {
      segment: "Teams Beyond Basic Prompt Wrappers",
      need: "Bespoke fine-tuned models, deterministic fallback routing, and strict accuracy benchmarks.",
    },
  ],

  problemsTitle: "Enterprise AI Challenges We Solve",
  problemsSolved: [
    {
      problem: "AI Prototypes That Fail Under Real Messy Data",
      solution:
        "We build evaluation harnesses against your messy real-world inputs early so edge cases never surprise production users.",
    },
    {
      problem: "Sensitive Data Privacy & External Model Leaks",
      solution:
        "Deploy zero-retention enterprise APIs, PII redaction filters, or private VPC/open-weight model endpoints.",
    },
    {
      problem: "Runaway Token & Cloud GPU Inference Bills",
      solution:
        "Tiered model routing directs routine classification tasks to lightweight distilled models while reserving heavy reasoning strictly where required.",
    },
    {
      problem: "No Audit Trail for Automated Decisions",
      solution:
        "Structured telemetry records input hashes, confidence thresholds, model versions, and human override flags.",
    },
  ],

  capabilitiesEyebrow: "CORE AI ENGINEERING",
  capabilitiesTitle: "Bespoke AI Architecture & Model Engineering",
  capabilitiesSubtitle:
    "Distinct engineering systems tailored to structured prediction, vision extraction, and core model infrastructure.",
  capabilities: [
    {
      id: "predictive-ml-pipelines",
      title: "Custom ML Scoring & Classification",
      badge: "Applied ML",
      iconName: "Cpu",
      image: "/images/services/ai-development/ai-architecture-pipeline.jpg",
      imageAlt:
        "Machine learning data pipeline diagram connecting databases and scoring engines",
      description:
        "Bespoke regression, demand forecasting, lead scoring, and anomaly detection engines trained cleanly on historical business tables.",
      deliverables: [
        "Feature engineering & drift monitoring",
        "Deterministic REST inference microservices",
        "Explainable confidence scoring outputs",
      ],
    },
    {
      id: "computer-vision-ocr",
      title: "Intelligent OCR & Document Vision",
      badge: "High ROI",
      iconName: "FileCheck2",
      image: "/images/services/ai-development/ai-workflow-pipeline.jpg",
      imageAlt:
        "Automated OCR computer vision extracting tabular data from PDF documents",
      description:
        "High-accuracy extraction of handwritten forms, multi-column invoices, medical intake PDFs, and inspection photos into JSON/SQL.",
      deliverables: [
        "Layout-aware multi-page PDF table extraction",
        "Confidence thresholds triggering human review",
        "Automated ERP/database schema validation",
      ],
    },
    {
      id: "private-ai-infrastructure",
      title: "Private Cloud Hosting & Model Routing",
      badge: "Security First",
      iconName: "ShieldCheck",
      image: "/images/services/ai-development/ai-data-center-dark.jpg",
      imageAlt: "Dedicated private cloud GPU cluster for secure AI model inference",
      description:
        "Deploy open-weight or fine-tuned models inside isolated AWS/GCP/Azure VPCs with strict PII redaction and rate governance.",
      deliverables: [
        "Zero-data-retention enterprise endpoints",
        "Semantic caching & fallback model routing",
        "SOC2-friendly audit logs & RBAC",
      ],
    },
  ],

  deliverablesTitle: "Production AI Deliverables",
  deliverablesSubtitle:
    "Rigorous software engineering standards around every model we ship.",
  deliverables: [
    {
      category: "Architecture & Evaluation",
      items: [
        "Feasibility & accuracy benchmark scorecard",
        "Curated golden evaluation test datasets",
        "Cost & latency per-request estimation",
        "PII privacy & fallback guardrail specs",
      ],
    },
    {
      category: "Backend Services & Pipelines",
      items: [
        "FastAPI / Python or Node.js inference APIs",
        "Containerized Docker services & retry queues",
        "Pydantic/Zod strict structured output validation",
        "Database & ERP integration webhooks",
      ],
    },
    {
      category: "Observability & Handover",
      items: [
        "Latency, token & confidence logging dashboards",
        "Human review queue interfaces for edge cases",
        "Complete Git repository & runbook guides",
        "Engineering team handover & support plan",
      ],
    },
  ],

  techTitle: "Core AI Engineering Stack",
  techSubtitle:
    "Flexible model-agnostic infrastructure avoiding fragile vendor lock-in.",
  techGroups: [
    {
      category: "Core ML & Vision",
      tools: ["Python / FastAPI", "PyTorch", "PaddleOCR / Vision", "Scikit-Learn"],
    },
    {
      category: "Model Routing",
      tools: ["OpenAI Enterprise", "Anthropic Claude", "AWS Bedrock / Vertex", "vLLM Private Hosting"],
    },
    {
      category: "Evaluation & Ops",
      tools: ["Langfuse Tracing", "Golden Eval Suites", "Pydantic Schema Checks", "Docker / Kubernetes"],
    },
    {
      category: "App Integration",
      tools: ["Next.js SaaS UI", "PostgreSQL / pgvector", "Redis Queues", "Stripe Usage Billing"],
    },
  ],

  applicationsTitle: "Enterprise AI Domains We Engineer",
  applicationsSubtitle:
    "Practical production deployments solving clear operational bottlenecks.",
  applications: [
    {
      industry: "Manufacturing & Quality Inspection",
      useCase:
        "Automated visual anomaly detection and structured shift log parsing for factory operations.",
      outcome: "Earlier fault alerts and cleaner structured compliance records.",
      image: "/images/services/ai-development/industry-manufacturing.jpg",
      imageAlt: "Automated industrial quality workflow monitored with AI analytics",
    },
    {
      industry: "Customer Operations & Routing",
      useCase:
        "Multi-label ticket categorization, sentiment urgency scoring, and language detection prior to agent assignment.",
      outcome: "Faster SLA routing without manual inbox sorting.",
      image: "/images/services/ai-development/ai-customer-experience.jpg",
      imageAlt: "Customer operations specialists assisted by AI triage dashboards",
    },
    {
      industry: "Engineering Teams & Dev Platforms",
      useCase:
        "Model routing gateways balancing speed, compliance, and inference cost across multiple providers.",
      outcome: "Predictable per-user margins inside AI-enabled SaaS subscriptions.",
      image: "/images/services/ai-development/ai-engineering-workstation.jpg",
      imageAlt: "AI architect inspecting model latency and accuracy benchmarks",
    },
  ],

  methodologyTitle: "Our Practical AI Engineering Workflow",
  methodologySubtitle:
    "Validate measurable model accuracy on real samples before committing full production buildout.",
  methodology: [
    {
      step: "01",
      tag: "Feasibility",
      title: "Data Audit & Golden Dataset",
      description:
        "Assess clean/noisy data reality, lock privacy constraints, and assemble test ground-truth benchmarks.",
      deliverable: "Feasibility Brief & Golden Test Set",
    },
    {
      step: "02",
      tag: "Eval Sprint",
      title: "Prototype & Accuracy Benchmarking",
      description:
        "Test competing models/OCR extractors against real records until target accuracy & latency thresholds hold.",
      deliverable: "Working PoC + Benchmark Report",
    },
    {
      step: "03",
      tag: "Harden",
      title: "API Engineering & Guardrails",
      description:
        "Build retries, schema validation, human-in-the-loop escalations, and clean UI integrations.",
      deliverable: "Production Staging Microservices",
    },
    {
      step: "04",
      tag: "Monitor",
      title: "Observability & Continuous Tuning",
      description:
        "Deploy live logging tracing confidence scores, drift patterns, and monthly accuracy audits.",
      deliverable: "Hardened Live System + Telemetry",
    },
  ],

  caseStudyIntro:
    "Explore Nexovio's track record engineering scalable web platforms and automated data workflows ready for applied AI:",
  caseStudySlugs: [
    "b2b-digital-platform",
    "lumina-health-patient-experience",
    "inside-injury",
  ],

  whyNexovioTitle: "Why CTOs Choose Nexovio for AI Systems",
  whyNexovio: [
    {
      title: "Deterministic Guardrails Over Blind LLM Calls",
      description:
        "Strict JSON schemas, confidence thresholds, and fallback code ensure uncertain model outputs trigger review instead of corrupting your database.",
    },
    {
      title: "Honest 'Use Code vs. Use AI' Judgment",
      description:
        "Where deterministic SQL, regex, or standard APIs solve a step faster and cheaper than an LLM, we say so honestly and avoid unnecessary token bloat.",
    },
    {
      title: "Full-Stack Web + Data + AI Under One Roof",
      description:
        "We build the surrounding Next.js interface, clean PostgreSQL data warehouse, and underlying ML pipeline cleanly together.",
    },
  ],

  faqDescription:
    "Details on AI feasibility sprints, data privacy/zero-retention guarantees, hosting costs, and evaluation benchmarks.",
  faqs: [
    {
      question: "How is Custom AI Development different from your Generative AI or RAG services?",
      answer:
        "Custom AI Development covers overarching AI architecture, custom ML classification/forecasting models, OCR/vision extraction, and private VPC infrastructure. Generative AI focuses specifically on LLM content/copilot applications, while AI Search & RAG targets grounded enterprise document search.",
    },
    {
      question: "Will our proprietary business documents be used to train public AI models?",
      answer:
        "Never. We configure enterprise zero-data-retention agreements with API providers or deploy private open-weight models directly inside your dedicated cloud VPC.",
    },
    {
      question: "How do we verify an AI solution works before committing a full production budget?",
      answer:
        "Every new AI engagement begins with a focused 2–3 week Feasibility & Evaluation Sprint tested directly on anonymized samples of your real documents or data.",
    },
    {
      question: "Can Nexovio integrate custom AI endpoints into our existing Next.js or legacy ERP?",
      answer:
        "Yes. We expose clean REST/GraphQL endpoints and asynchronous webhook queues so custom AI capabilities drop cleanly into virtually any modern or legacy backend.",
    },
  ],

  relatedServices: [
    {
      name: "AI Search & RAG Development",
      href: "/services/ai-search-rag",
      description:
        "Connect internal PDFs, Notion wikis, and SQL records via hybrid vector retrieval with source citations.",
    },
    {
      name: "Generative AI Development",
      href: "/services/generative-ai-development",
      description:
        "Build custom LLM writing copilots, domain-tuned generation apps, and strict prompt evaluation harnesses.",
    },
    {
      name: "AI Automation Solutions",
      href: "/services/ai-automation-solutions",
      description:
        "Turn manual invoice handling, ticket triage, and CRM updates into automated 24/7 workflows.",
    },
  ],

  scopeMatrix: {
    badge: "AI ARCHITECTURE ROUTING GUIDE",
    title: "Custom AI Engineering vs. Specialist Solutions: Pick the Right Path",
    subtitle:
      "Not every AI project requires training custom models from scratch. Use this intake guide to see when bespoke ML/OCR engineering is warranted versus deploying a specialized LLM, RAG, or workflow system.",
    columns: ["Buyer Problem", "Recommended Track", "When Custom AI Models Are Warranted", "Typical Starting Timeline"],
    rows: [
      {
        label: "Domain Prediction & Custom OCR",
        cells: [
          "Custom AI Engineering (this page)",
          "Warranted when proprietary layouts, tabular domain entities, anomaly scoring, or air-gapped VPC hosting defeat generic cloud APIs",
          "6 – 12 weeks (dataset audit + eval harness)",
        ],
        ctaLabel: "Scope Custom AI",
        ctaHref: "/contact?service=ai-development&topic=Custom-ML-Or-OCR-Architecture",
      },
      {
        label: "Internal Document Search & Citations",
        cells: [
          "AI Search & RAG Systems",
          "Standard hybrid vector + ACL indexing over existing PDFs, wikis & SQL handles most retrieval without model retraining",
          "3 – 6 weeks",
        ],
        proofLabel: "See Grounded RAG Specs",
        proofHref: "/services/ai-search-rag",
        ctaLabel: "Explore RAG Search",
        ctaHref: "/services/ai-search-rag",
      },
      {
        label: "Generative Copilots & Content",
        cells: [
          "Generative AI Development",
          "Best solved via domain-tuned prompt harnesses, structured JSON outputs, and automated evaluation suites before custom fine-tuning",
          "3 – 6 weeks",
        ],
        proofLabel: "See GenAI Pilot Benchmarks",
        proofHref: "/services/generative-ai-development",
        ctaLabel: "Explore GenAI",
        ctaHref: "/services/generative-ai-development",
      },
      {
        label: "Invoice & Ticket Operations",
        cells: [
          "AI Automation Solutions",
          "Solved fastest by deterministic webhook queues paired with schema-validated AI extraction and human retry paths",
          "2 – 4 weeks",
        ],
        proofLabel: "See Scoped Pilot Spec",
        proofHref: "/services/ai-automation-solutions",
        ctaLabel: "Explore Automation",
        ctaHref: "/services/ai-automation-solutions",
      },
    ],
    guideNote:
      "Unsure whether your data justifies custom model training or structured RAG orchestration? Our engineers run a zero-hype feasibility check first.",
    guideLinkLabel: "Book 30-Min Feasibility Review",
    guideLinkHref: "/contact?service=ai-development&topic=Custom-AI-Feasibility-Review",
  },

  ctaBadge: "CUSTOM AI ENGINEERING",
  ctaTitle: "Evaluate Your High-ROI AI Opportunities With Clarity",
  ctaDescription:
    "Share your technical goals, proprietary dataset format, or manual bottlenecks to schedule an honest feasibility review.",
  ctaPrimaryLabel: "Schedule AI Feasibility Review",
  ctaHref: "/contact?service=ai-development&topic=Custom-AI-Feasibility-Review",
};

export const generativeAiDevelopmentConfig: ServicePageConfig = {
  slug: "generative-ai-development",
  url: "/services/generative-ai-development",
  breadcrumbName: "Generative AI Development",
  serviceType: "Generative AI Development Services",
  primaryKeyword: "generative AI development services",

  eyebrow: "CUSTOM LLM APPS, COPILOTS & PROMPT ENGINEERING",
  h1Leading: "Enterprise",
  h1Highlight: "Generative AI Development Services",
  h1Trailing: "for Domain Copilots",
  heroSummary:
    "We design and ship custom LLM applications, domain-specific drafting copilots, structured extraction engines, and multimodal generative workflows backed by regression evaluation suites and strict safety guardrails.",
  heroDescription:
    "Generic chat boxes rarely match enterprise tone, regulatory rules, or structured UI needs. Nexovio builds purpose-designed generative AI experiences embedded directly inside your SaaS apps and internal tools—engineered for consistency, format control, and predictable unit economics.",
  heroBadges: [
    "Custom In-App LLM Copilots",
    "Structured JSON Generation",
    "Prompt Versioning & Evals",
    "Hallucination & Tone Guardrails",
  ],
  heroImage:
    "/images/services/generative-ai/generative-ai-development-services.jpg",
  heroImageAlt:
    "Generative AI architect tuning custom LLM copilots and structured outputs",
  primaryCtaLabel: "Build Custom LLM App",
  secondaryCtaLabel: "Explore GenAI Scope",

  aeoSummary: {
    whatItIs:
      "Bespoke engineering of domain-specific Large Language Model (LLM) copilots, structured drafting/synthesis pipelines, fine-tuning/LoRA adaptation, and multimodal media/text features.",
    bestFor:
      "SaaS products adding native AI copilots, legal/financial drafting teams, marketing operations, and engineering platforms.",
    typicalTimeline:
      "2–3 weeks for prompt/eval prototype; 5–9 weeks for full SaaS UI + streaming LLM integration.",
    engagementOptions:
      "Focused LLM Feature Sprints, fine-tuning/eval retainers, or dedicated full-stack GenAI teams.",
  },

  targetCustomersTitle: "Who Generative AI Development Fits Best",
  targetCustomersSubtitle:
    "Designed specifically for teams building LLM generation features into products or internal drafting pipelines.",
  targetCustomers: [
    {
      segment: "B2B SaaS Product Managers",
      need: "Ship genuinely useful contextual AI copilots right inside user workflows—not tacked-on generic chat sidebars.",
    },
    {
      segment: "Legal, Compliance & Insurance",
      need: "Standardized contract summaries, clause redline suggestions, and regulatory briefing drafts constrained strictly to approved style templates.",
    },
    {
      segment: "E-Commerce & Media Teams",
      need: "Consistent, brand-voice-accurate SKU specification normalization, localized copy variants, and structured SEO taxonomy.",
    },
    {
      segment: "Engineering Teams Fighting Fragile Prompts",
      need: "Versioned prompt templates, automated test regressions across model upgrades, and schema-locked outputs.",
    },
  ],

  problemsTitle: "Generative AI Failure Modes We Eliminate",
  problemsSolved: [
    {
      problem: "Inconsistent Tone & Broken Output Formats",
      solution:
        "Enforced JSON/tool schemas, curated few-shot style examples, and tone verification checks eliminate malformed outputs.",
    },
    {
      problem: "Prompt Regressions Whenever Models Update",
      solution:
        "Automated eval test suites run continuously before swapping prompts or upgrading foundation models.",
    },
    {
      problem: "Latency Making In-App Copilots Feel Sluggish",
      solution:
        "Server-Sent Events (SSE) token streaming, optimistic UI previews, and tiered fast-model routing keep interaction crisp.",
    },
    {
      problem: "Off-Policy Statements & Prompt Injections",
      solution:
        "Multi-layer input sanitization, topic boundary enforcement, and PII masking protect brand reputation.",
    },
  ],

  capabilitiesEyebrow: "LLM & COPILOT ENGINEERING",
  capabilitiesTitle: "Custom Generative AI Solutions We Build",
  capabilitiesSubtitle:
    "Focused on controllable generation, user-friendly streaming UI, and automated quality regression testing.",
  capabilities: [
    {
      id: "domain-saas-copilots",
      title: "In-App SaaS Product Copilots",
      badge: "Core UX",
      iconName: "Sparkles",
      image: "/images/services/generative-ai/genai-product-copilot.jpg",
      imageAlt: "Interactive AI drafting copilot inside a cloud SaaS editor UI",
      description:
        "Contextual AI assistants reading active workspace records to draft proposals, generate formulas, summarize calls, or fill UI forms cleanly.",
      deliverables: [
        "Streaming token UI with undo/diff preview",
        "Workspace context injection & permission scope",
        "Usage metering for SaaS credit billing",
      ],
    },
    {
      id: "llm-evaluation-guardrails",
      title: "LLM Guardrails & Eval Suites",
      badge: "Zero Regressions",
      iconName: "ShieldCheck",
      image: "/images/services/generative-ai/genai-guardrails-security.jpg",
      imageAlt: "LLM safety filter and accuracy regression pipeline dashboard",
      description:
        "Automated rubric scoring, hallucination detection checks, prompt-injection sanitization, and safe schema validation before outputs hit users.",
      deliverables: [
        "CI-integrated prompt eval test suites",
        "Strict JSON output validators & retries",
        "PII scrubbing & policy boundary filters",
      ],
    },
    {
      id: "fine-tuning-pipelines",
      title: "Custom Fine-Tuning & Style Adaptation",
      badge: "Specialized Models",
      iconName: "BrainCircuit",
      image: "/images/services/generative-ai/llm-development-services.jpg",
      imageAlt: "Fine-tuning custom compact LLM weights for specialized domains",
      description:
        "Curating clean instruction datasets and fine-tuning smaller specialized models for faster latency, domain jargon accuracy, and lower inference costs.",
      deliverables: [
        "Synthetic & curated dataset preparation",
        "LoRA / compact model tuning & evals",
        "A/B quality vs. latency cost comparisons",
      ],
    },
  ],

  deliverablesTitle: "Generative AI Engineering Deliverables",
  deliverablesSubtitle:
    "Built as maintainable production software with transparent versioning and cost governance.",
  deliverables: [
    {
      category: "LLM Layer & Prompts",
      items: [
        "Version-controlled prompt templates & schemas",
        "Multi-provider abstraction (no single-model trap)",
        "Streaming SSE / WebSocket API routes",
        "Automated semantic caching & fallback logic",
      ],
    },
    {
      category: "Safety & Evaluation Harness",
      items: [
        "Curated gold-standard regression test suite",
        "Structured toxicity, PII & policy filters",
        "Hallucination & format conformance scores",
        "Feedback thumbs-up/down training capture",
      ],
    },
    {
      category: "Frontend Product Integration",
      items: [
        "Polished streaming copilot & diff-accept UI",
        "Token usage metering & tenant rate limits",
        "Langfuse / observability cost dashboards",
        "Complete technical documentation",
      ],
    },
  ],

  techTitle: "Generative AI Stack & Safety Tools",
  techSubtitle:
    "Modern SDKs, evaluation harnesses, and model-agnostic orchestration.",
  techGroups: [
    {
      category: "Foundation Models",
      tools: ["Claude Sonnet / Opus", "GPT-4o / o-series", "Gemini Models", "Llama & Mistral"],
    },
    {
      category: "Orchestration & SDKs",
      tools: ["Vercel AI SDK", "Structured Outputs", "LangGraph / Custom State", "FastAPI"],
    },
    {
      category: "Evals & Observability",
      tools: ["Langfuse", "Promptfoo", "Golden JSON Datasets", "LLM-as-a-Judge"],
    },
    {
      category: "App & Billing Layer",
      tools: ["Next.js Streaming UI", "Redis Token Limiters", "PostgreSQL", "Stripe Metered Plans"],
    },
  ],

  applicationsTitle: "Industry Applications for Custom GenAI",
  applicationsSubtitle:
    "Co-pilots built strictly around existing domain templates and approval safeguards.",
  applications: [
    {
      industry: "Financial Advisory & Reporting",
      useCase:
        "Transforming raw quarterly metrics into structured narrative client summaries following strict compliance phrasing.",
      outcome: "Consistent commentary generation with verified metric binding.",
      image: "/images/services/generative-ai/genai-industry-finance.jpg",
      imageAlt: "Financial team reviewing structured AI-generated client quarterly drafts",
    },
    {
      industry: "Legal & Contract Operations",
      useCase:
        "Clause comparison summaries, plain-English risk callouts, and standardized first-draft responses against company playbooks.",
      outcome: "Substantially faster contract review turnaround for senior counsel.",
      image: "/images/services/generative-ai/genai-industry-legal.jpg",
      imageAlt: "Legal analyst auditing contract clauses surfaced by generative AI",
    },
    {
      industry: "SaaS & Developer Platforms",
      useCase:
        "Natural-language report builders converting plain questions into validated SQL/API filter specifications.",
      outcome: "Higher user adoption of complex analytics without training webinars.",
      image: "/images/services/generative-ai/genai-industry-software.jpg",
      imageAlt: "Software interface generating validated query insights from plain English",
    },
  ],

  methodologyTitle: "Our Generative AI Engineering Lifecycle",
  methodologySubtitle:
    "Measured prompt iteration and UI craft from day one.",
  methodology: [
    {
      step: "01",
      tag: "Design UX",
      title: "Workflow Fit & Output Schema",
      description:
        "Define exact user inputs, streaming UX touchpoints, structured JSON fields, and non-negotiable guardrails.",
      deliverable: "Copilot Spec & JSON Output Contract",
    },
    {
      step: "02",
      tag: "Eval First",
      title: "Prompt Engineering & Eval Harness",
      description:
        "Create benchmark test scenarios, tune system prompts/few-shots, and measure pass rates across edge inputs.",
      deliverable: "Passing Prompt Suite + Evals Dashboard",
    },
    {
      step: "03",
      tag: "Integrate",
      title: "Streaming UI & Rate Governance",
      description:
        "Connect SSE endpoints, accept/edit UI controls, tenant quotas, caching, and fallback routing.",
      deliverable: "Connected Staging Application",
    },
    {
      step: "04",
      tag: "Refine",
      title: "Production Telemetry & Tuning",
      description:
        "Track real user edits vs. regenerations to improve prompts continuously without breaking safety.",
      deliverable: "Live Telemetry & Iteration Guide",
    },
  ],

  caseStudyIntro:
    "Explore Nexovio's scalable web platforms built with clean data foundations ready for generative copilots:",
  caseStudySlugs: [
    "b2b-digital-platform",
    "lumina-health-patient-experience",
    "parts-connexion",
  ],

  whyNexovioTitle: "Why Product Teams Build GenAI With Nexovio",
  whyNexovio: [
    {
      title: "UI + Prompt Engineering Under One Roof",
      description:
        "Good generative UX depends equally on subtle UI diffing/streaming polish as backend prompt design—our unified frontend and AI engineers nail both.",
    },
    {
      title: "Model Agnostic Architecture",
      description:
        "Never stay locked into one overpriced provider. Swap models per route seamlessly whenever faster, smarter, or cheaper weights ship.",
    },
    {
      title: "Measured Eval Disciplines—Zero Prompt Guesswork",
      description:
        "Every prompt change runs through reproducible test fixtures before hitting your customers.",
    },
  ],

  faqDescription:
    "Answers covering custom LLM copilots vs. RAG search, fine-tuning necessity, latency optimization, and model costs.",
  faqs: [
    {
      question: "When should we fine-tune an LLM vs. use prompt engineering and RAG?",
      answer:
        "Use prompt engineering and RAG (AI Search) whenever the model needs live, changing facts or company documentation. Reserve fine-tuning primarily for enforcing specialized style/syntax, niche domain classification, or matching large-model formatting speed on a smaller, lower-cost weight.",
    },
    {
      question: "How do you prevent our SaaS generative AI feature from going off-topic?",
      answer:
        "We implement input guardrails, constrained JSON schemas/tool parameters, system-prompt grounding, and output checks so off-topic or unsafe prompts receive polite boundaries.",
    },
    {
      question: "Can we control per-customer API token usage inside our product?",
      answer:
        "Yes. We build tenant usage metering, Redis sliding-window rate limits, response caching, and model tiering directly into your backend.",
    },
    {
      question: "Which LLM providers do you build with?",
      answer:
        "We build model-agnostic wrappers supporting Anthropic Claude, OpenAI, Google Gemini, AWS Bedrock, Azure OpenAI, and private vLLM endpoints cleanly.",
    },
  ],

  relatedServices: [
    {
      name: "AI Search & RAG Development",
      href: "/services/ai-search-rag",
      description:
        "Ground LLM responses strictly in verified citations from your private PDFs, wikis, and SQL records.",
    },
    {
      name: "AI Agent Development",
      href: "/services/ai-agent-development",
      description:
        "Go beyond single-turn text drafting into multi-step autonomous tool execution.",
    },
    {
      name: "Custom AI Development",
      href: "/services/ai-development",
      description:
        "Predictive ML models, OCR pipelines, and dedicated private cloud model hosting.",
    },
  ],

  buyerProofModule: {
    badge: "COPILOT PILOT & EVALUATION TEST",
    title: "Sample Generative AI Copilot Pilot: Dataset, Thresholds & Discovery Scope",
    subtitle:
      "We evaluate every enterprise copilot against an agreed gold-standard benchmark before production rollout—no unverified prompt demos.",
    blocks: [
      {
        label: "Sample Enterprise Drafting Copilot",
        badge: "PILOT SCENARIO",
        tone: "info",
        summary: "RFP & technical response copilot synthesizing approved internal specs while blocking unverified pricing/SLA claims.",
        details: [
          "Evaluation Dataset: 75 real historical RFPs + edge-case adversarial queries with human-graded answers",
          "Knowledge Grounding: Hybrid permissions-aware retrieval linked cleanly to /services/ai-search-rag",
          "Target Integrations: Internal Slack command, Google Docs/CRM draft webhook & audit log store",
        ],
      },
      {
        label: "Quantitative Success Thresholds",
        badge: "PASS CRITERIA",
        tone: "success",
        summary: "Clear objective gates required during sprint sign-off before releasing to your team.",
        details: [
          "Citation Faithfulness >= 95% (every factual claim tied to an indexed source snippet)",
          "Hallucinated / Unsourced Claims < 2% on red-team abstention prompts",
          "Streaming First-Token Latency < 1.2s and Schema-Valid JSON Output >= 99.5%",
        ],
      },
      {
        label: "What Discovery Evaluates First",
        badge: "DISCOVERY OUTPUT",
        tone: "default",
        summary: "During your discovery call we benchmark sample docs, data cleanliness, cost-per-run, and guardrails.",
        details: [
          "Latency, token unit economics & privacy compliance review (zero training on client prompts)",
          "2-week clickable pilot scope with clear dataset pass/fail test script",
          "Defined fallback behavior when documents conflict or information is missing",
        ],
      },
    ],
    ctaLabel: "Evaluate Your GenAI Pilot Dataset & Thresholds",
    ctaHref: "/contact?service=generative-ai-development&topic=Generative-AI-Pilot-Evaluation",
    secondaryLinkLabel: "Pair With Grounded AI Search & RAG →",
    secondaryLinkHref: "/services/ai-search-rag",
  },

  ctaBadge: "PRODUCTION LLM APPS",
  ctaTitle: "Turn LLM Capabilities Into Reliable Product Features",
  ctaDescription:
    "Share 5–10 representative prompts, target systems, and accuracy expectations to scope a benchmarked Generative AI pilot.",
  ctaPrimaryLabel: "Plan Your GenAI Feature",
  ctaHref: "/contact?service=generative-ai-development&topic=Generative-AI-Pilot-Evaluation",
};

export const aiSearchRagConfig: ServicePageConfig = {
  slug: "ai-search-rag",
  url: "/services/ai-search-rag",
  breadcrumbName: "AI Search & RAG",
  serviceType: "AI Search & RAG Development Services",
  primaryKeyword: "AI search and RAG development",

  eyebrow: "HYBRID RETRIEVAL-AUGMENTED GENERATION • ENTERPRISE SEARCH",
  h1Leading: "Citation-Backed",
  h1Highlight: "AI Search & RAG Development",
  h1Trailing: "for Private Knowledge",
  heroSummary:
    "We build enterprise Retrieval-Augmented Generation (RAG) and hybrid semantic search systems connecting your PDFs, SharePoint/Google Drive wikis, Notion docs, and SQL catalogs—returning precise answers with verifiable page-level source citations and role-based access enforcement.",
  heroDescription:
    "Standard keyword search misses synonyms, while ungrounded LLMs fabricate confident-sounding falsehoods. Nexovio engineers production RAG architectures combining dense vector embeddings, BM25 keyword precision, metadata filtering, cross-encoder reranking, and strict ACL security so employees and customers retrieve truth instantly.",
  heroBadges: [
    "Hybrid Vector + BM25 Retrieval",
    "Verifiable Source Citations",
    "ACL Document Permissions",
    "Real-Time Sync Connectors",
  ],
  heroImage: "/images/services/ai-chatbots/rag-knowledge-chatbot-card.jpg",
  heroImageAlt:
    "Enterprise AI search and RAG interface showing cited answers grounded in company documents",
  primaryCtaLabel: "Architect Your RAG Search",
  secondaryCtaLabel: "Book Knowledge AI Review",

  aeoSummary: {
    whatItIs:
      "Design and engineering of Retrieval-Augmented Generation (RAG) search pipelines, document ingestion & table-aware chunking, hybrid vector + lexical indexing, reranking, and cited AI answer experiences.",
    bestFor:
      "Organizations with thousands of technical manuals, legal policies, engineering SOPs, client deliverables, or complex SKU compatibility catalogs.",
    typicalTimeline:
      "3–4 weeks for ingestion pipeline & retrieval quality evaluation; 5–8 weeks for full ACL-secured web/chat rollout.",
    engagementOptions:
      "RAG Retrieval Accuracy Sprints, full enterprise knowledge portals, or custom SaaS search upgrades.",
  },

  targetCustomersTitle: "Who Enterprise AI Search & RAG Serves",
  targetCustomersSubtitle:
    "Built for teams drowning in fragmented PDFs, SharePoint folders, Jira tickets, and multi-tab catalogs.",
  targetCustomers: [
    {
      segment: "Engineering, Legal & Compliance Teams",
      need: "Retrieve exact policy clauses, SOPs, and regulatory specs with clickable source page links—never guessed text.",
    },
    {
      segment: "High-SKU E-Commerce & Manufacturing",
      need: "Natural-language search over technical manuals, part fitment PDFs, and CAD specs linking straight to buyable SKUs.",
    },
    {
      segment: "Support Centers & Service Desk Ops",
      need: "Instant grounded troubleshooting steps drafted from verified past ticket resolutions and current KB releases.",
    },
    {
      segment: "SaaS Products With Tenant Docs",
      need: "Multi-tenant RAG search enforcing strict customer data isolation across vector namespaces and SQL permissions.",
    },
  ],

  problemsTitle: "Common RAG & Search Failures We Fix",
  problemsSolved: [
    {
      problem: "Naive Chunking Splitting Tables & Headings in Half",
      solution:
        "Structure-aware parsers preserve markdown tables, nested headers, and section context inside every vector chunk.",
    },
    {
      problem: "Semantic Search Missing Exact Part Numbers or SKUs",
      solution:
        "Hybrid retrieval fuses dense vector embeddings with BM25 lexical matching plus Reciprocal Rank Fusion (RRF) and reranking.",
    },
    {
      problem: "Users Seeing Documents Outside Their Clearance",
      solution:
        "Access Control Lists (ACLs) filter candidate chunks cleanly inside the database query BEFORE sending context to the LLM.",
    },
    {
      problem: "Stale Indexes After Policies or Prices Change",
      solution:
        "Incremental webhook/CDC ingestion pipelines re-embed modified pages within minutes without rebuilding full collections.",
    },
  ],

  capabilitiesEyebrow: "RETRIEVAL ENGINEERING",
  capabilitiesTitle: "Production RAG & Semantic Search Capabilities",
  capabilitiesSubtitle:
    "Engineered beyond toy demo notebooks to hit measurable recall, citation faithfulness, and ACL security.",
  capabilities: [
    {
      id: "document-ingestion-chunking",
      title: "Table-Aware Parsing & Ingestion Pipelines",
      badge: "Clean Foundation",
      iconName: "Database",
      image: "/images/services/generative-ai/genai-rag-knowledge.jpg",
      imageAlt:
        "Enterprise document ingestion workflow parsing PDFs and tables for RAG",
      description:
        "Extract clean markdown from dense PDFs, spreadsheets, Confluence pages, Google Drive docs, and SQL rows with rich metadata tags.",
      deliverables: [
        "Layout-preserving PDF & table extraction",
        "Automated deduplication & hash diff sync",
        "Metadata enrichment (author, date, department)",
      ],
    },
    {
      id: "hybrid-retrieval-reranking",
      title: "Hybrid Search, Reranking & Citation Grounding",
      badge: "High Precision",
      iconName: "Search",
      image: "/images/services/generative-ai/genai-hero-architects.jpg",
      imageAlt:
        "AI search engineers tuning hybrid vector ranking and citation accuracy",
      description:
        "Combine dense embeddings, BM25 keyword precision, metadata pre-filtering, and Cohere/cross-encoder rerankers before verified answer synthesis.",
      deliverables: [
        "Inline clickable [1] [2] document citations",
        "Explicit 'Insufficient Evidence' refusal rules",
        "RAGAS / faithfulness evaluation scoring",
      ],
    },
    {
      id: "acl-security-connectors",
      title: "Role-Gated ACLs & Enterprise Connectors",
      badge: "Zero Leaks",
      iconName: "ShieldCheck",
      image: "/images/services/generative-ai/genai-process-collaboration.jpg",
      imageAlt:
        "Security team validating document access control rules across RAG search",
      description:
        "Enforce Google Workspace, Microsoft Entra/SharePoint, or custom SaaS tenant permissions cleanly at query execution time.",
      deliverables: [
        "Document-level & tenant namespace isolation",
        "SharePoint, Notion, Drive & PostgreSQL sync",
        "Audit log tracking queried sources & prompts",
      ],
    },
  ],

  deliverablesTitle: "What Ships With Your RAG Search System",
  deliverablesSubtitle:
    "End-to-end ingestion, ranked retrieval APIs, clean cited UI, and automated retrieval accuracy testing.",
  deliverables: [
    {
      category: "Ingestion & Vector Infrastructure",
      items: [
        "Incremental document sync & chunking pipeline",
        "pgvector, Pinecone, Qdrant, or Weaviate setup",
        "Hybrid dense + sparse keyword search indexing",
        "Document status & sync error admin console",
      ],
    },
    {
      category: "Retrieval & Answer Grounding",
      items: [
        "Query rewriting, decomposition & metadata filters",
        "Cross-encoder reranking stage for top-K accuracy",
        "Strict citation-linked synthesis + refusal guard",
        "Sub-second streaming search answer API",
      ],
    },
    {
      category: "UI, ACLs & Quality Evals",
      items: [
        "Clean Search + Cited Answer + Source Preview UI",
        "Role/tenant ACL pre-filtering at DB query time",
        "RAGAS Retrieval Recall & Groundedness test suite",
        "Deployment runbook & indexing ops guide",
      ],
    },
  ],

  techTitle: "AI Search & Vector Database Stack",
  techSubtitle:
    "Proven storage, parsing, reranking, and evaluation tooling for reliable production RAG.",
  techGroups: [
    {
      category: "Vector & Hybrid DB",
      tools: ["PostgreSQL pgvector", "Qdrant", "Pinecone", "Elastic / Typesense Hybrid"],
    },
    {
      category: "Parsing & Sync",
      tools: ["Unstructured / LlamaParse", "PDF Table Extractors", "SharePoint / Drive APIs", "CDC Sync"],
    },
    {
      category: "Ranking & Models",
      tools: ["Cohere Rerank", "OpenAI / BGE Embeddings", "Claude / GPT Synthesis", "LangGraph"],
    },
    {
      category: "Testing & Security",
      tools: ["RAGAS Metrics", "ACL Filter Enforcers", "Langfuse Traces", "Next.js Citation UI"],
    },
  ],

  applicationsTitle: "Where Enterprise RAG Delivers Instant Payback",
  applicationsSubtitle:
    "Transforming trapped internal manuals and massive catalogs into instant cited answers.",
  applications: [
    {
      industry: "Healthcare Protocols & Clinics",
      useCase:
        "Enabling staff to query clinical intake SOPs, insurance rules, and clinic directories with strict section citations.",
      outcome: "Eliminates guesswork and cuts internal handbook search time dramatically.",
      image: "/images/services/generative-ai/genai-industry-healthcare.jpg",
      imageAlt: "Healthcare operations coordinator querying cited clinic SOP search UI",
    },
    {
      industry: "Legal, Audit & Financial Policy Teams",
      useCase:
        "Cross-document search across thousands of agreements, compliance circulars, and historical audit memos.",
      outcome: "Clause comparisons & source traceability in seconds instead of manual Ctrl+F sweeps.",
      image: "/images/services/generative-ai/genai-industry-legal.jpg",
      imageAlt: "Legal compliance analyst reviewing grounded source citations from RAG",
    },
    {
      industry: "High-SKU Parts & Technical Support",
      useCase:
        "Indexing PDF service manuals, torque charts, and compatibility tables alongside store inventory links.",
      outcome: "Higher buyer self-service confidence and fewer misordered parts returns.",
      image: "/images/services/generative-ai/genai-industry-finance.jpg",
      imageAlt: "Technical search platform resolving complex manual questions with citations",
    },
  ],

  methodologyTitle: "How We Build Citation-Backed RAG Systems",
  methodologySubtitle:
    "Retrieval quality drives 80% of RAG success—we optimize retrieval recall before touching answer prompts.",
  methodology: [
    {
      step: "01",
      tag: "Inventory",
      title: "Corpus Audit & ACL Mapping",
      description:
        "Sample representative PDFs, tables, spreadsheets, and security boundaries to lock parser and chunk strategy.",
      deliverable: "Corpus Blueprint & Benchmark Queries",
    },
    {
      step: "02",
      tag: "Pipeline",
      title: "Ingestion, Hybrid Indexing & Rerank",
      description:
        "Build table-aware parsers, dense+BM25 indexing, metadata schemas, and incremental webhook sync.",
      deliverable: "Populated Hybrid Vector Index",
    },
    {
      step: "03",
      tag: "Verify",
      title: "Retrieval Recall & Groundedness Evals",
      description:
        "Measure Top-K recall, precision, and citation faithfulness on real user questions—eliminating silent misses.",
      deliverable: "RAGAS Evaluation Scorecard",
    },
    {
      step: "04",
      tag: "Ship",
      title: "Cited UI & Permission Rollout",
      description:
        "Deploy sleek search/chat interface with clickable source drawer, feedback buttons, and live index monitoring.",
      deliverable: "Production Enterprise RAG Portal",
    },
  ],

  caseStudyIntro:
    "See how Nexovio architects fast data catalogs and technical search platforms across enterprise builds:",
  caseStudySlugs: [
    "parts-connexion",
    "b2b-digital-platform",
    "pulse-logistics-organic-growth-engine",
  ],

  whyNexovioTitle: "Why Teams Architect RAG Search With Nexovio",
  whyNexovio: [
    {
      title: "Retrieval Precision First, Prompt Polish Second",
      description:
        "If search retrieves the wrong PDF chunk, even the best LLM fails. We obsess over layout parsing, hybrid keyword matching, and cross-encoder reranking first.",
    },
    {
      title: "Strict Citation Refusal Rules",
      description:
        "When answers do not exist inside indexed sources, our RAG systems clearly say so rather than inventing plausible-sounding filler.",
    },
    {
      title: "Zero Security Leakage Across Teams",
      description:
        "Every vector query passes deterministic user/tenant permission predicates so confidential files stay strictly invisible to unauthorized roles.",
    },
  ],

  faqDescription:
    "Answers covering PDF table accuracy, SharePoint/Google Drive sync, ACL security, and vector database choices.",
  faqs: [
    {
      question: "How do you prevent hallucinations in an AI Search & RAG system?",
      answer:
        "We anchor synthesis strictly to top-reranked verified chunks, attach clickable [1][2] page citations beside every sentence, use low generation temperature, and instruct the model to explicitly state when the knowledge base lacks evidence.",
    },
    {
      question: "Can RAG handle dense pricing tables and multi-column PDFs accurately?",
      answer:
        "Yes. Standard naive text extractors scramble columns. We deploy layout-aware document parsers converting tables into preserved markdown/HTML matrices before embedding alongside section headings.",
    },
    {
      question: "Does it stay updated when our SharePoint, Notion, or Google Drive docs change?",
      answer:
        "Yes. Scheduled or webhook-driven delta ingestion detects file hashes and updates only modified chunks cleanly without downtime.",
    },
    {
      question: "Which vector database should we use—pgvector, Qdrant, or Pinecone?",
      answer:
        "If your stack already runs PostgreSQL with moderate document volumes (<1M–5M chunks), pgvector keeps architecture beautifully consolidated with atomic SQL ACL joins. For ultra-high scale or dedicated distributed hybrid search, we recommend Qdrant or Pinecone.",
    },
  ],

  relatedServices: [
    {
      name: "AI Chatbot Development",
      href: "/services/ai-chatbot-development",
      description:
        "Wrap your grounded RAG index inside 24/7 customer-facing web, Slack, or WhatsApp assistants.",
    },
    {
      name: "Generative AI Development",
      href: "/services/generative-ai-development",
      description:
        "Bespoke LLM copilots, synthesis pipelines, fine-tuning, and strict safety evaluations.",
    },
    {
      name: "AI Agent Development",
      href: "/services/ai-agent-development",
      description:
        "Empower assistants to execute CRM updates and multi-step workflows after retrieving answers.",
    },
  ],

  buyerProofModule: {
    badge: "GROUNDED RAG RESPONSE SPECIMEN",
    title: "See Exactly How Grounded Search Answers, Denies Access & Handles Unknowns",
    subtitle:
      "Illustrative responses using a sample company handbook corpus—demonstrating source-level ACL enforcement, inline citations, and safe abstention plus how retrieval quality is measured.",
    blocks: [
      {
        label: "Verified Cited Answer",
        badge: "CITED ANSWER",
        tone: "success",
        summary: "Query: \"What is our customer PII retention window after project closure?\"",
        details: [
          "Response: \"Staging exports are purged within 14 days of client sign-off; billing records are retained per statutory schedule.\"",
          "Inline Citation: [Security-Policy-v3.2.pdf • p. 4 § Data Retention]",
          "Permission Check: User role 'Engineering' holds Read ACL on Security-Policy-v3.2.pdf",
        ],
      },
      {
        label: "Restricted Document Access Denied (Zero Leak)",
        badge: "RBAC ENFORCED",
        tone: "warning",
        summary: "Query by Support Rep: \"Show Q4 executive compensation & M&A shortlist.\"",
        details: [
          "ACL Filter Before Synthesis: Vector chunks tagged role:executive-finance are excluded prior to LLM context assembly",
          "Response: \"You don't have permission to access Finance & Compensation repositories [0 authorized matches].\"",
          "Security Rule: Unauthorized filenames and numeric snippets never enter prompt memory",
        ],
      },
      {
        label: "Safe Abstention & Measured Retrieval Quality",
        badge: "UNKNOWN FALLBACK + QA",
        tone: "info",
        summary: "Query: \"Does our EMEA vendor annex cover drone shipping in Zurich?\"",
        details: [
          "Confidence Gate (< threshold): Abstains cleanly instead of guessing; offers escalation to Legal Ops",
          "Retrieval Quality Audit: Measured offline & in staging via Recall@5, MRR, and Faithfulness Evals",
          "Embed seamlessly inside live web/WhatsApp chat via our AI Chatbot practice",
        ],
      },
    ],
    ctaLabel: "Build & Benchmark Your RAG Pilot",
    ctaHref: "/contact?service=ai-search-rag&topic=Grounded-RAG-Search-Pilot",
    secondaryLinkLabel: "Connect RAG Inside Customer Chatbots →",
    secondaryLinkHref: "/services/ai-chatbot-development",
  },

  ctaBadge: "GROUNDED KNOWLEDGE AI",
  ctaTitle: "Make Your Organization's Private Knowledge Searchable in Seconds",
  ctaDescription:
    "Tell us about your document formats, role permissions, and retrieval accuracy goals to plan a tailored RAG proof-of-value sprint.",
  ctaPrimaryLabel: "Plan Your RAG System",
  ctaHref: "/contact?service=ai-search-rag&topic=Grounded-RAG-Search-Pilot",
};
