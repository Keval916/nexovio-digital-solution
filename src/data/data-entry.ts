export interface UsdHourlyPrice {
  symbol: "$";
  rate: number;
  display: string;
  unit: string;
}

export interface DataEntryHourlyPlan {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  isPopular?: boolean;
  minimumNote: string;
  pricing: UsdHourlyPrice;
  features: string[];
  idealFor: string;
  ctaText: string;
  ctaHref: string;
}

export interface DataEntryHourPack {
  id: string;
  label: string;
  hours: number;
  discountPercent: number;
  badge: string;
  turnaround: string;
  description: string;
}

export interface DataEntryServiceCard {
  id: string;
  number: string;
  title: string;
  badge: string;
  hourlyFrom: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  tools: string[];
}

export interface DataEntryProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface DataEntryIndustryItem {
  title: string;
  badge: string;
  tasks: string;
  outcome: string;
}

export const DATA_ENTRY_HERO_IMAGE = {
  src: "/images/services/data-entry/data-entry-operations-specialist-hero.jpg",
  alt: "Dedicated data entry specialist managing Excel spreadsheets and client database records on laptop",
};

export const DATA_ENTRY_SECURITY_IMAGE = {
  src: "/images/services/data-entry/nda-data-security-compliance-desk.jpg",
  alt: "Data security compliance specialist auditing access controls and confidentiality logs on dual displays",
};

export const DATA_ENTRY_HOURLY_PLANS: DataEntryHourlyPlan[] = [
  {
    id: "standard-data-entry",
    name: "Standard Data Entry",
    badge: "STARTS AT $4/HR",
    tagline: "Fast, accurate spreadsheet & document digitization",
    description:
      "Ideal for routine spreadsheet entry, copy-paste organization, PDF/image to Excel conversion, directory population, and clean tabular formatting.",
    minimumNote: "Min. 5 hours • Daily progress logs",
    pricing: { symbol: "$", rate: 4, display: "$4", unit: "/hour" },
    features: [
      "Manual & structured Excel / Google Sheets entry",
      "PDF, scanned invoice & receipt to XLSX/CSV conversion",
      "Consistent capitalization, date & number formatting",
      "Two-pass manual accuracy check (99.9% QA standard)",
      "Secure encrypted file sharing & NDA protection",
    ],
    idealFor: "One-off sheet backlogs, form digitization & clean CSV prep",
    ctaText: "Start at $4/hr",
    ctaHref: "/contact?service=data-entry-services&plan=standard-data-entry",
  },
  {
    id: "excel-client-data",
    name: "Excel & Client Data Management",
    badge: "MOST POPULAR",
    tagline: "Structured Excel workbooks & live CRM hygiene",
    description:
      "Designed for businesses needing ongoing Excel sheet management, formula cleanup, deduplication, and verified client CRM record updates.",
    isPopular: true,
    minimumNote: "Hourly or discounted 40hr / 80hr monthly blocks",
    pricing: { symbol: "$", rate: 6, display: "$6", unit: "/hour" },
    features: [
      "Advanced Excel (XLOOKUP, Pivot Tables, Conditional Rules)",
      "Client CRM updates (HubSpot, Salesforce, Zoho, Airtable)",
      "Duplicate merging, missing field enrichment & validation",
      "Vendor billing, purchase order & ledger sheet reconciliation",
      "Dual-reviewer 99.9% QA verification + weekly timesheet",
    ],
    idealFor: "Client databases, finance sheets, recurring CRM & operations",
    ctaText: "Hire Excel & CRM Team ($6/hr)",
    ctaHref: "/contact?service=data-entry-services&plan=excel-client-data",
  },
  {
    id: "dedicated-data-ops",
    name: "Dedicated Data Ops Specialist",
    badge: "FULL-STACK DATA OPS",
    tagline: "Dedicated specialist for e-commerce, research & audits",
    description:
      "Your dedicated resource embedded in your workflow for multi-channel product catalogs, B2B lead enrichment, and complex data audits.",
    minimumNote: "Up to 20% discount on 160 hr/mo full-time allocation",
    pricing: { symbol: "$", rate: 8, display: "$8", unit: "/hour" },
    features: [
      "E-commerce SKU & catalog uploads (Shopify, WooCommerce, Amazon)",
      "Verified B2B web research, LinkedIn & contact list enrichment",
      "Multi-source financial & inventory cross-reconciliation",
      "Direct Slack/Teams communication in your business hours",
      "Senior QA lead oversight + optional AI automation setup",
    ],
    idealFor: "E-commerce catalogs, B2B agencies & high-volume daily ops",
    ctaText: "Book Specialist ($8/hr)",
    ctaHref: "/contact?service=data-entry-services&plan=dedicated-data-ops",
  },
];

