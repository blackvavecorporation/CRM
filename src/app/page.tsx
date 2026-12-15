import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  Code2,
  Contact,
  Kanban,
  Mail,
  MessageSquare,
  PhoneCall,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  CRM_MODULES,
  FAQS,
  HOW_IT_WORKS,
  KEY_FEATURES,
  PRICING_PLANS,
  SAMPLE_TESTIMONIALS,
  WHY_CHOOSE_US,
  type CrmModule,
} from "@/data/crm-data";
import { DashboardPreview } from "@/components/DashboardPreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.brandName} | Modular SaaS CRM Platform`,
  description: SITE_CONFIG.description,
};

const MODULE_ICONS: Record<CrmModule["iconName"], React.ComponentType<{ className?: string }>> = {
  Users,
  Contact,
  Kanban,
  MessageSquare,
  PhoneCall,
  Mail,
  Sparkles,
  Workflow,
  BarChart3,
  Code2,
};

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-indigo-50/60 via-white to-white pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              Modular SaaS CRM Platform
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Close more deals with one{" "}
              <span className="text-indigo-600">unified, modular CRM</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg lg:text-xl">
              {SITE_CONFIG.brandName} brings together lead management, sales pipelines,
              WhatsApp, cloud calling, email, AI assistance, and workflow automation—so
              your team only enables what it actually needs.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href="/get-started"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700"
              >
                Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact?subject=demo"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:bg-slate-50"
              >
                Book a Demo
              </Link>
            </div>
          </div>

          {/* CRM Dashboard Mockup */}
          <DashboardPreview />
        </div>
      </section>

      {/* Key Features */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Key Features"
            title="Designed for clarity, speed, and flexibility"
            description="Every workflow in YourBrand is crafted to reduce friction across sales, support, and operations."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {KEY_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-600">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CRM Modules Overview */}
      <section id="modules" className="border-t border-slate-100 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="CRM Modules"
            title="10 core modules—enable what fits your workflow"
            description="Start with essential lead and pipeline tracking, and turn on omnichannel communication, AI, or custom APIs anytime."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {CRM_MODULES.map((mod) => {
              const Icon = MODULE_ICONS[mod.iconName];
              return (
                <div
                  key={mod.id}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {mod.badge && (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                        {mod.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {mod.shortDescription}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Explore all services &amp; modular capabilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                align="left"
                eyebrow="Why Choose Us"
                title={`Built around how modern teams actually sell`}
                description="Traditional CRMs force teams into rigid, cluttered workflows. YourBrand adapts to your sales motion with clean UX and modular power."
              />
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Read about our approach <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-slate-100 bg-slate-900 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              How It Works
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              From setup to automated growth in three steps
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-800 bg-slate-800/50 p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/20 text-sm font-bold text-indigo-300">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Pricing Preview"
            title="Flexible plans built to scale with your team"
            description="Placeholder pricing structure shown below. Final pricing will be announced at launch."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col rounded-2xl border p-6 sm:p-8 ${
                  plan.highlighted
                    ? "border-indigo-600 bg-indigo-50/30 shadow-lg ring-1 ring-indigo-600"
                    : "border-slate-200 bg-white shadow-xs"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className="rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-semibold text-white">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
                <p className="mt-5 text-2xl font-extrabold text-slate-900">
                  {plan.pricePlaceholder}
                </p>
                <p className="mt-1 text-xs text-slate-500">{plan.billingNote}</p>
                <ul className="mt-6 flex-1 space-y-2.5 text-sm text-slate-700">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className={`mt-8 inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    plan.highlighted
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  Compare Plan Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials (Clearly Identified Sample Content) */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Testimonials (Sample Preview)"
            title="Built for teams across sales and operations"
            description="The quotes below are clearly marked sample placeholders illustrating customer feedback layout."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <figure
                key={item.author}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-5 w-5 text-indigo-500" aria-hidden="true" />
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
                      {item.label}
                    </span>
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-sm font-semibold text-slate-900">{item.author}</p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="border-t border-slate-100 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Answers to common questions about YourBrand's modular CRM platform."
          />
          <div className="mt-10">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-slate-100 bg-indigo-600 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Ready to simplify your customer relationships?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-indigo-100 sm:text-lg">
            Connect with our team to discuss your CRM requirements, explore modules, or
            schedule a walkthrough of {SITE_CONFIG.brandName}.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Link
              href="/get-started"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50"
            >
              Get Started
            </Link>
            <Link
              href="/contact?subject=demo"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-indigo-400 bg-indigo-700/40 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700/60"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
