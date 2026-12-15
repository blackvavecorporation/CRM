import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Draft Privacy Policy for ${SITE_CONFIG.brandName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs font-medium text-amber-900">
          <strong>DRAFT NOTICE:</strong> This Privacy Policy is a structured placeholder
          draft for {SITE_CONFIG.brandName}. It has not undergone formal legal review and
          does not represent compliance certification. Replace bracketed placeholders
          before production launch.
        </div>

        <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Privacy Policy (Draft)
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Last Updated: [Insert Effective Date]
        </p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
          <section>
            <h2 className="text-lg font-bold text-slate-900">1. Introduction</h2>
            <p className="mt-2">
              {SITE_CONFIG.brandName} (&ldquo;[Legal Company Name Placeholder]&rdquo;,
              &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your
              privacy. This draft Privacy Policy outlines how information may be collected,
              used, and safeguarded when you visit our public website at{" "}
              {SITE_CONFIG.domain}.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">2. Information We Collect</h2>
            <p className="mt-2">
              When the website is connected to backend services in future phases, we may
              collect:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Contact details you voluntarily provide (name, email, phone, company).</li>
              <li>Basic technical and usage diagnostics (browser type, device, pages viewed).</li>
              <li>Inquiry details submitted through demo or support requests.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">3. How We Use Information</h2>
            <p className="mt-2">
              Collected information is intended to respond to inquiries, provide product
              demonstrations, improve website usability, and communicate service updates.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">4. Data Sharing &amp; Security</h2>
            <p className="mt-2">
              We do not sell personal data. Reasonable technical and organizational
              safeguards will be documented and implemented prior to commercial launch.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900">5. Contact Details</h2>
            <p className="mt-2">
              For privacy questions regarding this draft, contact{" "}
              <span className="font-medium text-slate-900">{SITE_CONFIG.contact.email}</span>{" "}
              or write to: {SITE_CONFIG.contact.address}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
