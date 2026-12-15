import type { Metadata } from "next";
import Link from "next/link";
import { Check, Info, Minus } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { PRICING_PLANS } from "@/data/crm-data";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Explore ${SITE_CONFIG.brandName} CRM pricing tiers: Starter, Professional, and Enterprise with modular capabilities.`,
};

export default function PricingPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-slate-100 bg-slate-50/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Pricing Plans
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Simple, modular plans for every stage
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Choose a base plan and configure the modules your team needs. All pricing
            figures below are configurable placeholders prior to final commercial launch.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-900">
            <Info className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <span>
              Configurable placeholder pricing — no active billing or checkout in this phase.
            </span>
          </div>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col rounded-2xl border p-6 sm:p-8 ${
                  plan.highlighted
                    ? "border-indigo-600 bg-indigo-50/25 shadow-xl ring-1 ring-indigo-600"
                    : "border-slate-200 bg-white shadow-xs"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold text-slate-900">{plan.name}</h2>
                  {plan.highlighted && (
                    <span className="rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-semibold text-white">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-600">{plan.description}</p>

                <div className="mt-6 border-y border-slate-200/80 py-5">
                  <p className="text-3xl font-extrabold text-slate-900">
                    {plan.pricePlaceholder}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{plan.billingNote}</p>
                </div>

                {/* Plan Features */}
                <div className="mt-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Included Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Module Availability */}
                <div className="mt-8 flex-1">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Module Availability
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {plan.modules.map((mod) => (
                      <li
                        key={mod.name}
                        className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5 last:border-b-0"
                      >
                        <span className="text-slate-700">{mod.name}</span>
                        {mod.included === true ? (
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700">
                            <Check className="h-3.5 w-3.5" /> Included
                          </span>
                        ) : mod.included === false ? (
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs text-slate-400">
                            <Minus className="h-3.5 w-3.5" /> Not included
                          </span>
                        ) : (
                          <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                            {mod.included}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?subject=pricing-${plan.id}`}
                  className={`mt-8 inline-flex min-h-[48px] items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
                    plan.highlighted
                      ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700"
                      : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
