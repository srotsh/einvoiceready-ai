/* HANDWRITTEN (lang=en) — not generated; gen-marketing skips legal pages for
 * English products. DPA route kept at /avv because generated footers link
 * there. Have reviewed by counsel before signing with customers. */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Processing Addendum",
  robots: { index: false },
};

const PLACEHOLDER = true;

export default function DpaPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-ink">
      {PLACEHOLDER && (
        <div className="mb-8 rounded-md border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-800">
          <strong>Before launch:</strong> complete the entity details and have
          this DPA reviewed by counsel (UAE PDPL; GDPR Art. 28 where EU
          customers are served).
        </div>
      )}
      <h1 className="font-display text-3xl font-bold">Data Processing Addendum (DPA)</h1>
      <p className="mt-4 text-sm text-ink-muted">
        This addendum forms part of the agreement between the customer
        (controller) and [legal entity name] (processor) for the use of
        EInvoiceReadyUAE.
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">1. Subject matter and duration</h2>
          <p>
            Processing of invoice and account data uploaded by the customer for
            the purpose of e-invoicing readiness validation and reporting, for
            the duration of the subscription.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">2. Nature and purpose of processing</h2>
          <p>
            Upload of invoice exports (CSV/XML) → automated field-level
            validation → storage of validation results → report generation.
            No use of customer data for AI training or any other purpose.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">3. Categories of data and data subjects</h2>
          <p>
            Business contact data of the customer's counterparties as contained
            in invoice records (names, addresses, tax registration numbers,
            amounts); account data of the customer's users.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">4. Sub-processors</h2>
          <p>
            Supabase (database/storage, EU Frankfurt) · Vercel (hosting, EU
            Frankfurt) · Stripe (payments) · Resend (transactional e-mail).
            Changes to this list are announced in advance; the customer may
            object on reasonable grounds.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">5. Security, confidentiality, deletion</h2>
          <p>
            Encryption in transit and at rest, role-based access, row-level
            security per tenant, audit logging. Personnel are bound to
            confidentiality. On termination, customer data is deleted within 30
            days unless statutory retention applies. Reasonable assistance is
            provided for data-subject requests and security-incident
            notifications.
          </p>
        </section>
      </div>

      <p className="mt-10 text-xs text-ink-subtle">
        Print or save this page as PDF to attach it to your records.
      </p>
    </main>
  );
}
