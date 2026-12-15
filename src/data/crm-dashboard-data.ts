export interface LeadRecord {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: "New" | "Contacted" | "Qualified" | "Proposal" | "Unqualified";
  source: "Website" | "WhatsApp" | "Referral" | "LinkedIn" | "Cold Call";
  assignee: string;
  value: string;
  createdAt: string;
}

export interface ContactRecord {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  channel: "Email" | "WhatsApp" | "Phone";
  status: "Active" | "Inactive";
}

export interface CompanyRecord {
  id: string;
  name: string;
  industry: string;
  size: string;
  location: string;
  primaryContact: string;
  email: string;
  phone: string;
  openDeals: number;
}

export interface DealRecord {
  id: string;
  title: string;
  company: string;
  stage: "Lead In" | "Qualified" | "Proposal Sent" | "Negotiation" | "Closed Won";
  value: number;
  closingDate: string;
  owner: string;
}

export interface TaskRecord {
  id: string;
  title: string;
  relatedTo: string;
  priority: "High" | "Medium" | "Low";
  dueDate: string;
  assignee: string;
  completed: boolean;
}

export interface TeamMemberRecord {
  id: string;
  name: string;
  role: string;
  email: string;
  assignedLeads: number;
  openDeals: number;
  winRate: string;
  status: "Active" | "Away";
}

export interface IntegrationItem {
  id: string;
  category: "WhatsApp" | "Calling Providers" | "Email Providers" | "AI Providers" | "Custom APIs";
  name: string;
  description: string;
  status: "Not Connected" | "Demo Mode" | "Disabled";
}

export interface AutomationWorkflow {
  id: string;
  name: string;
  trigger: string;
  action: string;
  enabled: boolean;
  runsDemo: number;
}

export const DEMO_LEADS: LeadRecord[] = [
  {
    id: "LD-101",
    name: "Aarav Mehta",
    company: "Vertex Retail Pvt Ltd",
    email: "aarav@vertexretail.example",
    phone: "+1 (555) 201-4410",
    status: "Qualified",
    source: "Website",
    assignee: "Maya Lin",
    value: "$8,400",
    createdAt: "2026-12-12",
  },
  {
    id: "LD-102",
    name: "Elena Rostova",
    company: "Northstar Logistics",
    email: "elena@northstar.example",
    phone: "+1 (555) 349-8821",
    status: "New",
    source: "WhatsApp",
    assignee: "Liam Carter",
    value: "$14,200",
    createdAt: "2026-12-13",
  },
  {
    id: "LD-103",
    name: "Marcus Vance",
    company: "Apex Design Studio",
    email: "marcus@apexstudio.example",
    phone: "+1 (555) 488-1190",
    status: "Proposal",
    source: "Referral",
    assignee: "Maya Lin",
    value: "$6,500",
    createdAt: "2026-12-10",
  },
  {
    id: "LD-104",
    name: "Priya Nair",
    company: "CloudScale Systems",
    email: "priya@cloudscale.example",
    phone: "+1 (555) 721-9034",
    status: "Contacted",
    source: "LinkedIn",
    assignee: "Sofia Patel",
    value: "$22,000",
    createdAt: "2026-12-11",
  },
  {
    id: "LD-105",
    name: "Daniel Brooks",
    company: "Harbor Health",
    email: "dbrooks@harborhealth.example",
    phone: "+1 (555) 612-7745",
    status: "Unqualified",
    source: "Cold Call",
    assignee: "Liam Carter",
    value: "$2,100",
    createdAt: "2026-12-08",
  },
];

export const DEMO_CONTACTS: ContactRecord[] = [
  {
    id: "CT-201",
    name: "Aarav Mehta",
    title: "VP Operations",
    company: "Vertex Retail Pvt Ltd",
    email: "aarav@vertexretail.example",
    phone: "+1 (555) 201-4410",
    channel: "Email",
    status: "Active",
  },
  {
    id: "CT-202",
    name: "Elena Rostova",
    title: "Head of Fleet",
    company: "Northstar Logistics",
    email: "elena@northstar.example",
    phone: "+1 (555) 349-8821",
    channel: "WhatsApp",
    status: "Active",
  },
  {
    id: "CT-203",
    name: "Marcus Vance",
    title: "Managing Partner",
    company: "Apex Design Studio",
    email: "marcus@apexstudio.example",
    phone: "+1 (555) 488-1190",
    channel: "Phone",
    status: "Active",
  },
  {
    id: "CT-204",
    name: "Priya Nair",
    title: "Director of IT",
    company: "CloudScale Systems",
    email: "priya@cloudscale.example",
    phone: "+1 (555) 721-9034",
    channel: "Email",
    status: "Inactive",
  },
];