export const DATA_ENTRY_HOUR_PACKS: DataEntryHourPack[] = [
  {
    id: "pack-10",
    label: "Starter Pilot Pack",
    hours: 10,
    discountPercent: 0,
    badge: "TRIAL / AD-HOC",
    turnaround: "24–48 hrs",
    description: "Test our speed and 99.9% verification workflow on a clean batch of spreadsheets or client records.",
  },
  {
    id: "pack-40",
    label: "Part-Time Growth Pack",
    hours: 40,
    discountPercent: 10,
    badge: "SAVE 10%",
    turnaround: "Same-day updates",
    description: "10 hours/week for ongoing Excel sheet updates, weekly invoice entry, and CRM contact hygiene.",
  },
  {
    id: "pack-80",
    label: "Half-Time Operations Pack",
    hours: 80,
    discountPercent: 15,
    badge: "SAVE 15%",
    turnaround: "Daily sync",
    description: "20 hours/week with an assigned specialist plus dedicated secondary QA audit before every delivery.",
  },
  {
    id: "pack-160",
    label: "Full-Time Dedicated Specialist",
    hours: 160,
    discountPercent: 20,
    badge: "BEST VALUE • SAVE 20%",
    turnaround: "Live timezone overlap",
    description: "40 hours/week dedicated data operator embedded directly in your spreadsheets, ERP, and CRM.",
  },
];

