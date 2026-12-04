import { ServicePageConfig } from "./types";

export const aiAgentDevelopmentConfig: ServicePageConfig = {
  slug: "ai-agent-development",
  url: "/services/ai-agent-development",
  breadcrumbName: "AI Agent Development",
  serviceType: "AI Agent Development Services",
  primaryKeyword: "AI agent development services",

  eyebrow: "TOOL-CALLING & MULTI-STEP AUTONOMOUS AGENTS",
  h1Leading: "Goal-Driven",
  h1Highlight: "AI Agent Development Services",
  h1Trailing: "With Safe Execution",
  heroSummary:
    "We engineer autonomous, tool-calling AI agents built on deterministic state graphs that plan multi-step research, query live SQL/CRM APIs, cross-verify outputs, and pause cleanly for human approval on high-stakes actions.",
  heroDescription:
    "Single-prompt chatbots stop at text replies. Autonomous AI agents actually complete multi-step operational loops—gathering context across tools, executing scoped API mutations, handling retry exceptions, and logging full execution traces safely.",
  heroBadges: [
    "Deterministic State-Graph Agents",
    "Scoped CRM & ERP Tool Calling",
    "Human-in-the-Loop Approvals",
    "Traceable Audit Observability",
  ],
  heroImage: "/images/services/ai-agents/ai-agent-hero-orchestration.jpg",
  heroImageAlt:
    "Autonomous AI agent orchestration graph executing multi-step API tasks",
  primaryCtaLabel: "Architect Your AI Agent",
  secondaryCtaLabel: "Review Agent Guardrails",

  aeoSummary: {
    whatItIs:
      "Design and engineering of autonomous multi-step AI agents using LangGraph/state machines, sandboxed API tool calling, planning/reflection loops, and human approval checkpoints.",
    bestFor:
      "Operations, revenue, compliance, and software engineering teams delegating repeatable multi-tool investigations and back-office execution.",
    typicalTimeline:
      "3–4 weeks for single-domain tool agent PoC; 6–10 weeks for multi-agent production pipelines.",
    engagementOptions:
      "Scoped Agent Pilot Sprints or dedicated agentic system engineering.",
  },

  targetCustomersTitle: "Who Autonomous AI Agents Serve",
  targetCustomersSubtitle:
    "Ideal when work spans 3+ internal apps and requires reasoned judgment across tool steps rather than rigid linear scripts.",
  targetCustomers: [
    {
      segment: "Revenue & Sales Operations",
      need: "Research inbound accounts, enrich CRM records, draft customized follow-ups, and check calendar slots automatically.",
    },
    {
      segment: "Finance, Procurement & Logistics",
      need: "Cross-check shipment manifests against vendor POs and ERP stock ledgers, flagging discrepancies for controller sign-off.",
    },
    {
      segment: "Technical Support & L2 Escalation",
      need: "Gather logs across Datadog/Sentry/billing systems to diagnose customer tickets before handing engineers an actionable summary.",
    },
    {
      segment: "SaaS Products Adding Agentic Tasks",
      need: "Let customers ask workspaces to build reports, update campaigns, or execute scoped batch operations safely.",
    },
  ],

  problemsTitle: "Risks of Naive Agent Frameworks We Prevent",
  problemsSolved: [
    {
      problem: "Infinite Agent Loops Burning Uncapped API Tokens",
      solution:
        "Explicit max-step budgets, cycle detection, and stateful timeout walls cap runaway reasoning cleanly.",
    },
    {
      problem: "Agents Performing Destructive Writes Unsupervised",
      solution:
        "Strict read vs. write tool separation plus Human-in-the-Loop interrupt checkpoints require click-to-approve before critical mutations.",
    },
    {
      problem: "Opaque 'Black Box' Agent Failures in Production",
      solution:
        "Full span-level observability logs every tool input, payload response, reasoning checkpoint, and error state.",
    },
    {
      problem: "Schema Mismatches Breaking Downstream ERPs",
      solution:
        "Typed Pydantic/Zod parameter schemas validate every tool call cleanly prior to touching external systems.",
    },
  ],

  capabilitiesEyebrow: "AGENTIC SYSTEM ARCHITECTURE",
  capabilitiesTitle: "Production AI Agent Capabilities",
  capabilitiesSubtitle:
    "Predictable state-machine control combined with flexible LLM reasoning.",
  capabilities: [
    {
      id: "single-domain-tool-agents",
      title: "Scoped Tool-Calling Action Agents",
      badge: "Least Privilege",
      iconName: "Bot",
      image: "/images/services/ai-agents/custom-agent-development-card.jpg",
      imageAlt:
        "Autonomous AI agent calling CRM and REST API tools with schema validation",
      description:
        "Specialists equipped with typed REST/SQL tool definitions capable of looking up accounts, drafting summaries, and preparing clean write payloads.",
      deliverables: [
        "Typed tool parameter & permission validation",
        "Deterministic error retry & fallback states",
        "Step-count & token cost circuit breakers",
      ],
    },
    {
      id: "multi-agent-workflows",
      title: "Multi-Agent Supervisor Orchestration",
      badge: "Complex Logic",
      iconName: "Workflow",
      image: "/images/services/ai-agents/multi-agent-systems-card.jpg",
      imageAlt:
        "Multi-agent supervisor network routing specialized research and QA workers",
      description:
        "Coordinator architectures splitting research, retrieval, verification, and formatting tasks across focused lightweight specialist agents.",
      deliverables: [
        "State-persisted checkpointing (pause/resume)",
        "Dedicated verifier pass catching discrepancies",
        "Slack / web approval queues for sign-off",
      ],
    },
    {
      id: "internal-ops-copilots",
      title: "Internal Back-Office Operator Agents",
      badge: "Ops Speedup",
      iconName: "Users",
      image: "/images/services/ai-agents/internal-copilots-card.jpg",
      imageAlt: "Operations specialist reviewing AI agent approval queue on screen",
      description:
        "Agentic co-workers sitting inside Slack or internal admin panels investigating discrepancies across billing, shipments, and CRM history.",
      deliverables: [
        "One-click Approve / Edit / Reject queues",
        "Full audit trail per employee & agent run",
        "Direct integration with PostgreSQL & ERPs",
      ],
    },
  ],

  deliverablesTitle: "Agentic Engineering Deliverables",
  deliverablesSubtitle:
    "Engineered for predictability, visibility, and strict operational permissions.",
  deliverables: [
    {
      category: "State Graph & Tool Layer",
      items: [
        "Explicit state-machine graph (LangGraph / FastAPI)",
        "Typed API wrappers with least-privilege credentials",
        "Checkpointing for pause/resume human approvals",
        "Max-step, latency & spend circuit breakers",
      ],
    },
    {
      category: "Evaluation & Simulation",
      items: [
        "Mocked sandbox test harness for tool execution",
        "Trajectory evaluation verifying right tool paths",
        "Regression suite guarding prompt/model edits",
        "Edge-case injection & permission test results",
      ],
    },
    {
      category: "UI & Observability",
      items: [
        "Human review inbox & status monitor UI",
        "Step-by-step trace & token ledger (Langfuse)",
        "Dead-letter escalation alerts for failed runs",
        "Architecture diagram & runbook handover",
      ],
    },
  ],

  techTitle: "Agent Frameworks, Protocols & Guardrails",
  techSubtitle:
    "Modern stateful orchestration avoiding fragile recursive prompt hacks.",
  techGroups: [
    {
      category: "Orchestration",
      tools: ["LangGraph", "Python AsyncIO", "MCP Tool Servers", "Temporal / Redis Queues"],
    },
    {
      category: "Reasoning Models",
      tools: ["Claude Sonnet / Opus", "OpenAI Function Calling", "Gemini Tool Use", "Model Routers"],
    },
    {
      category: "Verification & Logs",
      tools: ["Langfuse Tracing", "Pydantic Schema Checks", "Sandboxed Replay Evals", "Slack HitL UI"],
    },
    {
      category: "System Connectors",
      tools: ["HubSpot / Salesforce", "PostgreSQL / Stripe", "Jira / Linear", "Custom REST & SQL"],
    },
  ],

  applicationsTitle: "Practical AI Agent Use Cases",
  applicationsSubtitle:
    "Real agentic workflows built around verifiable permissions and human oversight.",
  applications: [
    {
      industry: "Logistics & Freight Dispatch",
      useCase:
        "Autonomous lane pricing & carrier availability verification checking rate sheets before preparing dispatch quotes.",
      outcome: "Substantially faster quote preparation without spreadsheet errors.",
      image: "/images/services/ai-agents/agent-industry-logistics.jpg",
      imageAlt: "Autonomous logistics agent auditing lane quotes and carrier schedules",
    },
    {
      industry: "Finance & Accounts Payable Audit",
      useCase:
        "Multi-step verification agent matching incoming PDF invoices against purchase orders and flagging anomalies.",
      outcome: "Focuses human controllers strictly on flagged discrepancies.",
      image: "/images/services/ai-agents/agent-industry-finance.jpg",
      imageAlt: "Financial operations agent comparing invoice line items with ERP data",
    },
    {
      industry: "Software Ops & L2 Triage",
      useCase:
        "Agent inspecting recent deploy metadata, logs, and user account state prior to assigning escalated bugs.",
      outcome: "Engineers receive complete root-cause diagnostics immediately on open.",
      image: "/images/services/ai-agents/agent-industry-software.jpg",
      imageAlt: "Diagnostic AI agent summarizing software telemetry logs for engineers",
    },
  ],

  methodologyTitle: "Our Safe AI Agent Engineering Workflow",
  methodologySubtitle:
    "Sandbox tool testing first, live human-in-the-loop rollout second, full autonomy only where earned.",
  methodology: [
    {
      step: "01",
      tag: "Boundaries",
      title: "Workflow Mapping & Risk Tiering",
      description:
        "Audit every action step, separating safe read tools from sensitive write actions requiring approval.",
      deliverable: "Permission Matrix & Tool Contracts",
    },
    {
      step: "02",
      tag: "Sandbox",
      title: "State Graph & Mock Tool Evals",
      description:
        "Construct stateful agent loops and replay dozens of historical tasks inside sandboxed staging environments.",
      deliverable: "Simulated Trajectory Eval Report",
    },
    {
      step: "03",
      tag: "Human Loop",
      title: "Approval Inbox & Tracing Rollout",
      description:
        "Connect live systems cleanly behind human-approval gates so staff validate agent actions effortlessly.",
      deliverable: "Connected HitL Staging Agent",
    },
    {
      step: "04",
      tag: "Scale",
      title: "Selective Autonomy & Audits",
      description:
        "Promote consistently accurate sub-steps to background autonomy backed by ongoing trace alerting.",
      deliverable: "Production Agent System + Traces",
    },
  ],

  caseStudyIntro:
    "Explore verified enterprise portals and logistics automation work powering Nexovio client operations:",
  caseStudySlugs: [
    "b2b-digital-platform",
    "pulse-logistics-organic-growth-engine",
    "lumina-health-patient-experience",
  ],

  whyNexovioTitle: "Why Operations Leaders Trust Nexovio Agents",
  whyNexovio: [
    {
      title: "State Machines Over Unbounded Loops",
      description:
        "Unlimited recursive 'autonomous' loops break silently and burn API budgets. Our deterministic state graphs cap steps cleanly and fail gracefully.",
    },
    {
      title: "Human-in-the-Loop Built In by Default",
      description:
        "Financial writes, client emails, and CRM deletions wait smoothly for one-click human confirmation wherever business policy demands.",
    },
    {
      title: "Transparent Code & Credential Isolation",
      description:
        "Scoped service accounts and logged payloads protect internal databases cleanly.",
    },
  ],

  faqDescription:
    "Answers covering how AI agents differ from chatbots, approval gates, safety limits, and deployment timelines.",
  faqs: [
    {
      question: "What separates an AI Agent from an AI Chatbot?",
      answer:
        "A chatbot focuses primarily on conversational Q&A, routing, and intake with a human user. An AI Agent operates across multi-step reasoning loops—calling multiple external APIs, verifying intermediate outputs, handling retries, and preparing multi-system work autonomously.",
    },
    {
      question: "How do you guarantee an AI Agent won't alter wrong CRM or billing data?",
      answer:
        "Read queries execute automatically, while sensitive writes pass through typed schema constraints and an optional Human-in-the-Loop approval step displaying exact proposed diffs prior to execution.",
    },
    {
      question: "Do you build custom MCP servers or REST tool bridges for internal software?",
      answer:
        "Yes. We build clean typed MCP servers and REST tool adapters exposing only safe, audited endpoints from your internal ERP, SQL database, or SaaS stack.",
    },
    {
      question: "How can we review what the agent actually did during a run?",
      answer:
        "Every workflow integrates observability tracing showing timestamps, retrieved chunks, exact tool arguments, API responses, token cost, and any human overrides.",
    },
  ],

  relatedServices: [
    {
      name: "AI Automation Solutions",
      href: "/services/ai-automation-solutions",
      description:
        "Deterministic invoice processing, webhook pipelines, and ticket triage workflows.",
    },
    {
      name: "AI Search & RAG Development",
      href: "/services/ai-search-rag",
      description:
        "Give autonomous agents accurate, cited retrieval access over private documentation.",
    },
    {
      name: "AI Chatbot Development",
      href: "/services/ai-chatbot-development",
      description:
        "Connect backend agent capabilities smoothly into live WhatsApp, Slack, and website widgets.",
    },
  ],

  scopeMatrix: {
    badge: "AGENT vs. DETERMINISTIC AUTOMATION",
    title: "When a Workflow Actually Needs an Autonomous Agent (vs. Fixed Rules)",
    subtitle:
      "Avoid over-engineering simple API syncs. Use an agent only when multi-step reasoning, dynamic tool selection, and ambiguous unstructured inputs require decision-making with human guardrails.",
    columns: ["Criteria", "Autonomous AI Agent", "Fixed Deterministic Automation"],
    rows: [
      {
        label: "Input & Reasoning Shape",
        cells: [
          "Unstructured emails/tickets needing cross-system lookups, planning & dynamic branching",
          "Predictable webhook/CSV triggers following rigid if-this-then-that field mappings",
        ],
        proofLabel: "Read Agent Architecture Guide",
        proofHref: "/blog/ai-agents-and-automation-web-applications",
        ctaLabel: "Scope Agent",
        ctaHref: "/contact?service=ai-agent-development&topic=Approval-Gated-Agent-Pilot",
      },
      {
        label: "Side-Effect & Approval Risk",
        cells: [
          "Requires scoped tool allowlists, dry-run validation & explicit Human-in-the-Loop sign-off before financial/CRM writes",
          "Lower variability—standard schema validation, retries & dead-letter alerts suffice",
        ],
        proofLabel: "Compare Fixed AI Automation",
        proofHref: "/services/ai-automation-solutions",
        ctaLabel: "Scope Fixed Workflow",
        ctaHref: "/services/ai-automation-solutions",
      },
    ],
    guideNote:
      "Want a full breakdown of event-driven architecture vs agent loops before scoping?",
    guideLinkLabel: "Read AI Agents & Automation Architecture Guide",
    guideLinkHref: "/blog/ai-agents-and-automation-web-applications",
  },

  buyerProofModule: {
    badge: "APPROVAL-GATED AGENT WORKFLOW",
    title: "Sample Multi-Step Agent Flow With Explicit Human Sign-Off Gate",
    subtitle:
      "See how our agents combine autonomous data gathering with hard human control before touching billing, refunds, or outbound client communications.",
    blocks: [
      {
        label: "Autonomous Triage & Cross-Lookup",
        badge: "READ-ONLY TOOLS",
        tone: "info",
        summary: "Inbound customer billing dispute arrives via Zendesk.",
        details: [
          "Agent extracts Invoice #4821, queries Stripe payment ledger (read-only tool)",
          "Fetches matching contract terms via private RAG doc search",
          "Identifies duplicate charge ($240) and drafts verified reconciliation summary",
        ],
      },
      {
        label: "Mandatory Human Approval Gate",
        badge: "HUMAN IN CONTROL",
        tone: "warning",
        summary: "Hard policy blocks agent from firing refund APIs unilaterally.",
        details: [
          "Posts one-click Slack/Admin approval card showing ledger evidence + proposed $240 Stripe refund",
          "Operator inspects trace, edits response text if needed, or clicks Reject / Approve",
          "Automatic timeout escalates stale tickets without silent retries",
        ],
      },
      {
        label: "Audited Execution & CRM Sync",
        badge: "LOGGED EXECUTION",
        tone: "success",
        summary: "Only upon explicit human approval does the agent execute write tools.",
        details: [
          "Triggers idempotent Stripe refund API + updates HubSpot ticket & invoice status",
          "Appends full prompt, tool call, approver ID, and timestamp to compliance audit trail",
          "Next: see fixed high-volume workflow automation if human planning isn't needed",
        ],
      },
    ],
    ctaLabel: "Scope an Approval-Gated Agent Pilot",
    ctaHref: "/contact?service=ai-agent-development&topic=Approval-Gated-Agent-Pilot",
    secondaryLinkLabel: "Explore Fixed AI Automation Solutions →",
    secondaryLinkHref: "/services/ai-automation-solutions",
  },

  ctaBadge: "AUTONOMOUS TOOL AGENTS",
  ctaTitle: "Deploy Safe, Accountable AI Agents Into Real Workflows",
  ctaDescription:
    "Outline the multi-step tasks slowing down your operators and let's define exact tool permissions and human approval gates for a pilot.",
  ctaPrimaryLabel: "Scope an AI Agent Pilot",
  ctaHref: "/contact?service=ai-agent-development&topic=Approval-Gated-Agent-Pilot",
};

