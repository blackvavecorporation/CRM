"use client";

import { useState } from "react";
import { CrmModuleProvider } from "@/context/CrmModuleContext";
import { AppSidebar } from "@/components/crm/AppSidebar";
import { AppHeader } from "@/components/crm/AppHeader";

export default function CrmAppLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <CrmModuleProvider>
      <div className="flex min-h-screen bg-slate-50 text-slate-900">
        <AppSidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((c) => !c)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <AppHeader onOpenMobileMenu={() => setMobileOpen(true)} />
          <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-6">{children}</div>
          </main>
        </div>
      </div>
    </CrmModuleProvider>
  );
}