export const DATA_ENTRY_SERVICES: DataEntryServiceCard[] = [
  {
    id: "excel-spreadsheet-management",
    number: "01",
    title: "Excel Sheet Management & Data Cleaning",
    badge: "SPREADSHEET OPS",
    hourlyFrom: "From $4–$6/hr",
    tagline: "Transform messy multi-tab workbooks into clean, formula-driven business assets.",
    description:
      "We organize, format, clean, and maintain complex Microsoft Excel and Google Sheets workbooks. From removing duplicate rows and standardizing phone/date formats to building XLOOKUP mappings, pivot summaries, and KPI trackers, your sheets stay decision-ready.",
    image: "/images/services/data-entry/excel-spreadsheet-management-workspace.jpg",
    imageAlt: "Data analyst managing structured Excel spreadsheets, pivot charts, and clean tabular datasets on desktop",
    deliverables: [
      "Master workbook consolidation & sheet normalization",
      "Duplicate detection, trimming & format standardization",
      "VLOOKUP / XLOOKUP, SUMIFS & Pivot Table setup",
      "Clean XLSX, CSV & Google Sheets export delivery",
    ],
    tools: ["Microsoft Excel", "Google Sheets", "Power Query", "CSV"],
  },
  {
    id: "client-crm-data-management",
    number: "02",
    title: "Client & CRM Database Management",
    badge: "CLIENT DATA",
    hourlyFrom: "From $6/hr",
    tagline: "Keep every client profile, deal stage, and contact record accurate and actionable.",
    description:
      "Dirty CRM records cost sales teams hours of wasted outreach. Our specialists enter new client profiles, update deal notes, tag customer segments, merge duplicate accounts, and keep HubSpot, Salesforce, Zoho CRM, Pipedrive, and Airtable impeccably updated.",
    image: "/images/services/data-entry/client-crm-database-management-team.jpg",
    imageAlt: "Client operations specialist updating customer contact records and pipeline status in a modern CRM dashboard",
    deliverables: [
      "New client onboarding & profile entry",
      "CRM deduplication, tagging & pipeline cleanup",
      "Contact email, phone & company verification",
      "Daily or weekly CRM audit summary logs",
    ],
    tools: ["HubSpot", "Salesforce", "Zoho CRM", "Airtable"],
  },
  {
    id: "pdf-document-digitization",
    number: "03",
    title: "PDF, Invoice & Document Digitization",
    badge: "DOC TO EXCEL",
    hourlyFrom: "From $4/hr",
    tagline: "Convert scanned PDFs, invoices, and paper logs into clean, searchable spreadsheets.",
    description:
      "Stop retyping vendor invoices, bank statements, purchase orders, receipts, and handwritten survey forms manually. We accurately transcribe and structure documents into verified Excel sheets, accounting imports, or custom database templates.",
    image: "/images/services/data-entry/pdf-invoice-document-data-entry.jpg",
    imageAlt: "Data entry specialist converting printed invoices and PDF records into clean Excel spreadsheets on laptop",
    deliverables: [
      "PDF & scanned image to Excel / CSV conversion",
      "Line-item invoice, PO & receipt transcription",
      "Survey, application form & contract table indexing",
      "Totals, tax & subtotal mathematical cross-checks",
    ],
    tools: ["Adobe PDF", "Excel", "Google Sheets", "QuickBooks CSV"],
  },
  {
    id: "ecommerce-product-data-entry",
    number: "04",
    title: "E-Commerce Product & Catalog Data Entry",
    badge: "CATALOG ENTRY",
    hourlyFrom: "From $6–$8/hr",
    tagline: "Accurate SKU uploads, variant matrices, SEO descriptions, and stock updates.",
    description:
      "Launch supplier catalogs faster without formatting glitches. We structure SKU sheets, clean manufacturer specs, map size/color variants, upload high-resolution product images, and update pricing and inventory across Shopify, WooCommerce, Magento, and Amazon.",
    image: "/images/services/data-entry/ecommerce-product-catalog-data-entry.jpg",
    imageAlt: "E-commerce specialist managing product SKU sheets, pricing tables, and online catalog listings on screen",
    deliverables: [
      "Bulk SKU CSV imports & attribute mapping",
      "SEO-friendly product titles, meta & bullet specs",
      "Price tier, inventory & supplier sheet updates",
      "Category tagging & variant cleanup",
    ],
    tools: ["Shopify", "WooCommerce", "Amazon Seller", "Excel"],
  },
  {
    id: "web-research-lead-enrichment",
    number: "05",
    title: "Web Research & Client List Enrichment",
    badge: "DATA ENRICHMENT",
    hourlyFrom: "From $6–$8/hr",
    tagline: "Build verified B2B prospect lists, competitor benchmarks, and directory databases.",
    description:
      "Need verified decision-makers, industry directories, or market pricing intelligence? Our research operators manually verify websites, LinkedIn roles, business addresses, and contact details so your outreach spreadsheets never bounce or embarrass your brand.",
    image: "/images/services/data-entry/b2b-web-research-list-enrichment.jpg",
    imageAlt: "B2B research specialist compiling verified company directories and contact spreadsheets on laptop",
    deliverables: [
      "Verified B2B company & decision-maker lists",
      "Competitor pricing & product feature matrices",
      "Real estate, medical & local directory curation",
      "Bounce-checked email & phone formatting",
    ],
    tools: ["Google Sheets", "Apollo / LinkedIn", "Excel", "Notion"],
  },
  {
    id: "data-verification-reconciliation",
    number: "06",
    title: "Data Auditing & Financial Reconciliation",
    badge: "99.9% QA AUDIT",
    hourlyFrom: "From $6–$8/hr",
    tagline: "Dual-verified data audits, ledger matching, and missing-record remediation.",
    description:
      "Before migrating a database or closing monthly books, errors need to be caught early. We cross-verify spreadsheets against source invoices, payment gateways, and ERP exports to flag discrepancies, reconcile balances, and deliver clean audit-ready sheets.",
    image: "/images/services/data-entry/data-quality-assurance-audit-team.jpg",
    imageAlt: "Two data quality assurance specialists reviewing spreadsheet verification metrics and audit checklists together",
    deliverables: [
      "Two-pass manual + formula discrepancy checking",
      "Bank, Stripe & invoice sheet reconciliation",
      "Pre-migration database cleanup & validation",
      "Detailed exception log & accuracy report",
    ],
    tools: ["Excel", "Xero / QuickBooks", "Stripe Exports", "SQL / CSV"],
  },
];

