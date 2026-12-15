import { DEMO_TEAM, type TeamMemberRecord } from "@/data/crm-dashboard-data";
import { PageHeader } from "@/components/crm/PageHeader";
import { DataTable, type DataTableColumn } from "@/components/crm/DataTable";
import { StatusBadge } from "@/components/crm/StatusBadge";

export default function TeamPage() {
  const columns: DataTableColumn<TeamMemberRecord>[] = [
    {
      key: "name",
      header: "Team Member",
      render: (r) => (
        <div>
          <p className="font-semibold text-slate-900">{r.name}</p>
          <p className="text-xs text-slate-500">{r.email}</p>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      render: (r) => <span className="text-slate-700">{r.role}</span>,
    },
    {
      key: "assignedLeads",
      header: "Assigned Leads",
      render: (r) => <span className="font-medium text-slate-900">{r.assignedLeads}</span>,
    },
    {
      key: "openDeals",
      header: "Open Deals",
      render: (r) => <span className="text-slate-700">{r.openDeals}</span>,
    },
    {
      key: "winRate",
      header: "Win Rate",
      render: (r) => <span className="text-slate-700">{r.winRate}</span>,
    },
    {
      key: "status",
      header: "Status",
      render: (r) => <StatusBadge label={r.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales Team"
        description="Team members, roles, assigned leads, and sample performance overview."
      />

      <DataTable
        columns={columns}
        data={DEMO_TEAM}
        keyExtractor={(r) => r.id}
      />
    </div>
  );
}
