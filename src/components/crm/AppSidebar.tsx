"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Building2,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Contact,
  Kanban,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Plug,
  Settings,
  UserCheck,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const CRM_NAV_ITEMS = [
  { label: "Overview", href: "/app", icon: LayoutDashboard },
  { label: "Leads", href: "/app/leads", icon: Users },
  { label: "Contacts", href: "/app/contacts", icon: Contact },
  { label: "Companies", href: "/app/companies", icon: Building2 },
  { label: "Deals", href: "/app/deals", icon: Kanban },
  { label: "Tasks", href: "/app/tasks", icon: CheckSquare },
  { label: "Sales Team", href: "/app/team", icon: UserCheck },
  { label: "Reports", href: "/app/reports", icon: BarChart3 },
  { label: "Communication Inbox", href: "/app/inbox", icon: MessageSquare },
  { label: "Integrations", href: "/app/integrations", icon: Plug },
  { label: "Automation", href: "/app/automation", icon: Workflow },
  { label: "Settings", href: "/app/settings", icon: Settings },
];

interface AppSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AppSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: AppSidebarProps) {
  const pathname = usePathname();

  const navContent = (isMobile: boolean) => (
    <div className="flex h-full flex-col bg-white">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
        <Link
          href="/app"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 overflow-hidden text-slate-900"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </span>
          {(!collapsed || isMobile) && (
            <span className="truncate text-base font-bold tracking-tight">
              {SITE_CONFIG.brandName}
            </span>
          )}
        </Link>

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:inline-flex"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav aria-label="CRM Navigation" className="flex-1 space-y-1 overflow-y-auto p-3">
        {CRM_NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/app"
              ? pathname === "/app"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              title={collapsed && !isMobile ? item.label : undefined}
              className={`flex min-h-[40px] items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? "text-indigo-600" : "text-slate-500"
                }`}
                aria-hidden="true"
              />
              {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer Link to Public Site */}
      <div className="border-t border-slate-200 p-3">
        <Link
          href="/"
          onClick={onCloseMobile}
          className="flex min-h-[38px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        >
          {!collapsed || isMobile ? "← Public Website" : "←"}
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-slate-200 bg-white transition-all duration-200 lg:block ${
          collapsed ? "w-[72px]" : "w-64"
        }`}
      >
        {navContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-slate-200 bg-white shadow-xl">
            {navContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
