/* HANDWRITTEN (lang=en) — not generated; gen-marketing skips legal pages for
 * English products. Fill the [bracketed] details before launch and have the
 * page reviewed by UAE counsel. */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal Notice",
  robots: { index: false },
};

const PLACEHOLDER = true;

export default function LegalNoticePage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-ink">
      {PLACEHOLDER && (
        <div className="mb-8 rounded-md border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-800">
          <strong>Before launch:</strong> fill in the legal entity details below
          and have this page reviewed by UAE counsel.
        </div>
      )}
      <h1 className="font-display text-3xl font-bold">Legal Notice</h1>

      <section className="mt-8 space-y-2 text-sm leading-relaxed text-ink-muted">
        <h2 className="text-base font-semibold text-ink">Operator of this website</h2>
        <p>
          [Legal entity name]<br />
          [Trade licence no. · issuing authority, e.g. Dubai DED / free zone]<br />
          [Registered address]<br />
          [Emirate], United Arab Emirates
        </p>
        <p>
          E-mail: [contact e-mail]<br />
          Authorised representative: [name]
        </p>
        <p>TRN (if VAT-registered): [TRN]</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-relaxed text-ink-muted">
        <h2 className="text-base font-semibold text-ink">Disclaimer</h2>
        <p>
          EInvoiceReadyUAE provides software for assessing invoice data against
          the published UAE e-invoicing (PINT-AE) specifications. It is a
          readiness and documentation tool — it is not tax advice, legal advice,
          or an accredited e-invoicing transmission service (ASP). Authoritative
          validation and transmission happen at the ASP/Peppol layer.
        </p>
      </section>
    </main>
  );
}