export const DEMO_COMPANIES: CompanyRecord[] = [
  {
    id: "CO-301",
    name: "Vertex Retail Pvt Ltd",
    industry: "E-Commerce & Retail",
    size: "50–200 employees",
    location: "Austin, TX (Sample)",
    primaryContact: "Aarav Mehta",
    email: "contact@vertexretail.example",
    phone: "+1 (555) 201-4400",
    openDeals: 2,
  },
  {
    id: "CO-302",
    name: "Northstar Logistics",
    industry: "Supply Chain & Freight",
    size: "200–500 employees",
    location: "Chicago, IL (Sample)",
    primaryContact: "Elena Rostova",
    email: "info@northstar.example",
    phone: "+1 (555) 349-8800",
    openDeals: 1,
  },
  {
    id: "CO-303",
    name: "Apex Design Studio",
    industry: "Creative Agency",
    size: "10–50 employees",
    location: "New York, NY (Sample)",
    primaryContact: "Marcus Vance",
    email: "hello@apexstudio.example",
    phone: "+1 (555) 488-1100",
    openDeals: 1,
  },
  {
    id: "CO-304",
    name: "CloudScale Systems",
    industry: "B2B Software",
    size: "100–250 employees",
    location: "Seattle, WA (Sample)",
    primaryContact: "Priya Nair",
    email: "team@cloudscale.example",
    phone: "+1 (555) 721-9000",
    openDeals: 3,
  },
];

export const DEAL_STAGES: DealRecord["stage"][] = [
  "Lead In",
  "Qualified",
  "Proposal Sent",
  "Negotiation",
  "Closed Won",
];

export const DEMO_DEALS: DealRecord[] = [
  {
    id: "DL-401",
    title: "Vertex Multi-Channel Rollout",
    company: "Vertex Retail Pvt Ltd",
    stage: "Qualified",
    value: 8400,
    closingDate: "2026-12-28",
    owner: "Maya Lin",
  },
  {
    id: "DL-402",
    title: "Northstar Fleet CRM License",
    company: "Northstar Logistics",
    stage: "Lead In",
    value: 14200,
    closingDate: "2027-01-15",
    owner: "Liam Carter",
  },
  {
    id: "DL-403",
    title: "Apex Agency Starter Plan",
    company: "Apex Design Studio",
    stage: "Proposal Sent",
    value: 6500,
    closingDate: "2026-12-22",
    owner: "Maya Lin",
  },
  {
    id: "DL-404",
    title: "CloudScale Enterprise API",
    company: "CloudScale Systems",
    stage: "Negotiation",
    value: 22000,
    closingDate: "2026-12-30",
    owner: "Sofia Patel",
  },
  {
    id: "DL-405",
    title: "Harbor Initial Pilot",
    company: "Harbor Health",
    stage: "Closed Won",
    value: 4800,
    closingDate: "2026-12-05",
    owner: "Liam Carter",
  },
];

export const DEMO_TASKS: TaskRecord[] = [
  {
    id: "TS-501",
    title: "Send updated proposal deck to Marcus Vance",
    relatedTo: "Apex Design Studio",
    priority: "High",
    dueDate: "2026-12-16",
    assignee: "Maya Lin",
    completed: false,
  },
  {
    id: "TS-502",
    title: "Schedule technical API scoping call with CloudScale",
    relatedTo: "CloudScale Systems",
    priority: "High",
    dueDate: "2026-12-17",
    assignee: "Sofia Patel",
    completed: false,
  },
  {
    id: "TS-503",
    title: "Follow up with Elena on WhatsApp demo request",
    relatedTo: "Northstar Logistics",
    priority: "Medium",
    dueDate: "2026-12-18",
    assignee: "Liam Carter",
    completed: false,
  },
  {
    id: "TS-504",
    title: "Archive unqualified cold-call notes",
    relatedTo: "Harbor Health",
    priority: "Low",
    dueDate: "2026-12-14",
    assignee: "Liam Carter",
    completed: true,
  },
];

