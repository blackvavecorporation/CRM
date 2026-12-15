export interface CrmModule {
  id: string;
  title: string;
  shortDescription: string;
  iconName:
    | "Users"
    | "Contact"
    | "Kanban"
    | "MessageSquare"
    | "PhoneCall"
    | "Mail"
    | "Sparkles"
    | "Workflow"
    | "BarChart3"
    | "Code2";
  badge?: string;
}

export const CRM_MODULES: CrmModule[] = [
  {
    id: "lead-management",
    title: "Lead Management",
    shortDescription:
      "Capture, qualify, score, and route incoming leads from web forms and campaigns automatically.",
    iconName: "Users",
  },
  {
    id: "contact-management",
    title: "Contact Management",
    shortDescription:
      "Maintain unified customer profiles with interaction history, tags, notes, and custom fields.",
    iconName: "Contact",
  },
  {
    id: "sales-pipeline",
    title: "Sales Pipeline",
    shortDescription:
      "Track deals across customizable stages with drag-and-drop boards and clear revenue forecasting.",
    iconName: "Kanban",
  },
  {
    id: "whatsapp-integration",
    title: "WhatsApp Integration",
    shortDescription:
      "Engage prospects and customers directly via WhatsApp conversations logged inside each contact record.",
    iconName: "MessageSquare",
    badge: "Modular",
  },
  {
    id: "calling-integration",
    title: "Calling Integration",
    shortDescription:
      "Place, receive, and log cloud calls with call notes and disposition tracking from your CRM.",
    iconName: "PhoneCall",
    badge: "Modular",
  },
  {
    id: "email-integration",
    title: "Email Integration",
    shortDescription:
      "Sync two-way email threads, use reusable templates, and track follow-ups in one place.",
    iconName: "Mail",
  },
  {
    id: "ai-assistant",
    title: "AI Assistant",
    shortDescription:
      "Summarize long threads, draft contextual replies, and surface next-best actions for reps.",
    iconName: "Sparkles",
    badge: "AI",
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    shortDescription:
      "Automate lead assignment, follow-up reminders, and stage-based triggers without manual effort.",
    iconName: "Workflow",
  },
  {
    id: "reports-analytics",
    title: "Reports and Analytics",
    shortDescription:
      "Monitor conversion rates, team activity, and pipeline velocity with clean, actionable dashboards.",
    iconName: "BarChart3",
  },
  {
    id: "custom-api",
    title: "Custom API Integrations",
    shortDescription:
      "Connect your ERP, billing, or internal tools using flexible webhooks and REST APIs.",
    iconName: "Code2",
    badge: "Extensible",
  },
];

