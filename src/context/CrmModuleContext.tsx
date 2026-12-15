"use client";

import { createContext, useContext, useState } from "react";

export type ModuleStatus = "Enabled" | "Disabled" | "Not Connected";

export interface OptionalModuleConfig {
  id: string;
  name: string;
  description: string;
  status: ModuleStatus;
}

const INITIAL_MODULES: OptionalModuleConfig[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    description: "Two-way WhatsApp Business messaging inside contact timelines.",
    status: "Not Connected",
  },
  {
    id: "calling",
    name: "Calling",
    description: "Cloud click-to-call, call logging, and disposition tracking.",
    status: "Not Connected",
  },
  {
    id: "email",
    name: "Email",
    description: "Two-way inbox sync, templates, and deal-linked email threads.",
    status: "Enabled",
  },
  {
    id: "ai-assistant",
    name: "AI Assistant",
    description: "Thread summarization, reply drafts, and next-best action hints.",
    status: "Enabled",
  },
  {
    id: "automation",
    name: "Automation",
    description: "Trigger-based lead routing, reminders, and stage rules.",
    status: "Enabled",
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Conversion funnels, revenue forecasting, and activity reports.",
    status: "Enabled",
  },
  {
    id: "web-forms",
    name: "Web Forms",
    description: "Embeddable lead capture forms mapped directly to CRM fields.",
    status: "Disabled",
  },
  {
    id: "custom-apis",
    name: "Custom APIs",
    description: "REST API keys and webhooks for external ERP or billing sync.",
    status: "Not Connected",
  },
];

interface CrmModuleContextValue {
  modules: OptionalModuleConfig[];
  setModuleStatus: (id: string, status: ModuleStatus) => void;
  getModule: (id: string) => OptionalModuleConfig | undefined;
}

const CrmModuleContext = createContext<CrmModuleContextValue | null>(null);

export function CrmModuleProvider({ children }: { children: React.ReactNode }) {
  const [modules, setModules] = useState<OptionalModuleConfig[]>(INITIAL_MODULES);

  function setModuleStatus(id: string, status: ModuleStatus) {
    setModules((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status } : m))
    );
  }

  function getModule(id: string) {
    return modules.find((m) => m.id === id);
  }

  return (
    <CrmModuleContext.Provider value={{ modules, setModuleStatus, getModule }}>
      {children}
    </CrmModuleContext.Provider>
  );
}

export function useCrmModules() {
  const ctx = useContext(CrmModuleContext);
  if (!ctx) {
    throw new Error("useCrmModules must be used within CrmModuleProvider");
  }
  return ctx;
}
