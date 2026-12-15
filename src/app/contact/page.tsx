import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${SITE_CONFIG.brandName} to ask questions, book a demo, or discuss modular CRM requirements.`,
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-slate-100 bg-slate-50/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Contact Us
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Let&apos;s talk about your CRM workflow
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Have questions about {SITE_CONFIG.brandName} modules, pricing placeholders, or
            custom API integrations? Use the form below or our placeholder contact details.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
              <h2 className="text-xl font-bold text-slate-900">Send us a message</h2>
              <p className="mt-1 text-sm text-slate-600">
                Fields marked with <span className="text-rose-600">*</span> are required.
              </p>
              <div className="mt-6">
                <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-slate-100" />}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>

            {/* Company Info & Map Placeholder */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
                <h2 className="text-lg font-bold text-slate-900">
                  Contact Information (Placeholders)
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                    <div>
                      <p className="font-medium text-slate-900">Email</p>
                      <p className="text-slate-600">{SITE_CONFIG.contact.email}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                    <div>
                      <p className="font-medium text-slate-900">Phone</p>
                      <p className="text-slate-600">{SITE_CONFIG.contact.phone}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                    <div>
                      <p className="font-medium text-slate-900">Office Address</p>
                      <p className="text-slate-600">{SITE_CONFIG.contact.address}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
                    <div>
                      <p className="font-medium text-slate-900">Business Hours</p>
                      <p className="text-slate-600">{SITE_CONFIG.contact.hours}</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Location / Map Placeholder */}
              <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
                <MapPin className="h-8 w-8 text-slate-400" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  Location Map Placeholder
                </p>
                <p className="mt-1 max-w-xs text-xs text-slate-500">
                  Interactive map embed will be added here once the final office address is
                  confirmed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
