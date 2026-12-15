import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, SlidersHorizontal, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SERVICES_LIST } from "@/data/crm-data";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore ${SITE_CONFIG.brandName} CRM services and modular capabilities including WhatsApp, Cloud Calling, Email, AI, Automation, Analytics, and Custom APIs.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-slate-100 bg-slate-50/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Platform Services &amp; Capabilities
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Modular CRM capabilities tailored to your business
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Every organization works differently. With {SITE_CONFIG.brandName}, modules
            can be enabled or disabled based on your exact customer requirements—so your
            team stays focused and agile.
          </p>
        </div>
      </section>

      {/* Modular Enable/Disable Callout */}
      <section className="pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Enable or Disable Modules on Demand
                </h2>
                <p className="mt-1 text-sm text-slate-700">
                  Start with core CRM software and selectively activate WhatsApp, Cloud
                  Calling, AI Assistance, Workflow Automation, or Custom APIs as needed.
                </p>
              </div>
            </div>
            <Link
              href="/pricing"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              View Plans <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES_LIST.map((service) => (
              <div
                key={service.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
