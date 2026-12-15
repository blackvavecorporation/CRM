"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const LABELS: Record<string, string> = {
  app: "Overview",
  leads: "Leads",
  contacts: "Contacts",
  companies: "Companies",
  deals: "Deals",
  tasks: "Tasks",
  team: "Sales Team",
  reports: "Reports",
  inbox: "Communication Inbox",
  integrations: "Integrations",
  automation: "Automation",
  settings: "Settings",
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm">
      {segments.map((seg, idx) => {
        const href = "/" + segments.slice(0, idx + 1).join("/");
        const label = LABELS[seg] ?? seg;
        const isLast = idx === segments.length - 1;
        return (
          <span key={href} className="inline-flex items-center gap-1.5">
            {idx > 0 && (
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            )}
            {isLast ? (
              <span className="font-semibold text-slate-900">{label}</span>
            ) : (
              <Link
                href={href}
                className="text-slate-500 transition-colors hover:text-indigo-600"
              >
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
