"use client";

import { useState } from "react";
import { SITE_CONFIG } from "@/config/site";
import { useCrmModules, type ModuleStatus } from "@/context/CrmModuleContext";
import { PageHeader } from "@/components/crm/PageHeader";
import { StatusBadge } from "@/components/crm/StatusBadge";
import { FormField } from "@/components/crm/FormField";

export default function SettingsPage() {
  const { modules, setModuleStatus } = useCrmModules();
  const [workspaceName, setWorkspaceName] = useState(`${SITE_CONFIG.brandName} Demo Workspace`);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [savedBanner, setSavedBanner] = useState(false);

  function handleSaveGeneral(e: React.FormEvent) {
    e.preventDefault();
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        description="Manage general workspace settings, profile, notifications, and modular CRM capabilities."
      />

      {/* General & Profile */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSaveGeneral}
          className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
        >
          <h2 className="text-base font-bold text-slate-900">General Settings</h2>
          <FormField label="Workspace Name" htmlFor="ws-name">
            <input
              id="ws-name"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </FormField>
          <FormField label="Default Currency" htmlFor="ws-currency">
            <select
              id="ws-currency"
              defaultValue="USD"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="INR">INR (₹)</option>
            </select>
          </FormField>
          <div className="flex items-center justify-between pt-2">
            {savedBanner ? (
              <span className="text-xs font-medium text-emerald-700">
                Saved to local UI state
              </span>
            ) : (
              <span className="text-xs text-slate-400">Local UI state only</span>
            )}
            <button
              type="submit"
              className="min-h-[40px] rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Save Changes
            </button>
          </div>
        </form>

        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div>
            <h2 className="text-base font-bold text-slate-900">Profile &amp; Team</h2>
            <p className="mt-1 text-xs text-slate-500">
              Demo Admin • admin@yourbrand.example (Auth not connected in Phase 2)
            </p>
          </div>
          <div className="border-t border-slate-100 pt-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Notification Preferences
            </h3>
            <label className="mt-3 flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 text-sm">
              <span className="text-slate-700">Daily pipeline digest (Demo)</span>
              <input
                type="checkbox"
                checked={emailNotifs}
                onChange={(e) => setEmailNotifs(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Modular SaaS Module Preferences */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-1 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Modular SaaS Capabilities
            </h2>
            <p className="text-xs text-slate-500">
              CRM Core (Leads, Contacts, Companies, Deals, Tasks) is always active. Toggle
              optional modules below.
            </p>
          </div>
          <StatusBadge label="CRM Core: Always Enabled" variant="success" />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900">{mod.name}</p>
                  <StatusBadge label={mod.status} />
                </div>
                <p className="mt-1 text-xs text-slate-500">{mod.description}</p>
              </div>
              <select
                aria-label={`Status for ${mod.name}`}
                value={mod.status}
                onChange={(e) =>
                  setModuleStatus(mod.id, e.target.value as ModuleStatus)
                }
                className="h-9 shrink-0 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-800"
              >
                <option value="Enabled">Enabled</option>
                <option value="Disabled">Disabled</option>
                <option value="Not Connected">Not Connected</option>
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
