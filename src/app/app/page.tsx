import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  CheckSquare,
  DollarSign,
  Kanban,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  DEAL_STAGES,
  DEMO_DEALS,
  DEMO_LEADS,
  DEMO_TASKS,
  OVERVIEW_ACTIVITIES,
  OVERVIEW_LEAD_SOURCES,
  OVERVIEW_MONTHLY_REVENUE,
} from "@/data/crm-dashboard-data";
import { PageHeader } from "@/components/crm/PageHeader";
import { DashboardStatCard } from "@/components/crm/DashboardStatCard";
import { ChartCard } from "@/components/crm/ChartCard";
import { StatusBadge } from "@/components/crm/StatusBadge";

export default function CrmOverviewPage() {
  const activeDealsCount = DEMO_DEALS.filter((d) => d.stage !== "Closed Won").length;
  const totalRevenue = DEMO_DEALS.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="CRM Overview"
        description="Snapshot of your sales pipeline, leads, tasks, and revenue (Sample Demo Data)."
        actions={
          <Link
            href="/app/leads"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700"
          >
            Manage Leads
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          title="Total Leads"
          value={String(DEMO_LEADS.length)}
          subtitle="Sample active records"
          trend="+12% demo"
          icon={<Users className="h-4 w-4" />}
        />
        <DashboardStatCard
          title="Active Deals"
          value={String(activeDealsCount)}
          subtitle="Across 4 open stages"
          trend="Pipeline"
          icon={<Kanban className="h-4 w-4" />}
        />
        <DashboardStatCard
          title="Conversion Rate"
          value="28.4%"
          subtitle="Lead-to-qualified (Demo)"
          trend="+2.1%"
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <DashboardStatCard
          title="Total Revenue (Pipeline)"
          value={`$${totalRevenue.toLocaleString()}`}
          subtitle="Combined demo deal value"
          trend="Sample"
          icon={<DollarSign className="h-4 w-4" />}
        />
      </div>

      {/* Charts Row: Sales Performance + Lead Sources */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartCard
          title="Sales Performance (Monthly Pipeline)"
          subtitle="Sample monthly deal value in $k"
          data={OVERVIEW_MONTHLY_REVENUE}
          unitPrefix="$"
          unitSuffix="k"
          accentClass="bg-indigo-600"
        />
        <ChartCard
          title="Lead Sources"
          subtitle="Distribution across acquisition channels"
          data={OVERVIEW_LEAD_SOURCES}
          unitSuffix=" leads"
          accentClass="bg-emerald-600"
        />
      </div>

      {/* Sales Pipeline Summary + Recent Activities */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">Sales Pipeline</h2>
            <Link href="/app/deals" className="text-xs font-semibold text-indigo-600 hover:underline">
              Open Kanban Board →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {DEAL_STAGES.map((stage) => {
              const stageDeals = DEMO_DEALS.filter((d) => d.stage === stage);
              const stageSum = stageDeals.reduce((s, d) => s + d.value, 0);
              return (
                <div
                  key={stage}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-3"
                >
                  <p className="truncate text-[11px] font-medium text-slate-500">{stage}</p>
                  <p className="mt-1 text-base font-bold text-slate-900">
                    {stageDeals.length}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    ${stageSum.toLocaleString()}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-indigo-600" />
            <h2 className="text-sm font-semibold text-slate-900">Recent Activities</h2>
          </div>
          <ul className="mt-4 space-y-3 text-xs">
            {OVERVIEW_ACTIVITIES.map((act) => (
              <li
                key={act.id}
                className="flex flex-col gap-0.5 border-b border-slate-100 pb-2.5 last:border-b-0 last:pb-0"
              >
                <span className="text-slate-800">{act.text}</span>
                <span className="text-[11px] text-slate-400">{act.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent Leads + Upcoming Tasks */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">Recent Leads</h2>
            <Link href="/app/leads" className="text-xs font-semibold text-indigo-600 hover:underline">
              View All →
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-slate-100">
            {DEMO_LEADS.slice(0, 4).map((lead) => (
              <li key={lead.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">{lead.name}</p>
                  <p className="truncate text-xs text-slate-500">
                    {lead.company} • {lead.source}
                  </p>
                </div>
                <StatusBadge label={lead.status} />
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4 text-indigo-600" />
              <h2 className="text-sm font-semibold text-slate-900">Upcoming Tasks</h2>
            </div>
            <Link href="/app/tasks" className="text-xs font-semibold text-indigo-600 hover:underline">
              View All →
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-slate-100">
            {DEMO_TASKS.slice(0, 4).map((task) => (
              <li key={task.id} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p
                    className={`truncate text-sm font-medium ${
                      task.completed ? "text-slate-400 line-through" : "text-slate-900"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    Due {task.dueDate} • {task.assignee}
                  </p>
                </div>
                <StatusBadge label={task.priority} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
