"use client";

import { useState } from "react";
import { Plus, Workflow } from "lucide-react";
import {
  DEMO_WORKFLOWS,
  type AutomationWorkflow,
} from "@/data/crm-dashboard-data";
import { PageHeader } from "@/components/crm/PageHeader";
import { StatusBadge } from "@/components/crm/StatusBadge";
import { Modal } from "@/components/crm/Modal";
import { FormField } from "@/components/crm/FormField";

export default function AutomationPage() {
  const [workflows, setWorkflows] = useState<AutomationWorkflow[]>(DEMO_WORKFLOWS);
  const [builderOpen, setBuilderOpen] = useState(false);
  const [name, setName] = useState("");
  const [trigger, setTrigger] = useState("When new lead is created");
  const [action, setAction] = useState("Assign to Sales Team & create task");

  function toggleWorkflow(id: string) {
    setWorkflows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, enabled: !w.enabled } : w))
    );
  }

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setWorkflows((prev) => [
      {
        id: `WF-0${prev.length + 1}`,
        name: name.trim(),
        trigger,
        action,
        enabled: true,
        runsDemo: 0,
      },
      ...prev,
    ]);
    setName("");
    setBuilderOpen(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workflow Automation"
        description="Automate lead assignment, reminders, and stage rules using local state controls."
        actions={
          <button
            type="button"
            onClick={() => setBuilderOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            New Workflow
          </button>
        }
      />

      <div className="space-y-4">
        {workflows.map((wf) => (
          <div
            key={wf.id}
            className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Workflow className="h-4 w-4" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-bold text-slate-900">{wf.name}</h2>
                  <StatusBadge label={wf.enabled ? "Enabled" : "Disabled"} />
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Trigger:</span> {wf.trigger}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Action:</span> {wf.action}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3 sm:border-t-0 sm:pt-0">
              <span className="text-xs text-slate-500">{wf.runsDemo} demo runs</span>
              <button
                type="button"
                role="switch"
                aria-checked={wf.enabled}
                onClick={() => toggleWorkflow(wf.id)}
                className={`inline-flex min-h-[36px] items-center rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  wf.enabled
                    ? "bg-slate-900 text-white hover:bg-slate-800"
                    : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {wf.enabled ? "Disable" : "Enable"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={builderOpen}
        onClose={() => setBuilderOpen(false)}
        title="Trigger & Action Builder (Demo)"
        description="Creates a workflow rule in local UI state only."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <FormField label="Workflow Name" htmlFor="wf-name" required>
            <input
              id="wf-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VIP Lead Alert"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </FormField>
          <FormField label="Trigger" htmlFor="wf-trigger">
            <select
              id="wf-trigger"
              value={trigger}
              onChange={(e) => setTrigger(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="When new lead is created">When new lead is created</option>
              <option value="When Deal moves to Qualified">When Deal moves to Qualified</option>
              <option value="When Task becomes overdue">When Task becomes overdue</option>
            </select>
          </FormField>
          <FormField label="Action" htmlFor="wf-action">
            <select
              id="wf-action"
              value={action}
              onChange={(e) => setAction(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="Assign to Sales Team & create task">Assign to Sales Team &amp; create task</option>
              <option value="Send Email Template (Demo)">Send Email Template (Demo)</option>
              <option value="Trigger Webhook (Requires Custom API)">Trigger Webhook (Requires Custom API)</option>
            </select>
          </FormField>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setBuilderOpen(false)}
              className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Create Workflow
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
