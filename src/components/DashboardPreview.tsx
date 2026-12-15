import {
  BarChart3,
  CheckCircle2,
  Mail,
  MessageSquare,
  PhoneCall,
  Sparkles,
  Users,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function DashboardPreview() {
  return (
    <div className="mx-auto mt-12 max-w-5xl rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-slate-200/60 sm:p-3">
      {/* Window Chrome */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="truncate px-2 text-xs font-medium text-slate-500">
            {SITE_CONFIG.brandName} CRM — Pipeline &amp; Omnichannel Preview
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700">
            <Sparkles className="h-3 w-3" /> AI Ready
          </span>
        </div>

        {/* Dashboard Body */}
        <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-12">
          {/* Left KPI + Pipeline Column */}
          <div className="space-y-4 lg:col-span-8">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Active Leads</span>
                  <Users className="h-3.5 w-3.5 text-indigo-600" />
                </div>
                <p className="mt-1.5 text-lg font-bold text-slate-900">128</p>
                <p className="text-[11px] text-emerald-600">Sample pipeline metric</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Open Deals</span>
                  <BarChart3 className="h-3.5 w-3.5 text-indigo-600" />
                </div>
                <p className="mt-1.5 text-lg font-bold text-slate-900">42</p>
                <p className="text-[11px] text-slate-500">Across 4 stages</p>
              </div>
              <div className="col-span-2 rounded-lg border border-slate-200 bg-white p-3 sm:col-span-1">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Automations</span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                </div>
                <p className="mt-1.5 text-lg font-bold text-slate-900">Active</p>
                <p className="text-[11px] text-slate-500">Lead routing &amp; alerts</p>
              </div>
            </div>

            {/* Mini Kanban Preview */}
            <div className="rounded-lg border border-slate-200 bg-white p-3.5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  Sales Pipeline Stages (Preview)
                </span>
                <span className="text-[11px] text-slate-400">Sample Layout</span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { stage: "New Lead", deal: "Acme Retail", tag: "WhatsApp", color: "bg-sky-50 text-sky-700" },
                  { stage: "Qualified", deal: "Northstar Co.", tag: "Call Logged", color: "bg-amber-50 text-amber-700" },
                  { stage: "Proposal", deal: "Apex Studio", tag: "Email Sent", color: "bg-emerald-50 text-emerald-700" },
                ].map((card) => (
                  <div
                    key={card.stage}
                    className="rounded-md border border-slate-100 bg-slate-50/80 p-2.5"
                  >
                    <p className="text-[11px] font-medium text-slate-500">{card.stage}</p>
                    <p className="mt-1 text-xs font-semibold text-slate-900">{card.deal}</p>
                    <span
                      className={`mt-2 inline-block rounded px-1.5 py-0.5 text-[10px] font-medium ${card.color}`}
                    >
                      {card.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Omnichannel + AI Column */}
          <div className="space-y-3 lg:col-span-4">
            <div className="rounded-lg border border-slate-200 bg-white p-3.5">
              <p className="text-xs font-semibold text-slate-800">Unified Channels</p>
              <ul className="mt-2.5 space-y-2 text-xs">
                <li className="flex items-center gap-2 rounded-md bg-slate-50 p-2 text-slate-700">
                  <MessageSquare className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span className="truncate">WhatsApp thread synced</span>
                </li>
                <li className="flex items-center gap-2 rounded-md bg-slate-50 p-2 text-slate-700">
                  <PhoneCall className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                  <span className="truncate">Cloud call logged (04:12)</span>
                </li>
                <li className="flex items-center gap-2 rounded-md bg-slate-50 p-2 text-slate-700">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                  <span className="truncate">Follow-up email delivered</span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-indigo-100 bg-indigo-50/60 p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-900">
                <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                <span>AI Assistant Summary</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-indigo-800/90">
                Prospect requested modular WhatsApp + Pipeline onboarding. Suggested next step: schedule product demo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
