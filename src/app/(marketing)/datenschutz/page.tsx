/* HANDWRITTEN (lang=en) — not generated; gen-marketing skips legal pages for
 * English products. Review against UAE PDPL (Federal Decree-Law No. 45/2021)
 * and, where EU customers are served, GDPR. */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false },
};

const PLACEHOLDER = true;

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-ink">
      {PLACEHOLDER && (
        <div className="mb-8 rounded-md border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-800">
          <strong>Before launch:</strong> complete controller details and have
          this policy reviewed against the UAE PDPL (and GDPR where applicable).
        </div>
      )}
      <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">1. Controller</h2>
          <p>[Legal entity name, address, e-mail] — see Legal Notice.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">2. What we process</h2>
          <p>
            <strong>Account data:</strong> e-mail address, name, hashed
            credentials, billing data (processed by Stripe).
          </p>
          <p>
            <strong>Uploaded invoice data:</strong> the CSV/XML files you upload
            for validation may contain business data such as TRNs, counterparty
            names and amounts. They are processed solely to produce your
            validation results and reports, are not used to train any AI model,
            and can be deleted by deleting the validation run or your account.
          </p>
          <p>
            <strong>Lead data:</strong> if you request a download or report, we
            store your e-mail to deliver it; every e-mail contains an
            unsubscribe link.
          </p>
          <p>
            <strong>Usage analytics:</strong> privacy-friendly, cookie-less
            analytics (Plausible) — no cross-site tracking, no advertising IDs.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">3. Where data is processed</h2>
          <p>
            Hosting and databases run on EU infrastructure (Frankfurt region:
            Vercel, Supabase). Payment processing by Stripe. Transactional
            e-mail by Resend. A list of sub-processors is available on request.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">4. Retention</h2>
          <p>
            Validation runs are retained until you delete them or your account.
            Account deletion removes your data within 30 days, except where
            statutory retention duties (e.g. invoicing records) require longer.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">5. Your rights</h2>
          <p>
            Under the UAE Personal Data Protection Law (and the GDPR, where it
            applies to you) you may request access, correction, deletion,
            restriction and portability of your personal data, and object to
            processing. Contact: [contact e-mail].
          </p>
        </section>
      </div>
    </main>
  );
}
