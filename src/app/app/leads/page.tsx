"use client";

import { useState, FormEvent } from "react";
import { Plus } from "lucide-react";
import { DEMO_LEADS, type LeadRecord } from "@/data/crm-dashboard-data";
import { PageHeader } from "@/components/crm/PageHeader";
import { SearchBar } from "@/components/crm/SearchBar";
import { FilterDropdown } from "@/components/crm/FilterDropdown";
import { DataTable, type DataTableColumn } from "@/components/crm/DataTable";
import { StatusBadge } from "@/components/crm/StatusBadge";
import { Modal } from "@/components/crm/Modal";
import { FormField } from "@/components/crm/FormField";

export default function LeadsPage() {
  const [leads, setLeads] = useState<LeadRecord[]>(DEMO_LEADS);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const [newName, setNewName] = useState("");
  const [newCompany, setNewCompany] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newSource, setNewSource] = useState<LeadRecord["source"]>("Website");

  const filtered = leads.filter((lead) => {
    const matchesQuery =
      lead.name.toLowerCase().includes(query.toLowerCase()) ||
      lead.company.toLowerCase().includes(query.toLowerCase()) ||
      lead.email.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === "All" || lead.status === statusFilter;
    const matchesSource = sourceFilter === "All" || lead.source === sourceFilter;
    return matchesQuery && matchesStatus && matchesSource;
  });

  function handleAddLead(e: FormEvent) {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;
    const created: LeadRecord = {
      id: `LD-${100 + leads.length + 1}`,
      name: newName.trim(),
      company: newCompany.trim() || "Unassigned Company",
      email: newEmail.trim(),
      phone: newPhone.trim() || "—",
      status: "New",
      source: newSource,
      assignee: "Maya Lin",
      value: "$5,000",
      createdAt: "2026-12-15",
    };
    setLeads((prev) => [created, ...prev]);
    setNewName("");
    setNewCompany("");
    setNewEmail("");
    setNewPhone("");
    setAddOpen(false);
  }

  const columns: DataTableColumn<LeadRecord>[] = [
    {
      key: "name",
      header: "Lead",
      render: (r) => (
        <div>
          <p className="font-semibold text-slate-900">{r.name}</p>
          <p className="text-xs text-slate-500">{r.company}</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (r) => <StatusBadge label={r.status} />,
    },
    {
      key: "source",
      header: "Source",
      render: (r) => <span className="text-slate-700">{r.source}</span>,
    },
    {
      key: "assignee",
      header: "Assigned Rep",
      render: (r) => <span className="text-slate-700">{r.assignee}</span>,
    },
    {
      key: "value",
      header: "Est. Value",
      render: (r) => <span className="font-medium text-slate-900">{r.value}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leads"
        description="Track, filter, and inspect incoming leads (local demo state only)."
        actions={
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            Add Lead
          </button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search name, company, email..."
          ariaLabel="Search leads"
        />
        <div className="flex flex-wrap items-center gap-2.5">
          <FilterDropdown
            label="Status"
            value={statusFilter}
            options={["All", "New", "Contacted", "Qualified", "Proposal", "Unqualified"]}
            onChange={setStatusFilter}
          />
          <FilterDropdown
            label="Source"
            value={sourceFilter}
            options={["All", "Website", "WhatsApp", "Referral", "LinkedIn", "Cold Call"]}
            onChange={setSourceFilter}
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(r) => r.id}
        onRowClick={(r) => setSelectedLead(r)}
      />

      {/* Lead Details Modal */}
      <Modal
        open={Boolean(selectedLead)}
        onClose={() => setSelectedLead(null)}
        title={selectedLead?.name ?? ""}
        description={selectedLead ? `${selectedLead.id} • ${selectedLead.company}` : undefined}
      >
        {selectedLead && (
          <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-slate-500">Status</dt>
              <dd className="mt-1">
                <StatusBadge label={selectedLead.status} />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Source</dt>
              <dd className="mt-1 font-medium text-slate-900">{selectedLead.source}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Email</dt>
              <dd className="mt-1 text-slate-800">{selectedLead.email}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Phone</dt>
              <dd className="mt-1 text-slate-800">{selectedLead.phone}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Assigned Sales Rep</dt>
              <dd className="mt-1 text-slate-800">{selectedLead.assignee}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Estimated Value</dt>
              <dd className="mt-1 font-semibold text-slate-900">{selectedLead.value}</dd>
            </div>
          </dl>
        )}
      </Modal>

      {/* Add Lead Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add New Lead (Demo)"
        description="Adds a sample lead to local UI state only."
      >
        <form onSubmit={handleAddLead} className="space-y-4">
          <FormField label="Full Name" htmlFor="lead-name" required>
            <input
              id="lead-name"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Alex Rivera"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </FormField>
          <FormField label="Company" htmlFor="lead-company">
            <input
              id="lead-company"
              value={newCompany}
              onChange={(e) => setNewCompany(e.target.value)}
              placeholder="Rivera Tech"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </FormField>
          <FormField label="Email" htmlFor="lead-email" required>
            <input
              id="lead-email"
              type="email"
              required
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="alex@riveratech.example"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </FormField>
          <FormField label="Phone" htmlFor="lead-phone">
            <input
              id="lead-phone"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
              placeholder="+1 (555) 010-9988"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </FormField>
          <FormField label="Source" htmlFor="lead-source">
            <select
              id="lead-source"
              value={newSource}
              onChange={(e) => setNewSource(e.target.value as LeadRecord["source"])}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="Website">Website</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="Referral">Referral</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Cold Call">Cold Call</option>
            </select>
          </FormField>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Save Lead
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