export const DATA_ENTRY_TOOLS = [
  { name: "Microsoft Excel", category: "Spreadsheets & Formulas" },
  { name: "Google Sheets", category: "Cloud Workbooks" },
  { name: "HubSpot CRM", category: "Client & Deal Records" },
  { name: "Salesforce", category: "Enterprise CRM" },
  { name: "Zoho CRM & Books", category: "Client & Billing Ops" },
  { name: "Airtable & Notion", category: "Structured Databases" },
  { name: "Shopify & WooCommerce", category: "E-Commerce Catalogs" },
  { name: "QuickBooks & Xero", category: "Ledger & Invoice Entry" },
];

export const DATA_ENTRY_PROCESS: DataEntryProcessStep[] = [
  {
    step: "01",
    title: "Free Sample Audit & Hour Estimate",
    description:
      "Share a sample sheet, PDF batch, or CRM criteria. We process a quick test sample (up to 30 records) and provide a clear hourly estimate before you commit.",
    deliverable: "Sample file + Transparent hourly breakdown",
  },
  {
    step: "02",
    title: "NDA Sign-Off & Formatting Rules",
    description:
      "We sign a mutual NDA, configure role-restricted access, and lock exact naming conventions, date formats, column rules, and validation formulas.",
    deliverable: "Signed NDA + Data Formatting SOP",
  },
  {
    step: "03",
    title: "Dedicated Entry & Dual QA Review",
    description:
      "Your assigned specialist completes the work while a secondary QA reviewer cross-checks formulas, totals, duplicates, and formatting for 99.9% accuracy.",
    deliverable: "99.9% QA-verified dataset",
  },
  {
    step: "04",
    title: "Daily Timesheet & Secure Delivery",
    description:
      "Receive clean XLSX/CSV files or live CRM updates accompanied by transparent hourly logs showing rows processed and tasks completed.",
    deliverable: "Verified deliverables + Hourly activity log",
  },
];

export const DATA_ENTRY_INDUSTRIES: DataEntryIndustryItem[] = [
  {
    title: "Accounting & Finance Teams",
    badge: "FINANCE OPS",
    tasks: "Monthly bank statement to Excel entry, vendor invoice coding, expense categorization, and AP/AR ledger reconciliation.",
    outcome: "Close monthly books 3x faster with zero manual formula errors.",
  },
  {
    title: "E-Commerce & Retail Brands",
    badge: "CATALOG OPS",
    tasks: "Supplier CSV cleanup, multi-variant SKU uploads, stock updates, product descriptions, and marketplace price audits.",
    outcome: "Launch 1,000+ SKUs per week across Shopify & WooCommerce.",
  },
  {
    title: "B2B Agencies & Sales Teams",
    badge: "CRM HYGIENE",
    tasks: "HubSpot/Salesforce contact cleanup, lead enrichment, webinar attendee imports, and duplicate account merging.",
    outcome: "Clean, segmented CRM pipelines ready for sales outreach.",
  },
  {
    title: "Real Estate & Property Groups",
    badge: "PROPERTY DATA",
    tasks: "Tenant lease indexing, MLS listing data entry, rent roll Excel updates, and vendor maintenance invoice tracking.",
    outcome: "Up-to-date property portfolios and instant rent roll visibility.",
  },
  {
    title: "Healthcare & Clinics",
    badge: "ADMIN DATA",
    tasks: "Non-diagnostic intake digitization, insurance roster spreadsheets, supplier inventory sheets, and billing reconciliation.",
    outcome: "Reduced front-desk admin backlog under strict privacy controls.",
  },
  {
    title: "Logistics & Supply Chain",
    badge: "FREIGHT OPS",
    tasks: "Bill of lading entry, shipment tracking sheets, customs manifest digitization, and carrier invoice verification.",
    outcome: "Zero missing freight records across multi-warehouse dispatches.",
  },
];