export const aiChatbotDevelopmentConfig: ServicePageConfig = {
  slug: "ai-chatbot-development",
  url: "/services/ai-chatbot-development",
  breadcrumbName: "AI Chatbot Development",
  serviceType: "AI Chatbot Development Services",
  primaryKeyword: "AI chatbot development services",

  eyebrow: "OMNICHANNEL CONVERSATIONAL SUPPORT & LEAD QUALIFICATION",
  h1Leading: "Omnichannel",
  h1Highlight: "AI Chatbot Development Services",
  h1Trailing: "Built for Real Resolution",
  heroSummary:
    "We engineer custom conversational AI chatbots for your website, WhatsApp, Slack, and helpdesk platforms—grounded in your verified help docs and connected live to HubSpot, Shopify, and Calendly for genuine customer resolution.",
  heroDescription:
    "Customers hate rigid 'Press 1 for Sales' bots and unhelpful hallucinations equally. Nexovio builds conversational assistants that resolve real policy/order questions accurately, qualify inbound leads naturally, and escalate smoothly to human reps with full transcript summaries.",
  heroBadges: [
    "Website, WhatsApp & Slack Bots",
    "CRM & Order Status Integration",
    "Grounded Help-Center Answers",
    "Seamless Human Escalation",
  ],
  heroImage: "/images/services/ai-chatbots/ai-chatbot-hero-interface.jpg",
  heroImageAlt:
    "Conversational AI chatbot widget resolving customer questions on desktop and mobile",
  primaryCtaLabel: "Build Your AI Chatbot",
  secondaryCtaLabel: "Book Conversational AI Demo",

  aeoSummary: {
    whatItIs:
      "End-to-end engineering of conversational AI support, lead-qualification, and e-commerce concierge bots deployed across web chat, WhatsApp Business API, Slack, and Intercom/Zendesk.",
    bestFor:
      "Online stores fielding constant shipping/sizing questions, B2B lead-gen sites active across global timezones, and HR/IT internal helpdesks.",
    typicalTimeline:
      "2–4 weeks for website support/lead bot + CRM sync; 4–7 weeks for multi-channel WhatsApp & order-tracking integration.",
    engagementOptions:
      "Turnkey chatbot build & deployment or continuous conversation-tuning retainers.",
  },

  targetCustomersTitle: "Who Custom AI Chatbots Serve",
  targetCustomersSubtitle:
    "Built for businesses losing leads overnight or burying support reps under repetitive tier-1 questions.",
  targetCustomers: [
    {
      segment: "High-Volume E-Commerce Stores",
      need: "24/7 accurate answers on fitment, warranties, return policy, and live order tracking straight from Shopify/WooCommerce.",
    },
    {
      segment: "B2B Service & SaaS Companies",
      need: "Conversational intake qualifying project budgets, technical fit, and direct Calendly slot booking without 15-field static forms.",
    },
    {
      segment: "Global Healthcare & Clinic Networks",
      need: "Multilingual scheduling inquiries, pre-visit prep instructions, and compassionate handoff to front-desk coordinators.",
    },
    {
      segment: "Internal IT & HR Operations",
      need: "Slack/Teams helpdesk bots resolving password, payroll, and onboarding SOP requests without flooding Slack channels.",
    },
  ],

  problemsTitle: "Bad Chatbot Habits We Fix Permanently",
  problemsSolved: [
    {
      problem: "Clunky Decision Trees Leaving Buyers Stuck in Loops",
      solution:
        "Natural language understanding interprets real multi-part questions immediately while respecting explicit booking steps.",
    },
    {
      problem: "Inventory or Policy Hallucinations",
      solution:
        "Grounded RAG retrieval + live SKU/order APIs ensure the bot quotes real stock, prices, and policy docs exclusively.",
    },
    {
      problem: "Zero Context Handed Off When Human Agents Step In",
      solution:
        "Zendesk, Intercom, or HubSpot live-agent routing receives an instant 3-bullet summary, intent tag, and full chat log.",
    },
    {
      problem: "Dead Leads Typing at 11 PM Without Scheduling",
      solution:
        "Embedded calendar booking availability locks discovery calls directly inside the chat thread.",
    },
  ],

  capabilitiesEyebrow: "CONVERSATIONAL AI SCOPE",
  capabilitiesTitle: "Tailored Chatbot Integrations We Ship",
  capabilitiesSubtitle:
    "Deployed smoothly across every channel your customers and staff already live inside.",
  capabilities: [
    {
      id: "customer-support-bots",
      title: "24/7 Customer Support & Deflection Bots",
      badge: "Helpdesk Sync",
      iconName: "MessageSquare",
      image: "/images/services/ai-chatbots/customer-support-chatbot-card.jpg",
      imageAlt: "Customer support AI chatbot answering client FAQ with ticket handoff",
      description:
        "Answer complex help-center questions accurately using RAG grounding while opening structured escalation tickets when human empathy is needed.",
      deliverables: [
        "Grounded answers with help-doc links",
        "Sentiment detection escalating frustrated buyers",
        "Zendesk, Freshdesk & Intercom integration",
      ],
    },
    {
      id: "omnichannel-whatsapp-bots",
      title: "WhatsApp Business & Omnichannel Bots",
      badge: "Mobile Reach",
      iconName: "Globe",
      image: "/images/services/ai-chatbots/omnichannel-messaging-bot-card.jpg",
      imageAlt: "Omnichannel conversational AI syncing WhatsApp and web support messages",
      description:
        "Official Meta WhatsApp Cloud API, Instagram DM, and web widget unification maintaining single customer conversation continuity.",
      deliverables: [
        "Official WhatsApp template & media support",
        "Unified conversation memory across channels",
        "Opt-out & messaging compliance controls",
      ],
    },
    {
      id: "lead-qualification-bots",
      title: "B2B Lead Qualification & Booking Bots",
      badge: "Pipeline Lift",
      iconName: "TrendingUp",
      image: "/images/services/ai-chatbots/lead-qualification-bot-card.jpg",
      imageAlt: "Interactive lead qualification chatbot booking sales calendar meetings",
      description:
        "Smart intake flows identifying visitor service needs, timeline, and budget range cleanly before syncing HubSpot deals and booking meetings.",
      deliverables: [
        "Dynamic qualifying questions (zero bloat)",
        "Direct Calendly & Google Calendar booking",
        "Instant Slack deal alerts & CRM syncing",
      ],
    },
    {
      id: "ecommerce-concierge-bots",
      title: "E-Commerce Shopping & Order Lookup Bots",
      badge: "Store Revenue",
      iconName: "ShoppingBag",
      image: "/images/services/ai-chatbots/ecommerce-sales-chatbot-card.jpg",
      imageAlt: "E-commerce AI concierge helping shopper verify sizing and parcel tracking",
      description:
        "Verified product recommendations, technical compatibility checks, and live verified order status lookups without waiting on email support.",
      deliverables: [
        "Verified email/ZIP order tracking lookup",
        "Add-to-cart product card rendering in chat",
        "Return/refund eligibility triage",
      ],
    },
    {
      id: "internal-slack-helpdesk",
      title: "Internal Slack & Teams Employee Bots",
      badge: "Workplace Ops",
      iconName: "Users",
      image: "/images/services/ai-chatbots/internal-helpdesk-bot-card.jpg",
      imageAlt: "Internal Slack helpdesk chatbot assisting team members with IT SOPs",
      description:
        "Slash IT, HR, and onboarding interruptions by letting teammates ask internal Notion/Confluence SOP questions directly inside Slack.",
      deliverables: [
        "Slack & Microsoft Teams native apps",
        "Jira / Linear ticket creation via chat",
        "Role-scoped internal policy access",
      ],
    },
    {
      id: "chatbot-safety-guardrails",
      title: "Brand Safety & Pricing Guardrails",
      badge: "Policy Safe",
      iconName: "ShieldCheck",
      image: "/images/services/ai-chatbots/security-guardrails-chatbot-card.jpg",
      imageAlt: "AI chatbot guardrail system blocking off-topic prompt injections",
      description:
        "Strict boundaries ensuring public bots never invent unofficial discounts, promise unauthorized warranties, or disclose private prompts.",
      deliverables: [
        "Pricing/discount promise lockouts",
        "Prompt-injection sanitization layer",
        "Regular conversation QA transcript reviews",
      ],
    },
  ],

  deliverablesTitle: "Complete Chatbot Delivery Package",
  deliverablesSubtitle:
    "Polished branded chat widgets, tested CRM integrations, and transcript monitoring.",
  deliverables: [
    {
      category: "Conversational Experience & UI",
      items: [
        "Branded responsive web widget (light & dark themes)",
        "WhatsApp Business / Slack / Helpdesk channel hooks",
        "Structured quick-reply chips & rich product cards",
        "Seamless warm-handoff escalation experience",
      ],
    },
    {
      category: "Knowledge & Live APIs",
      items: [
        "RAG vector indexing of FAQs, URLs & PDFs",
        "Verified CRM lead push (HubSpot/Salesforce/Zoho)",
        "Calendly booking or Shopify order status lookup",
        "Strict off-policy refusal & pricing lockouts",
      ],
    },
    {
      category: "Analytics & Optimization",
      items: [
        "Conversation transcript search & resolution metrics",
        "Topic clustering identifying missing help articles",
        "CSAT / feedback capture inside chat",
        "Admin controls to update instructions cleanly",
      ],
    },
  ],

  techTitle: "Conversational AI & Channel Integrations",
  techSubtitle:
    "Fast streaming APIs paired natively with leading messaging and CRM ecosystems.",
  techGroups: [
    {
      category: "Messaging Channels",
      tools: ["Custom Web Widget", "WhatsApp Cloud API", "Slack & MS Teams", "Instagram DM"],
    },
    {
      category: "Helpdesks & CRMs",
      tools: ["HubSpot Service/CRM", "Zendesk", "Intercom", "Salesforce & Calendly"],
    },
    {
      category: "AI & Grounding",
      tools: ["Claude / GPT Models", "Hybrid RAG Vectors", "Guardrail Filters", "SSE Streaming"],
    },
    {
      category: "E-Commerce & Analytics",
      tools: ["Shopify Storefront API", "WooCommerce REST", "Langfuse Evals", "GA4 Chat Events"],
    },
  ],

  applicationsTitle: "Chatbot Outcomes Across Customer Journeys",
  applicationsSubtitle:
    "Focused on measurable faster first-response times and cleaner lead capture.",
  applications: [
    {
      industry: "B2B Inbound Lead Generation",
      useCase:
        "Qualifying enterprise buyers exploring custom web or AI projects after office hours and scheduling straight onto sales calendars.",
      outcome: "Eliminates overnight cold drop-offs and enriches CRM deals pre-call.",
      image: "/images/services/ai-chatbots/conversational-ai-workflow-banner.jpg",
      imageAlt: "B2B inbound qualification bot syncing visitor details to sales CRM",
    },
    {
      industry: "E-Commerce Support & Returns",
      useCase:
        "Instant order lookup, compatibility Q&A, and return portal routing integrated directly into storefronts.",
      outcome: "Substantially reduces repetitive 'Where is my order?' agent tickets.",
      image: "/images/services/ai-chatbots/ecommerce-sales-chatbot-card.jpg",
      imageAlt: "Customer checking verified order status inside storefront AI chat",
    },
    {
      industry: "Multilingual Global Support",
      useCase:
        "Seamless English, Spanish, French, Arabic, and German responses synthesized straight from verified English manuals.",
      outcome: "Global coverage without maintaining separate regional translations per FAQ.",
      image: "/images/services/ai-chatbots/voice-conversational-bot-card.jpg",
      imageAlt: "Multilingual conversational AI assisting international buyers smoothly",
    },
  ],

  methodologyTitle: "How We Design & Roll Out Conversational AI",
  methodologySubtitle:
    "Real customer transcript auditing shapes accuracy before public widget activation.",
  methodology: [
    {
      step: "01",
      tag: "Transcripts",
      title: "Past Inquiry & Knowledge Audit",
      description:
        "Review top 50 support/sales questions, define escalation rules, and clean up target knowledge URLs.",
      deliverable: "Conversation Intent & Policy Map",
    },
    {
      step: "02",
      tag: "Build",
      title: "RAG Grounding & API Tool Wiring",
      description:
        "Index docs cleanly, connect HubSpot/Shopify/Calendly webhooks, and lock pricing/policy boundaries.",
      deliverable: "Connected Sandbox Test Bot",
    },
    {
      step: "03",
      tag: "Stress Test",
      title: "Red-Team & UI Branding QA",
      description:
        "Test prompt injections, adversarial queries, mobile widget responsiveness, and smooth human-agent handoffs.",
      deliverable: "QA-Approved Branded Widget",
    },
    {
      step: "04",
      tag: "Launch",
      title: "Rollout & Transcript Tuning",
      description:
        "Launch onto target pages/WhatsApp with weekly early transcript audits tuning edge answers swiftly.",
      deliverable: "Live Resolution Telemetry Dashboard",
    },
  ],

  caseStudyIntro:
    "Explore how Nexovio designs responsive customer portals and interactive e-commerce support systems:",
  caseStudySlugs: [
    "parts-connexion",
    "lumina-health-patient-experience",
    "inside-injury",
  ],

  whyNexovioTitle: "Why Brands Build Chatbots With Nexovio",
  whyNexovio: [
    {
      title: "Deep Backend Integration—Not Isolated FAQ Bubbles",
      description:
        "A widget that cannot check live stock, create HubSpot contacts, or hand over clean context is just a toy. We integrate directly into real business state.",
    },
    {
      title: "Zero Uncontrolled Promise Risk",
      description:
        "Hard programmatic locks prevent the chatbot from quoting unauthorized discounts or inventing legal/warranty commitments.",
    },
    {
      title: "Full UI Customization & Lightweight Loading",
      description:
        "Async widget scripts load cleanly after core page content so your Google Core Web Vitals stay fast.",
    },
  ],

  faqDescription:
    "Questions on WhatsApp Business integration, CRM handoffs, multilingual support, and anti-hallucination guardrails.",
  faqs: [
    {
      question: "Can the chatbot escalate smoothly to a human support agent in Intercom, Zendesk, or Slack?",
      answer:
        "Yes. Whenever a customer requests a human, triggers frustration sentiment, or asks an out-of-scope question, the conversation transfers immediately with an automatic summary and lead context.",
    },
    {
      question: "Can we deploy one brain across our website widget AND WhatsApp Business?",
      answer:
        "Yes. A unified orchestration backend powers your website chat widget, Meta WhatsApp Cloud API number, and internal Slack channels from the exact same grounded documentation.",
    },
    {
      question: "Will loading an AI chatbot script slow down our website speed?",
      answer:
        "No. We build lean React/Next.js components or deferred async embeds engineered specifically to preserve LCP and INP Core Web Vitals scores.",
    },
    {
      question: "How do we update what the chatbot knows when prices or policies change?",
      answer:
        "Syncing updated help URLs or uploading fresh PDF sheets re-indexes vector context automatically within minutes—zero coding required.",
    },
  ],

  relatedServices: [
    {
      name: "AI Search & RAG Development",
      href: "/services/ai-search-rag",
      description:
        "Upgrade underlying retrieval precision, citations, and large PDF table accuracy powering your bots.",
    },
    {
      name: "AI Agent Development",
      href: "/services/ai-agent-development",
      description:
        "Give support bots multi-step planning and scoped tool execution capabilities.",
    },
    {
      name: "E-Commerce Website Development",
      href: "/services/ecommerce-development",
      description:
        "Pair high-converting storefronts with intelligent compatibility and tracking assistants.",
    },
  ],

  buyerProofModule: {
    badge: "OMNICHANNEL CHAT & CRM HANDOFF",
    title: "Support Handoff Specimen: Resolved in Chat vs. Escalated With CRM Payload",
    subtitle:
      "Supported channels: Website Widget, WhatsApp Business Cloud API, Slack, Intercom & Zendesk. See how conversations resolve autonomously or pass clean context to a human agent.",
    blocks: [
      {
        label: "Scenario A • Resolved in Web / WhatsApp Chat",
        badge: "AUTO-RESOLVED",
        tone: "success",
        summary: "Customer on WhatsApp asks: \"What are your SLA turnaround & Shopify API capabilities?\"",
        details: [
          "Bot searches verified pricing & capability docs via RAG (zero hallucinated rates)",
          "Replies cleanly with inline service summary + offers live 30-min discovery booking slot",
          "Logs conversation tag 'inquiry_faq_resolved' directly to CRM without waking an engineer",
        ],
      },
      {
        label: "Scenario B • Escalated to Human Engineer / Support",
        badge: "LIVE ESCALATION",
        tone: "warning",
        summary: "Customer uploads urgent ERP mismatch screenshot or requests custom enterprise pricing.",
        details: [
          "Confidence / billing intent rule triggers immediate warm handoff notice in chat",
          "User sees live ETA confirmation while ticket routes straight to Zendesk/Slack channel",
          "Zero repetitive re-explaining required when human teammate joins",
        ],
      },
      {
        label: "Exact CRM Handoff JSON Fields Attached",
        badge: "CRM PAYLOAD SPEC",
        tone: "info",
        summary: "Every escalated session populates structured fields cleanly inside HubSpot, Zendesk, or Salesforce:",
        details: [
          "channel ('web_widget' | 'whatsapp' | 'zendesk'), visitor_email, company_domain",
          "intent_category, escalation_reason ('custom_scope' | 'low_confidence' | 'urgent_bug')",
          "3-line AI summary_notes + full timestamped transcript URL & source page",
        ],
      },
    ],
    ctaLabel: "Demo Chatbot Handoff for Web, WhatsApp or Zendesk",
    ctaHref: "/contact?service=ai-chatbot-development&topic=Omnichannel-Chatbot-And-CRM-Handoff-Demo",
    secondaryLinkLabel: "Power Bot Answers With Grounded RAG →",
    secondaryLinkHref: "/services/ai-search-rag",
  },

  ctaBadge: "24/7 CONVERSATIONAL AI",
  ctaTitle: "Automate Support Questions & Inbound Qualification Without Losing the Human Touch",
  ctaDescription:
    "Tell us which channel (Web Chat, WhatsApp, Slack or Zendesk) and handoff workflow you want to see in a live discovery demo.",
  ctaPrimaryLabel: "Request Chatbot Channel Demo",
  ctaHref: "/contact?service=ai-chatbot-development&topic=Omnichannel-Chatbot-Demo",
};

