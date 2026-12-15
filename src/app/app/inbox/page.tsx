"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, Mail, MessageSquare, PhoneCall } from "lucide-react";
import { useCrmModules } from "@/context/CrmModuleContext";
import { PageHeader } from "@/components/crm/PageHeader";
import { StatusBadge } from "@/components/crm/StatusBadge";

type ChannelTab = "whatsapp" | "email" | "calling";

export default function InboxPage() {
  const [activeTab, setActiveTab] = useState<ChannelTab>("whatsapp");
  const { getModule } = useCrmModules();

  const whatsappMod = getModule("whatsapp");
  const emailMod = getModule("email");
  const callingMod = getModule("calling");

  const tabs: { id: ChannelTab; label: string; icon: React.ComponentType<{ className?: string }>; status: string }[] = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      icon: MessageSquare,
      status: whatsappMod?.status ?? "Not Connected",
    },
    {
      id: "email",
      label: "Email",
      icon: Mail,
      status: emailMod?.status ?? "Enabled",
    },
    {
      id: "calling",
      label: "Calling",
      icon: PhoneCall,
      status: callingMod?.status ?? "Not Connected",
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab)!;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Communication Inbox"
        description="Unified workspace for WhatsApp, Email, and Cloud Calling. Integrations remain in demo/unconnected state until configured."
        actions={
          <Link
            href="/app/integrations"
            className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Configure Integrations
          </Link>
        }
      />

      {/* Channel Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  isActive ? "bg-indigo-500 text-white" : "bg-slate-100 text-slate-600"
                }`}
              >
                {tab.status}
              </span>
            </button>
          );
        })}
      </div>

      {/* Banner when Not Connected / Disabled */}
      {currentTab.status !== "Enabled" && (
        <div className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold">
                {currentTab.label} Integration: {currentTab.status}
              </p>
              <p className="mt-0.5 text-xs text-amber-800">
                Sample preview threads are shown below. Connect a provider in Integrations
                once backend APIs are enabled.
              </p>
            </div>
          </div>
          <Link
            href="/app/integrations"
            className="inline-flex min-h-[36px] shrink-0 items-center justify-center rounded-lg bg-amber-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-800"
          >
            Open Integrations
          </Link>
        </div>
      )}

      {/* Demo Thread Layout */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {currentTab.label} Threads (Demo)
            </h2>
            <StatusBadge label={currentTab.status} />
          </div>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              { name: "Elena Rostova", preview: "Interested in modular WhatsApp + Pipeline", time: "10:15 AM" },
              { name: "Aarav Mehta", preview: "Can we review starter pricing?", time: "Yesterday" },
              { name: "Marcus Vance", preview: "Received the proposal deck", time: "Dec 12" },
            ].map((thread, idx) => (
              <li
                key={thread.name}
                className={`rounded-lg border p-3 ${
                  idx === 0
                    ? "border-indigo-200 bg-indigo-50/50"
                    : "border-slate-100 bg-slate-50/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-900">{thread.name}</p>
                  <span className="text-[11px] text-slate-400">{thread.time}</span>
                </div>
                <p className="mt-1 truncate text-xs text-slate-600">{thread.preview}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 lg:col-span-8">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Elena Rostova</h3>
                <p className="text-xs text-slate-500">
                  Northstar Logistics • Sample {currentTab.label} Conversation
                </p>
              </div>
              <StatusBadge label="Demo Preview" variant="neutral" />
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="max-w-md rounded-xl bg-slate-100 p-3 text-slate-800">
                <p>Hi team, we want to evaluate {currentTab.label} inside the CRM.</p>
                <span className="mt-1 block text-[10px] text-slate-500">10:12 AM (Sample)</span>
              </div>
              <div className="ml-auto max-w-md rounded-xl bg-indigo-600 p-3 text-white">
                <p>Happy to help! You can enable or disable channels per team requirement.</p>
                <span className="mt-1 block text-[10px] text-indigo-200">10:15 AM (Sample)</span>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4">
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                disabled
                placeholder={`Reply via ${currentTab.label} (Disabled in UI-only phase)...`}
                className="h-10 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-500"
              />
              <button
                type="button"
                disabled
                className="min-h-[40px] rounded-lg bg-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 cursor-not-allowed"
              >
                Send (Demo)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
