"use client";

import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { DEMO_CONTACTS, type ContactRecord } from "@/data/crm-dashboard-data";
import { PageHeader } from "@/components/crm/PageHeader";
import { SearchBar } from "@/components/crm/SearchBar";
import { FilterDropdown } from "@/components/crm/FilterDropdown";
import { DataTable, type DataTableColumn } from "@/components/crm/DataTable";
import { StatusBadge } from "@/components/crm/StatusBadge";
import { Modal } from "@/components/crm/Modal";

export default function ContactsPage() {
  const [query, setQuery] = useState("");
  const [channelFilter, setChannelFilter] = useState("All");
  const [selected, setSelected] = useState<ContactRecord | null>(null);

  const filtered = DEMO_CONTACTS.filter((c) => {
    const matchesQuery =
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.company.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase());
    const matchesChannel = channelFilter === "All" || c.channel === channelFilter;
    return matchesQuery && matchesChannel;
  });

  const columns: DataTableColumn<ContactRecord>[] = [
    {
      key: "name",
      header: "Contact",
      render: (r) => (
        <div>
          <p className="font-semibold text-slate-900">{r.name}</p>
          <p className="text-xs text-slate-500">
            {r.title} • {r.company}
          </p>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (r) => (
        <span className="inline-flex items-center gap-1.5 text-slate-700">
          <Mail className="h-3.5 w-3.5 text-slate-400" /> {r.email}
        </span>
      ),
    },
    {
      key: "phone",
      header: "Phone",
      render: (r) => (
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-slate-700">
          <Phone className="h-3.5 w-3.5 text-slate-400" /> {r.phone}
        </span>
      ),
    },
    {
      key: "channel",
      header: "Preferred Channel",
      render: (r) => <span className="text-slate-700">{r.channel}</span>,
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
        title="Contacts"
        description="Unified customer directory with email, phone, and preferred channel."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search contacts..."
          ariaLabel="Search contacts"
        />
        <FilterDropdown
          label="Channel"
          value={channelFilter}
          options={["All", "Email", "WhatsApp", "Phone"]}
          onChange={setChannelFilter}
        />
      </div>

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
        description={selected ? `${selected.title} at ${selected.company}` : undefined}
      >
        {selected && (
          <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-slate-500">Email</dt>
              <dd className="mt-1 text-slate-900">{selected.email}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Phone</dt>
              <dd className="mt-1 text-slate-900">{selected.phone}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Preferred Channel</dt>
              <dd className="mt-1 text-slate-900">{selected.channel}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Status</dt>
              <dd className="mt-1">
                <StatusBadge label={selected.status} />
              </dd>
            </div>
          </dl>
        )}
      </Modal>
    </div>
  );
}
