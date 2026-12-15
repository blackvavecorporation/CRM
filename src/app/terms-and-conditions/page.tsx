import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Draft Terms and Conditions for ${SITE_CONFIG.brandName}.`,
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs font-medium text-amber-900">
          <strong>DRAFT NOTICE:</strong> These Terms and Conditions are a structured
          placeholder draft for {SITE_CONFIG.brandName}. They have not undergone formal
          legal review. Replace all bracketed company details before production launch.
        </div>

        <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Terms and Conditions (Draft)
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Last Updated: [Insert Effective Date]
        </p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
          <section>
            <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p className="mt-2">
              By accessing this website operated by {SITE_CONFIG.brandName} (&ldquo;[Legal
              Company Name Placeholder]&rdquo;), you agree to comply with these draft
              Terms and Conditions.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">2. Website Purpose</h2>
            <p className="mt-2">
              This website serves as an informational preview of the {SITE_CONFIG.brandName}{" "}
              CRM platform. Pricing tiers, module descriptions, and sample UI previews are
              subject to change prior to general availability.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">3. Intellectual Property</h2>
            <p className="mt-2">
              All website content, layout, and branding placeholders belong to{" "}
              [Legal Company Name Placeholder] and may not be reproduced without permission.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">4. Limitation of Liability</h2>
            <p className="mt-2">
              This preview site is provided &ldquo;as is&rdquo; without warranties of any
              kind. [Legal Company Name Placeholder] shall not be liable for any damages
              arising from use of this informational website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">5. Governing Law &amp; Contact</h2>
            <p className="mt-2">
              These terms shall be governed by the laws of [Insert Jurisdiction]. For
              inquiries, contact{" "}
              <span className="font-medium text-slate-900">{SITE_CONFIG.contact.email}</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