export const aiAutomationSolutionsConfig: ServicePageConfig = {
  slug: "ai-automation-solutions",
  url: "/services/ai-automation-solutions",
  breadcrumbName: "AI Automation Solutions",
  serviceType: "AI Automation Solutions",
  primaryKeyword: "AI automation solutions",

  eyebrow: "WORKFLOW ENGINEERING, DOCUMENT PARSING & CRM/ERP SYNC",
  h1Leading: "End-to-End",
  h1Highlight: "AI Automation Solutions",
  h1Trailing: "for Business Operations",
  heroSummary:
    "We eliminate repetitive manual data bottlenecks across invoice processing, lead enrichment & CRM routing, support ticket triage, and back-office reporting—combining deterministic webhook automation with targeted AI extraction.",
  heroDescription:
    "Skilled staff waste thousands of hours annually copying details between emails, PDF attachments, Excel sheets, HubSpot, and accounting ERPs. Nexovio designs durable automation pipelines that run quietly 24/7 with full exception alerting and clean human audit queues.",
  heroBadges: [
    "PDF Invoice & PO Automation",
    "CRM & Lead Routing Sync",
    "Support Ticket Classification",
    "Resilient Webhook Orchestration",
  ],
  heroImage: "/images/services/ai-automation/ai-automation-hero-orchestration.jpg",
  heroImageAlt:
    "AI workflow automation pipeline linking email intake, PDF extraction, and CRM systems",
  primaryCtaLabel: "Automate Your Workflows",
  secondaryCtaLabel: "Audit Operational Bottlenecks",

  aeoSummary: {
    whatItIs:
      "Design and engineering of intelligent business process automation uniting REST/webhook pipelines (Python, Node.js, n8n) with structured AI classification, extraction, and ERP synchronization.",
    bestFor:
      "Finance/AP teams handling PDF invoices, sales operations routing high lead volume, healthcare intake desks, and supply-chain coordinators.",
    typicalTimeline:
      "1–3 weeks for single-pipeline workflow ROI; 4–8 weeks for multi-system operational automation suites.",
    engagementOptions:
      "Fixed-scope Workflow Automation Sprints or ongoing Ops Engineering Retainers.",
  },

  targetCustomersTitle: "Who Operational AI Automation Helps Most",
  targetCustomersSubtitle:
    "Built for established businesses with predictable, high-volume repetitive coordination across software tools.",
  targetCustomers: [
    {
      segment: "Finance & Accounts Payable Desks",
      need: "Stop re-typing PDF vendor bills, utility statements, and purchase orders manually into accounting ledgers.",
    },
    {
      segment: "High-Velocity Sales & Marketing Ops",
      need: "Enrich inbound leads immediately, assign territories fairly, draft context emails, and log clean CRM notes.",
    },
    {
      segment: "Logistics, Healthcare & Intake Coordinators",
      need: "Parse incoming attachment forms cleanly, verify required documents, and alert staff only on incomplete submissions.",
    },
    {
      segment: "Teams Fragilely Relying on Brittle Zaps",
      need: "Replace expensive, opaque no-code chains with documented, error-retried, version-controlled pipelines.",
    },
  ],

  problemsTitle: "Operational Drag We Eliminate",
  problemsSolved: [
    {
      problem: "Manual Copy-Paste Across Email, PDF & ERP",
      solution:
        "Automated email/folder watchers parse attachments into validated JSON schemas before pushing straight to accounting or SQL.",
    },
    {
      problem: "Silent Workflow Failures Losing Customer Leads",
      solution:
        "Idempotent retry queues, webhook signature validation, and dead-letter Slack alerts ensure zero missed records.",
    },
    {
      problem: "Expensive Zapier / Per-Task Subscription Bloat",
      solution:
        "Custom Python/Node workers or self-hosted n8n workflows slash recurring task costs dramatically while adding code clarity.",
    },
    {
      problem: "AI Steps Formatting Dates or Line Totals Incorrectly",
      solution:
        "Deterministic math scripts verify line-item sums against extracted subtotals before allowing automated downstream writes.",
    },
  ],

  capabilitiesEyebrow: "INTELLIGENT WORKFLOWS",
  capabilitiesTitle: "Practical AI Business Automations We Engineer",
  capabilitiesSubtitle:
    "Combining dependable traditional code with surgical AI steps solely where unstructured text/documents require interpretation.",
  capabilities: [
    {
      id: "document-parsing-automation",
      title: "Intelligent Document & Invoice Processing",
      badge: "Highest ROI",
      iconName: "FileCheck2",
      image:
        "/images/services/ai-automation/intelligent-document-processing-card.jpg",
      imageAlt:
        "Automated document processing workflow extracting PDF invoice fields accurately",
      description:
        "Automatically read incoming PDF invoices, shipping bills, and applications, validate totals mathematically, and route clean entries into QuickBooks, Xero, or ERPs.",
      deliverables: [
        "Line-item checksum verification scripts",
        "Mismatch confidence routing for human review",
        "Automated cloud archive naming & indexing",
      ],
    },
    {
      id: "crm-pipeline-automation",
      title: "CRM Hygiene, Enrichment & Lead Routing",
      badge: "Revenue Speed",
      iconName: "Workflow",
      image: "/images/services/ai-automation/crm-pipeline-automation-card.jpg",
      imageAlt: "Automated CRM workflow enriching lead profiles and assigning owners",
      description:
        "Normalize incoming web/email leads, enrich firmographics safely, summarize inquiry intent cleanly, and trigger territory assignments in seconds.",
      deliverables: [
        "Instant speed-to-lead Slack/email alerts",
        "Duplicate account check before creation",
        "Clean HubSpot, Salesforce & Zoho sync",
      ],
    },
    {
      id: "ticket-triage-routing",
      title: "Support Inbox & Ticket Triage Automation",
      badge: "SLA Improvement",
      iconName: "Zap",
      image: "/images/services/ai-automation/support-ticket-triage-card.jpg",
      imageAlt:
        "Automated helpdesk triage tagging incoming customer tickets cleanly",
      description:
        "Classify incoming emails and tickets automatically by urgency, product module, language, and sentiment—drafting suggested agent replies cleanly.",
      deliverables: [
        "Zero-latency severity & VIP SLA routing",
        "Draft response preparation inside Zendesk/Intercom",
        "Spam, bounce & auto-responder filtering",
      ],
    },
  ],

  deliverablesTitle: "Production Automation Architecture",
  deliverablesSubtitle:
    "Version-controlled, monitored workflows built for reliability rather than brittle point-and-click hacks.",
  deliverables: [
    {
      category: "Pipeline & Extraction Logic",
      items: [
        "Email, webhook, S3, or Drive intake triggers",
        "OCR + LLM JSON parsing with strict type validation",
        "Deterministic math/checksum & dedupe guards",
        "Clean REST/GraphQL ERP & CRM connectors",
      ],
    },
    {
      category: "Resilience & Exceptions",
      items: [
        "Automatic exponential backoff retries on outages",
        "Dead-letter queue isolating malformed documents",
        "Clean human review dashboard / Slack approvals",
        "Zero duplicate records via idempotency keys",
      ],
    },
    {
      category: "Governance & Documentation",
      items: [
        "Execution history logs & daily run summaries",
        "Cost & error-rate Slack/email monitoring",
        "Custom Python/Node or self-hosted n8n codebase",
        "Complete workflow SOP & operator handover",
      ],
    },
  ],

  techTitle: "Automation Platforms & API Tooling",
  techSubtitle:
    "Flexible architecture scaling smoothly from visual n8n pipelines to dedicated Node/Python workers.",
  techGroups: [
    {
      category: "Workflow Engines",
      tools: ["Self-Hosted n8n", "Python FastAPI Workers", "Node.js BullMQ", "AWS EventBridge"],
    },
    {
      category: "Extraction & AI",
      tools: ["Structured LLM Parsing", "PaddleOCR / Vision", "Zod / Pydantic Validation", "Claude / GPT"],
    },
    {
      category: "CRMs & Accounting",
      tools: ["HubSpot / Salesforce", "QuickBooks / Xero", "Google Sheets & Excel", "Airtable / Notion"],
    },
    {
      category: "Monitoring & Queues",
      tools: ["Redis Queues", "Sentry / Langfuse", "Slack Webhooks", "PostgreSQL Audit Logs"],
    },
  ],

  applicationsTitle: "Operational Automations Deployed by Department",
  applicationsSubtitle:
    "Quantifiable time savings paired with strict financial and compliance verification.",
  applications: [
    {
      industry: "Finance & Accounts Reconciliation",
      useCase:
        "Nightly reconciliation matching Stripe settlements, bank CSV feeds, and vendor bills against ERP ledgers cleanly.",
      outcome: "Eliminates multi-day month-end spreadsheet hunts.",
      image: "/images/services/ai-automation/finance-reconciliation-card.jpg",
      imageAlt: "Financial team reviewing automated ledger reconciliation reports",
    },
    {
      industry: "Supply Chain & Logistics Dispatch",
      useCase:
        "Automated parsing of broker rate confirmations, BOL PDFs, and automated shipment delay customer alerts.",
      outcome: "Coordinators handle 3x shipment volume per shift calmly.",
      image: "/images/services/ai-automation/supply-chain-logistics-card.jpg",
      imageAlt: "Supply chain automation updating shipment status and carrier records",
    },
    {
      industry: "Compliance & Quality Audits",
      useCase:
        "Continuous scanning of onboarding submissions and expiring contractor certificates with proactive reminder scheduling.",
      outcome: "Prevents lapsed vendor paperwork and missed compliance renewals.",
      image: "/images/services/ai-automation/enterprise-compliance-audit-card.jpg",
      imageAlt: "Compliance dashboard auditing automated submission verifications",
    },
  ],

  methodologyTitle: "Our Workflow Automation Blueprint",
  methodologySubtitle:
    "Map real exceptions clearly before automating a single click.",
  methodology: [
    {
      step: "01",
      tag: "Time Study",
      title: "Workflow Mapping & Exception Audit",
      description:
        "Trace real daily staff steps, sample tricky edge documents, and prioritize automation by clear hours saved.",
      deliverable: "Process Map & ROI Priority Spec",
    },
    {
      step: "02",
      tag: "Prototype",
      title: "Extraction & Deterministic Guards",
      description:
        "Build input parsers paired with strict schema validation and math rules tested on real historical samples.",
      deliverable: "Verified Extraction Staging Test",
    },
    {
      step: "03",
      tag: "Integrate",
      title: "ERP/CRM Sync & Exception Queues",
      description:
        "Wire production connectors, dead-letter retries, and simple human review Slack/web cards for edge items.",
      deliverable: "Shadow-Mode Connected Pipeline",
    },
    {
      step: "04",
      tag: "Launch",
      title: "Parallel Run & Full Rollout",
      description:
        "Run cleanly beside manual staff briefly to confirm 100% parity before switching over with daily alerts active.",
      deliverable: "Monitored Live Automation + Docs",
    },
  ],

  caseStudyIntro:
    "Explore how Nexovio unites automation workflows with resilient web infrastructure across enterprise engagements:",
  caseStudySlugs: [
    "b2b-digital-platform",
    "inside-injury",
    "pulse-logistics-organic-growth-engine",
  ],

  whyNexovioTitle: "Why Operations Teams Automate With Nexovio",
  whyNexovio: [
    {
      title: "Deterministic Code + AI Where It Counts",
      description:
        "We never force an LLM to do math or fragile lookups. Simple deterministic code handles exact rules, leaving AI strictly for unstructured text and documents.",
    },
    {
      title: "Self-Hosted Cost Control",
      description:
        "Running custom workers or dedicated n8n instances frees you from steep per-zap pricing tiers as volume scales.",
    },
    {
      title: "Fallback Options Via In-House Data Specialists",
      description:
        "Complex 1% edge-case records flagged by automation can route seamlessly to verified staff queues—combining software speed with human judgment.",
    },
  ],

  faqDescription:
    "Answers covering custom automation vs. Zapier/Make, document accuracy checks, error handling, and quick-win timelines.",
  faqs: [
    {
      question: "Should we use Zapier/Make, n8n, or custom Python/Node code for business automation?",
      answer:
        "Simple low-volume SaaS triggers work fine on Zapier, while complex multi-branch document parsing, loops, or sensitive company records run far cheaper and more reliably on self-hosted n8n or custom FastAPI/Node workers.",
    },
    {
      question: "What happens if the AI automation misreads a blurry vendor PDF or unusual date?",
      answer:
        "Every extraction passes confidence thresholds and arithmetic sum checks. Whenever subtotals mismatch totals or key fields score low confidence, the item safely pauses in a human review alert instead of writing bad data.",
    },
    {
      question: "How long does a typical high-ROI workflow automation take to ship?",
      answer:
        "Single focused pipelines—such as invoice extraction to Xero/QuickBooks or inbound CRM lead enrichment—typically reach production within 1 to 3 weeks.",
    },
    {
      question: "Can you automate workflows inside legacy systems without modern webhooks?",
      answer:
        "Yes. We regularly integrate systems via scheduled database queries, SFTP CSV drops, IMAP email polling, or headless browser automation when modern APIs are unavailable.",
    },
  ],

  relatedServices: [
    {
      name: "AI Agent Development",
      href: "/services/ai-agent-development",
      description:
        "Upgrade linear workflow automation into reasoning multi-step autonomous tool agents.",
    },
    {
      name: "Data Entry Services",
      href: "/services/data-entry-services",
      description:
        "Need immediate human spreadsheet cleanup or edge-case verification alongside automation? Starts at $4/hr USD.",
    },
    {
      name: "Custom AI Development",
      href: "/services/ai-development",
      description:
        "Custom OCR models, predictive scoring engines, and private VPC cloud pipelines.",
    },
  ],

  buyerProofModule: {
    badge: "SCOPED WORKFLOW PILOT SPEC",
    title: "Scoped Automation Pilot: Invoice Parsing or Support Ticket Triage",
    subtitle:
      "Start with one measurable operational workflow rather than a vague consulting engagement. Here is our exact pilot template including retry guards and qualification inputs.",
    blocks: [
      {
        label: "Track A • AP Invoice & PO Parsing Pilot",
        badge: "FINANCE WORKFLOW",
        tone: "info",
        summary: "Eliminate manual PDF-to-ERP line-item entry while catching supplier anomalies before posting.",
        details: [
          "Target Weekly Volume: 150 – 1,500 vendor invoices / week (PDF & email attachments)",
          "Baseline Handling Benchmark: ~4–6 mins manual entry + tax/PO cross-check per document",
          "Success Criteria: >= 98% JSON field extraction accuracy on PO match + < 20s per invoice",
        ],
      },
      {
        label: "Track B • Support Ticket & Lead Triage Pilot",
        badge: "OPERATIONS WORKFLOW",
        tone: "default",
        summary: "Classify, enrich, and route multi-channel customer requests cleanly into CRM/Helpdesk.",
        details: [
          "Target Weekly Volume: 200 – 2,000 inbound emails, forms, or support tickets / week",
          "Baseline Handling Benchmark: Manual reading, priority tagging & account lookup delays",
          "Success Criteria: < 30s automated CRM enrichment & accurate department routing >= 92%",
        ],
      },
      {
        label: "Reliability: Idempotent Retries & Exception Queue",
        badge: "ZERO SILENT DROPS",
        tone: "success",
        summary: "Every pilot ships with production failure protection so noisy APIs never duplicate invoices or drop tickets.",
        details: [
          "Idempotency keys prevent double-posting to QuickBooks/Xero/HubSpot during transient 5xx retries",
          "Exponential backoff (3 attempts) + Dead-Letter Queue (DLQ) Slack alert for manual inspection",
          "Human review dashboard catches low-confidence totals (< 0.92) before ERP commit",
        ],
      },
    ],
    checklistTitle: "Include These 2 Details in Your Pilot Inquiry",
    checklistItems: [
      "Target workflow (e.g., vendor invoices, lead triage or CRM sync)",
      "Weekly transaction volume (e.g., 250 invoices/wk)",
      "Source & destination tools (Gmail, Shopify, HubSpot, Xero, Sheets)",
      "Current manual handling time & top error headaches",
    ],
    ctaLabel: "Submit Workflow & Weekly Volume for Pilot",
    ctaHref: "/contact?service=ai-automation-solutions&topic=Scoped-Workflow-Pilot&workflow=invoice-or-support-triage",
    secondaryLinkLabel: "Read Our Workflow Selection & ROI Guide →",
    secondaryLinkHref: "/blog/ai-automation-for-business",
  },

  ctaBadge: "OPERATIONAL EFFICIENCY",
  ctaTitle: "Stop Paying Talented Teams to Do Repetitive Copy-Paste Work",
  ctaDescription:
    "Send your single highest-volume manual workflow and weekly transaction volume to qualify a scoped automation pilot.",
  ctaPrimaryLabel: "Submit Workflow & Volume Pilot",
  ctaHref: "/contact?service=ai-automation-solutions&topic=Scoped-Workflow-Pilot",
};
