"use client";

import { BarChart3, CheckCircle2, DollarSign, TrendingUp } from "lucide-react";
import {
  OVERVIEW_LEAD_SOURCES,
  OVERVIEW_MONTHLY_REVENUE,
} from "@/data/crm-dashboard-data";
import { useCrmModules } from "@/context/CrmModuleContext";
import { PageHeader } from "@/components/crm/PageHeader";
import { DashboardStatCard } from "@/components/crm/DashboardStatCard";
import { ChartCard } from "@/components/crm/ChartCard";
import { StatusBadge } from "@/components/crm/StatusBadge";

export default function ReportsPage() {
  const { getModule } = useCrmModules();
  const analyticsMod = getModule("analytics");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Analytics"
        description="Sales performance, lead conversion, revenue overview, and activity metrics (Sample Data)."
        actions={
          analyticsMod ? <StatusBadge label={`Analytics: ${analyticsMod.status}`} /> : undefined
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          title="Pipeline Revenue"
          value="$55,900"
          subtitle="Total active demo deals"
          icon={<DollarSign className="h-4 w-4" />}
        />
        <DashboardStatCard
          title="Lead Conversion"
          value="28.4%"
          subtitle="Qualified / total leads"
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <DashboardStatCard
          title="Completed Tasks"
          value="76%"
          subtitle="Sample weekly completion"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />
        <DashboardStatCard
          title="Avg. Deal Size"
          value="$11,180"
          subtitle="Across 5 demo deals"
          icon={<BarChart3 className="h-4 w-4" />}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartCard
          title="Revenue Overview (Monthly)"
          subtitle="Sample closed & projected pipeline ($k)"
          data={OVERVIEW_MONTHLY_REVENUE}
          unitPrefix="$"
          unitSuffix="k"
          accentClass="bg-indigo-600"
        />
        <ChartCard
          title="Lead Conversion by Source"
          subtitle="Sample lead volume by acquisition channel"
          data={OVERVIEW_LEAD_SOURCES}
          unitSuffix=" leads"
          accentClass="bg-emerald-600"
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="text-sm font-semibold text-slate-900">Activity Summary (Demo)</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Emails Logged</p>
            <p className="mt-1 text-xl font-bold text-slate-900">142</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Calls Logged</p>
            <p className="mt-1 text-xl font-bold text-slate-900">38</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-xs text-slate-500">WhatsApp Threads</p>
            <p className="mt-1 text-xl font-bold text-slate-900">27</p>
          </div>
        </div>
      </div>
    </div>
  );
}
