"use client";

import { useState } from "react";
import { Plug } from "lucide-react";
import {
  DEMO_INTEGRATIONS,
  type IntegrationItem,
} from "@/data/crm-dashboard-data";
import { PageHeader } from "@/components/crm/PageHeader";
import { StatusBadge } from "@/components/crm/StatusBadge";
import { Modal } from "@/components/crm/Modal";
import { FormField } from "@/components/crm/FormField";

export default function IntegrationsPage() {
  const [items, setItems] = useState<IntegrationItem[]>(DEMO_INTEGRATIONS);
  const [configuring, setConfiguring] = useState<IntegrationItem | null>(null);
  const [apiKeyPreview, setApiKeyPreview] = useState("");

  function handleSaveConfig(e: React.FormEvent) {
    e.preventDefault();
    if (!configuring) return;
    setItems((prev) =>
      prev.map((item) =>
        item.id === configuring.id ? { ...item, status: "Demo Mode" } : item
      )
    );
    setApiKeyPreview("");
    setConfiguring(null);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Integrations"
        description="Configure WhatsApp, Calling, Email, AI, and Custom API providers (UI-only preview; no live API connections)."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <Plug className="h-4 w-4" />
                </span>
                <StatusBadge label={item.status} />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {item.category}
              </p>
              <h2 className="mt-1 text-base font-bold text-slate-900">{item.name}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setConfiguring(item)}
                className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                {item.status === "Not Connected" ? "Connect / Configure" : "Configure (Demo)"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={Boolean(configuring)}
        onClose={() => setConfiguring(null)}
        title={`Configure ${configuring?.name ?? ""}`}
        description="UI configuration preview only. Credentials are not stored or transmitted."
      >
        <form onSubmit={handleSaveConfig} className="space-y-4">
          <FormField
            label="Provider Endpoint / Account ID (Placeholder)"
            htmlFor="int-endpoint"
            hint="No real API request is made in Phase 2."
          >
            <input
              id="int-endpoint"
              type="text"
              value={apiKeyPreview}
              onChange={(e) => setApiKeyPreview(e.target.value)}
              placeholder="demo-account-id-placeholder"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </FormField>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setConfiguring(null)}
              className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Save Demo State
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