export const KEY_FEATURES = [
  {
    title: "Modular Architecture",
    description:
      "Enable only the modules your team needs today—and activate new channels or automations as you scale.",
  },
  {
    title: "Omnichannel Context",
    description:
      "Keep WhatsApp chats, cloud calls, and email threads unified on a single customer timeline.",
  },
  {
    title: "Built for Speed",
    description:
      "Clean, distraction-free interface designed so sales and support teams spend less time clicking and more time closing.",
  },
  {
    title: "AI-Assisted Productivity",
    description:
      "Reduce repetitive admin work with smart summaries, follow-up suggestions, and automated workflows.",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "No Bloated Complexity",
    description:
      "Start with core lead and pipeline tools without paying for or navigating features you never use.",
  },
  {
    title: "Communication-First Design",
    description:
      "Native-feeling WhatsApp, calling, and email workflows sit right where your team already works.",
  },
  {
    title: "Configurable to Your Process",
    description:
      "Adapt pipeline stages, custom fields, and automation rules to match how your business actually sells.",
  },
  {
    title: "API & Integration Ready",
    description:
      "Designed from day one to connect cleanly with your existing tech stack via custom APIs.",
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Select Your Modules",
    description:
      "Choose your core CRM setup and toggle add-ons like WhatsApp, Cloud Calling, or AI Assistant.",
  },
  {
    step: "02",
    title: "Configure Pipeline & Channels",
    description:
      "Set up your deal stages, import contacts, and connect your team's communication channels.",
  },
  {
    step: "03",
    title: "Automate & Grow",
    description:
      "Launch workflow automations, track analytics in real time, and scale with custom API integrations.",
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  pricePlaceholder: string;
  billingNote: string;
  highlighted?: boolean;
  ctaLabel: string;
  features: string[];
  modules: { name: string; included: boolean | string }[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Essential CRM foundation for small teams organizing leads and deals.",
    pricePlaceholder: "$XX / user / mo",
    billingNote: "Configurable placeholder pricing — final rates TBD",
    ctaLabel: "Get Started",
    features: [
      "Lead & Contact Management",
      "Visual Sales Pipeline",
      "Email Integration",
      "Standard Reports",
      "Email Support",
    ],
    modules: [
      { name: "Lead & Contact Management", included: true },
      { name: "Sales Pipeline", included: true },
      { name: "Email Integration", included: true },
      { name: "WhatsApp Integration", included: "Optional Add-on" },
      { name: "Calling Integration", included: false },
      { name: "AI Assistant", included: false },
      { name: "Workflow Automation", included: "Basic" },
      { name: "Custom API Integrations", included: false },
    ],
  },
  {
    id: "professional",
    name: "Professional",
    description: "Omnichannel CRM with automation and AI assistance for growing teams.",
    pricePlaceholder: "$XX / user / mo",
    billingNote: "Configurable placeholder pricing — final rates TBD",
    highlighted: true,
    ctaLabel: "Start Free Trial",
    features: [
      "Everything in Starter",
      "WhatsApp & Calling Integration",
      "AI Assistant",
      "Workflow Automation",
      "Advanced Reports & Analytics",
    ],
    modules: [
      { name: "Lead & Contact Management", included: true },
      { name: "Sales Pipeline", included: true },
      { name: "Email Integration", included: true },
      { name: "WhatsApp Integration", included: true },
      { name: "Calling Integration", included: true },
      { name: "AI Assistant", included: true },
      { name: "Workflow Automation", included: true },
      { name: "Custom API Integrations", included: "Standard API" },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Tailored modular deployment, custom APIs, and dedicated onboarding.",
    pricePlaceholder: "Custom Pricing",
    billingNote: "Configurable placeholder pricing — tailored to volume",
    ctaLabel: "Contact Sales",
    features: [
      "Everything in Professional",
      "Custom API Integrations & Webhooks",
      "Modular Feature Configuration",
      "Custom Role & Permission Controls",
      "Dedicated Onboarding Support",
    ],
    modules: [
      { name: "Lead & Contact Management", included: true },
      { name: "Sales Pipeline", included: true },
      { name: "Email Integration", included: true },
      { name: "WhatsApp Integration", included: true },
      { name: "Calling Integration", included: true },
      { name: "AI Assistant", included: true },
      { name: "Workflow Automation", included: "Unlimited" },
      { name: "Custom API Integrations", included: true },
    ],
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    quote:
      "Having WhatsApp, calling, and our sales pipeline in one clean workspace cut our lead response time dramatically.",
    author: "Sample User A",
    role: "Head of Sales, Sample Company",
    label: "Sample Testimonial",
  },
  {
    quote:
      "We loved that we could start with just lead management and turn on workflow automation when our team was ready.",
    author: "Sample User B",
    role: "Operations Lead, Sample Agency",
    label: "Sample Testimonial",
  },
  {
    quote:
      "The AI summaries save our reps hours every week before client follow-up calls.",
    author: "Sample User C",
    role: "Account Executive, Sample Tech",
    label: "Sample Testimonial",
  },
];

export const FAQS = [
  {
    question: "Can we enable only the CRM modules we need?",
    answer:
      "Yes. YourBrand is designed with a modular architecture so you can activate or disable capabilities like WhatsApp, Cloud Calling, AI Assistant, and Workflow Automation based on your team's requirements.",
  },
  {
    question: "Is pricing finalized yet?",
    answer:
      "The pricing shown on this website uses configurable placeholder tiers (Starter, Professional, and Enterprise). Final pricing and billing plans will be published at launch.",
  },
  {
    question: "Can we integrate YourBrand with our existing tools?",
    answer:
      "Yes. Custom API Integrations are part of the platform architecture, allowing connections with your existing ERP, billing, or internal systems.",
  },
  {
    question: "How can we request a product walkthrough or early access?",
    answer:
      "Visit our Contact Us page and submit your inquiry or select 'Book a Demo' to get in touch with our team.",
  },
];

export const SERVICES_LIST = [
  {
    title: "CRM Software",
    description:
      "Core lead management, unified contact records, and customizable sales pipelines built for clarity and speed.",
    highlights: ["Lead capture & scoring", "360° contact timelines", "Visual deal stages"],
  },
  {
    title: "WhatsApp Integration",
    description:
      "Connect business WhatsApp messaging directly to your CRM so every customer chat is tracked and actionable.",
    highlights: ["Two-way messaging", "Template replies", "Conversation logging"],
  },
  {
    title: "Cloud Calling Integration",
    description:
      "Make and receive calls directly from contact profiles with automatic call logging and follow-up tasks.",
    highlights: ["Click-to-call", "Call notes & outcomes", "Activity tracking"],
  },
  {
    title: "Email Integration",
    description:
      "Keep customer email threads synced with deals and contacts, supported by reusable team templates.",
    highlights: ["Two-way inbox sync", "Reusable templates", "Deal-linked threads"],
  },
  {
    title: "AI-Powered CRM Assistance",
    description:
      "Empower reps with AI-generated conversation summaries, smart reply drafts, and next-step recommendations.",
    highlights: ["Thread summarization", "Draft assistance", "Priority insights"],
  },
  {
    title: "Workflow Automation",
    description:
      "Eliminate manual busywork with trigger-based rules for lead routing, task creation, and stage updates.",
    highlights: ["Auto lead routing", "Reminder triggers", "Stage-based actions"],
  },
  {
    title: "Business Analytics",
    description:
      "Gain visibility into pipeline health, conversion bottlenecks, and team performance with clear reporting.",
    highlights: ["Pipeline forecasting", "Conversion funnels", "Activity reports"],
  },
  {
    title: "Custom API Integrations",
    description:
      "Extend YourBrand to fit your ecosystem with REST APIs and webhooks tailored to your business workflows.",
    highlights: ["REST API access", "Event webhooks", "Custom data sync"],
  },
];