export const DEMO_TEAM: TeamMemberRecord[] = [
  {
    id: "TM-601",
    name: "Maya Lin",
    role: "Senior Account Executive",
    email: "maya@yourbrand.example",
    assignedLeads: 24,
    openDeals: 8,
    winRate: "32% (Sample)",
    status: "Active",
  },
  {
    id: "TM-602",
    name: "Liam Carter",
    role: "Sales Development Rep",
    email: "liam@yourbrand.example",
    assignedLeads: 31,
    openDeals: 5,
    winRate: "24% (Sample)",
    status: "Active",
  },
  {
    id: "TM-603",
    name: "Sofia Patel",
    role: "Enterprise Account Lead",
    email: "sofia@yourbrand.example",
    assignedLeads: 18,
    openDeals: 6,
    winRate: "38% (Sample)",
    status: "Active",
  },
  {
    id: "TM-604",
    name: "Noah Kim",
    role: "CRM Operations Admin",
    email: "noah@yourbrand.example",
    assignedLeads: 6,
    openDeals: 1,
    winRate: "—",
    status: "Away",
  },
];

export const DEMO_INTEGRATIONS: IntegrationItem[] = [
  {
    id: "int-whatsapp",
    category: "WhatsApp",
    name: "WhatsApp Business Cloud API",
    description: "Connect your verified business number for two-way CRM messaging.",
    status: "Not Connected",
  },
  {
    id: "int-calling",
    category: "Calling Providers",
    name: "Cloud Voice & SIP Provider",
    description: "Enable click-to-call, call recording metadata, and disposition logs.",
    status: "Not Connected",
  },
  {
    id: "int-email",
    category: "Email Providers",
    name: "IMAP / SMTP & Workspace Sync",
    description: "Sync customer email threads and send templated follow-ups.",
    status: "Demo Mode",
  },
  {
    id: "int-ai",
    category: "AI Providers",
    name: "AI Assistant Engine",
    description: "Power thread summaries, smart reply suggestions, and lead scoring.",
    status: "Demo Mode",
  },
  {
    id: "int-api",
    category: "Custom APIs",
    name: "Webhooks & REST API",
    description: "Manage API keys and outbound event webhooks for external systems.",
    status: "Not Connected",
  },
];

export const DEMO_WORKFLOWS: AutomationWorkflow[] = [
  {
    id: "WF-01",
    name: "Auto-assign Website Leads",
    trigger: "When Lead Source = Website",
    action: "Assign round-robin to Sales Team & create follow-up task",
    enabled: true,
    runsDemo: 42,
  },
  {
    id: "WF-02",
    name: "Proposal Follow-up Reminder",
    trigger: "When Deal enters 'Proposal Sent' for 3 days",
    action: "Notify Deal Owner & schedule reminder task",
    enabled: true,
    runsDemo: 19,
  },
  {
    id: "WF-03",
    name: "WhatsApp Welcome Template",
    trigger: "When new lead submits WhatsApp opt-in",
    action: "Queue welcome template (Requires WhatsApp integration)",
    enabled: false,
    runsDemo: 0,
  },
];

export const OVERVIEW_MONTHLY_REVENUE = [
  { label: "Jul", value: 18 },
  { label: "Aug", value: 24 },
  { label: "Sep", value: 21 },
  { label: "Oct", value: 32 },
  { label: "Nov", value: 38 },
  { label: "Dec", value: 45 },
];

export const OVERVIEW_LEAD_SOURCES = [
  { label: "Website", value: 42 },
  { label: "WhatsApp", value: 28 },
  { label: "Referral", value: 18 },
  { label: "LinkedIn", value: 22 },
  { label: "Cold Call", value: 12 },
];

export const OVERVIEW_ACTIVITIES = [
  { id: "act-1", text: "Maya Lin moved 'Apex Agency Starter Plan' to Proposal Sent", time: "15m ago (Sample)" },
  { id: "act-2", text: "New lead Elena Rostova captured via WhatsApp demo", time: "1h ago (Sample)" },
  { id: "act-3", text: "Sofia Patel logged discovery call with CloudScale Systems", time: "3h ago (Sample)" },
  { id: "act-4", text: "Automation 'Auto-assign Website Leads' triggered", time: "5h ago (Sample)" },
];
