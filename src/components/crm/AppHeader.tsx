"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, HelpCircle, Menu, Search, User } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";

interface AppHeaderProps {
  onOpenMobileMenu: () => void;
}

export function AppHeader({ onOpenMobileMenu }: AppHeaderProps) {
  const [globalQuery, setGlobalQuery] = useState("");
  const [showNotifs, setShowNotifs] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
      {/* Left: Mobile Drawer Trigger + Breadcrumbs */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="truncate">
          <Breadcrumbs />
        </div>
      </div>

      {/* Center/Right: Global Search + Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative hidden md:block md:w-64 lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={globalQuery}
            onChange={(e) => setGlobalQuery(e.target.value)}
            placeholder="Search leads, deals, contacts..."
            aria-label="Global CRM search"
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:bg-white focus:outline-none"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifs((v) => !v);
              setShowHelp(false);
              setShowProfile(false);
            }}
            aria-label="Notifications"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-indigo-600" />
          </button>
          {showNotifs && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
              <p className="text-xs font-semibold text-slate-900">
                Notifications (Demo)
              </p>
              <ul className="mt-2 space-y-2 text-xs text-slate-600">
                <li className="rounded-lg bg-slate-50 p-2">
                  Sample reminder: Follow up with Apex Design Studio
                </li>
                <li className="rounded-lg bg-slate-50 p-2">
                  WhatsApp integration is currently Not Connected
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Help */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowHelp((v) => !v);
              setShowNotifs(false);
              setShowProfile(false);
            }}
            aria-label="Help"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <HelpCircle className="h-4 w-4" />
          </button>
          {showHelp && (
            <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
              <p className="text-xs font-semibold text-slate-900">Phase 2 UI Preview</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                All data shown is sample/demo data. Optional modules can be toggled in{" "}
                <Link href="/app/settings" className="font-medium text-indigo-600 underline">
                  Settings
                </Link>
                .
              </p>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfile((v) => !v);
              setShowNotifs(false);
              setShowHelp(false);
            }}
            aria-label="User profile menu"
            className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-800 hover:bg-slate-100"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white">
              <User className="h-3.5 w-3.5" />
            </span>
            <span className="hidden sm:inline">Demo Admin</span>
          </button>
          {showProfile && (
            <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg text-xs">
              <div className="border-b border-slate-100 px-2.5 py-2">
                <p className="font-semibold text-slate-900">Demo Admin</p>
                <p className="text-slate-500">admin@yourbrand.example</p>
              </div>
              <Link
                href="/app/settings"
                onClick={() => setShowProfile(false)}
                className="mt-1 block rounded-lg px-2.5 py-2 text-slate-700 hover:bg-slate-100"
              >
                Workspace Settings
              </Link>
              <Link
                href="/"
                onClick={() => setShowProfile(false)}
                className="block rounded-lg px-2.5 py-2 text-slate-700 hover:bg-slate-100"
              >
                Exit to Marketing Site
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