export const DATA_ENTRY_FAQS = [
  {
    question: "How much do your data entry services cost per hour?",
    answer:
      "Our transparent USD hourly rates start at $4/hour for Standard Data Entry (spreadsheet entry, formatting, and PDF-to-Excel conversion), $6/hour for Excel Sheet & Client CRM Data Management (formulas, pivot tables, deduplication, and HubSpot/Salesforce/Zoho hygiene), and $8/hour for Dedicated Data Operations Specialists (e-commerce catalog uploads, B2B web research, and complex financial reconciliation). Monthly hour packs of 40, 80, or 160 hours include automatic 10% to 20% volume discounts.",
  },
  {
    question: "What Excel spreadsheet management tasks do you handle?",
    answer:
      "We manage everything from daily Excel data entry and formatting to cleaning messy multi-tab workbooks, removing duplicates, normalizing dates/phone numbers/currencies, setting up VLOOKUP/XLOOKUP/SUMIFS formulas, building pivot tables and summary dashboards, and converting between PDF, CSV, Google Sheets, and XLSX.",
  },
  {
    question: "Can you manage and clean our client data inside our CRM?",
    answer:
      "Yes. Our team regularly works inside HubSpot, Salesforce, Zoho CRM, Pipedrive, Airtable, Notion, and custom admin portals. We add new client records, update deal stages, merge duplicate profiles, verify contact details, and standardize tags while following strict least-privilege access rules.",
  },
  {
    question: "Do you offer a free sample before we commit to paid hours?",
    answer:
      "Yes. You can share a sample document, spreadsheet, or brief (typically 20 to 30 rows) and we will process it at zero cost so you can inspect our formatting accuracy, speed, and communication quality before approving an hourly plan.",
  },
  {
    question: "How do you guarantee data accuracy and prevent entry mistakes?",
    answer:
      "Every batch goes through a two-stage verification workflow: initial structured entry using data validation rules and formula checks, followed by an independent secondary QA review that checks totals, duplicates, spelling, and completeness—achieving 99.9% verified accuracy.",
  },
  {
    question: "Is my client and financial data kept confidential and secure?",
    answer:
      "Strictly yes. We sign a mutual Non-Disclosure Agreement (NDA) upon request, operate through encrypted file transfers and role-restricted logins (VPN / MFA where required), never share or outsource client records to third parties, and delete temporary working files immediately upon sign-off.",
  },
  {
    question: "What is the minimum hourly commitment or billing cycle?",
    answer:
      "You can start with as little as 5 to 10 hours for a one-off spreadsheet cleanup or pilot project, with zero long-term lock-in. Ongoing clients typically choose flexible weekly timesheet billing or discounted 40-hour, 80-hour, or 160-hour monthly retainers billed in USD.",
  },
  {
    question: "How do you track and report hourly work?",
    answer:
      "We provide clear daily or weekly activity logs detailing exact hours spent, tasks completed, row/record counts processed, and any exception questions flagged during processing—so you always have 100% visibility into every billed hour.",
  },
  {
    question: "Can you also automate repetitive Excel or CRM entry using AI?",
    answer:
      "Yes! Unlike traditional BPO shops, Nexovio is a full-stack web & AI engineering agency. When you have high recurring volumes of PDFs, invoices, or CRM syncing, we can pair human-verified QA with custom Python scripts, API connectors, or AI Document Processing to cut your long-term hourly cost dramatically.",
  },
  {
    question: "Which timezones do your data entry specialists support?",
    answer:
      "We support clients across the United States, Canada, United Kingdom, Europe, UAE, Australia, and India, with flexible shift overlap so your spreadsheets and client databases are updated on schedule—or ready in your inbox every morning.",
  },
];
