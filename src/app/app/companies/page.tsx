"use client";

import { useState } from "react";
import { Building2 } from "lucide-react";
import { DEMO_COMPANIES, type CompanyRecord } from "@/data/crm-dashboard-data";
import { PageHeader } from "@/components/crm/PageHeader";
import { SearchBar } from "@/components/crm/SearchBar";
import { DataTable, type DataTableColumn } from "@/components/crm/DataTable";
import { Modal } from "@/components/crm/Modal";

export default function CompaniesPage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<CompanyRecord | null>(null);

  const filtered = DEMO_COMPANIES.filter(
    (co) =>
      co.name.toLowerCase().includes(query.toLowerCase()) ||
      co.industry.toLowerCase().includes(query.toLowerCase()) ||
      co.location.toLowerCase().includes(query.toLowerCase())
  );

  const columns: DataTableColumn<CompanyRecord>[] = [
    {
      key: "name",
      header: "Company",
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Building2 className="h-4 w-4" />
          </span>
          <div>
            <p className="font-semibold text-slate-900">{r.name}</p>
            <p className="text-xs text-slate-500">{r.location}</p>
          </div>
        </div>
      ),
    },
    {
      key: "industry",
      header: "Industry",
      render: (r) => <span className="text-slate-700">{r.industry}</span>,
    },
    {
      key: "primaryContact",
      header: "Primary Contact",
      render: (r) => (
        <div>
          <p className="text-slate-800">{r.primaryContact}</p>
          <p className="text-xs text-slate-500">{r.email}</p>
        </div>
      ),
    },
    {
      key: "openDeals",
      header: "Open Deals",
      render: (r) => (
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-800">
          {r.openDeals}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Companies"
        description="Account directory with industry, primary contact, and open deal counts."
      />

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search companies or industry..."
        ariaLabel="Search companies"
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(r) => r.id}
        onRowClick={(r) => setSelected(r)}
      />

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ""}
        description={selected?.industry}
      >
        {selected && (
          <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-slate-500">Company Size</dt>
              <dd className="mt-1 text-slate-900">{selected.size}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Location</dt>
              <dd className="mt-1 text-slate-900">{selected.location}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Primary Contact</dt>
              <dd className="mt-1 text-slate-900">{selected.primaryContact}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Phone</dt>
              <dd className="mt-1 text-slate-900">{selected.phone}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-medium text-slate-500">Email</dt>
              <dd className="mt-1 text-slate-900">{selected.email}</dd>
            </div>
          </dl>
        )}
      </Modal>
    </div>
  );
}
