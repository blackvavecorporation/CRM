import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Eye, Layers, Target } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.brandName} — our vision, mission, modular approach, and why we are building a modern SaaS CRM platform.`,
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-slate-100 bg-slate-50/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            About {SITE_CONFIG.brandName}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Building a clearer, modular CRM for modern teams
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {SITE_CONFIG.brandName} is a new SaaS CRM platform created to help growing
            businesses manage leads, conversations, and pipelines without unnecessary
            software bloat.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Company Introduction */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Company Introduction
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {SITE_CONFIG.brandName} is being developed as a focused, cloud-first CRM
              solution. Instead of forcing every organization into a one-size-fits-all
              interface, we combine essential CRM workflows with selectable communication,
              automation, AI, and API modules.
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                To make enterprise-grade customer relationship management intuitive,
                adaptable, and accessible for teams of every size—where software molds to
                the business, not the other way around.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                To unify lead tracking, sales pipelines, and everyday communication
                channels like WhatsApp, calling, and email in one reliable workspace
                powered by practical automation and AI assistance.
              </p>
            </div>
          </div>

          {/* Our Approach & Why We Are Building */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900">Our Approach</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                We prioritize clean UX, modular feature toggles, and open integration
                patterns. Teams can start with core CRM tools and activate advanced
                capabilities—such as workflow automation or custom APIs—only when needed.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900">
                Why We Are Building This CRM Platform
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Many teams juggle spreadsheets, disconnected messaging apps, and overly
                complex legacy CRMs. We are building {SITE_CONFIG.brandName} to bring
                leads, conversations, and actionable analytics together in a single,
                approachable platform.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-indigo-600 p-6 text-center text-white sm:p-10">
            <h2 className="text-xl font-bold sm:text-2xl">
              Want to learn more about {SITE_CONFIG.brandName}?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-indigo-100 sm:text-base">
              Reach out to our team to discuss your workflow or request a walkthrough.
            </p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-50"
              >
                Contact Us
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-indigo-400 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
