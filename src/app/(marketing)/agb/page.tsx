/* HANDWRITTEN (lang=en) — not generated; gen-marketing skips legal pages for
 * English products. Have reviewed by UAE counsel before launch. */
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  robots: { index: false },
};

const PLACEHOLDER = true;

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-ink">
      {PLACEHOLDER && (
        <div className="mb-8 rounded-md border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-800">
          <strong>Before launch:</strong> have these terms reviewed by UAE
          counsel and fill in the governing-law details.
        </div>
      )}
      <h1 className="font-display text-3xl font-bold">Terms of Service</h1>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-muted">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">1. Service</h2>
          <p>
            EInvoiceReadyUAE is a software-as-a-service for validating invoice
            data against the published UAE e-invoicing (PINT-AE) specifications
            and producing readiness reports. You receive a non-exclusive,
            non-transferable licence to use the service for the term of your
            subscription.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">2. No tax or legal advice; no transmission</h2>
          <p>
            The service provides automated checks and documentation tooling. It
            does not constitute tax or legal advice, and it is not an Accredited
            Service Provider (ASP): it does not issue, sign or transmit
            e-invoices. Responsibility for tax compliance remains with you;
            authoritative validation happens at the ASP/Peppol layer.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">3. Your data</h2>
          <p>
            You retain all rights to uploaded invoice data. You warrant that you
            are entitled to process the data you upload. We process it solely to
            provide the service (see Privacy Policy) and do not use it to train
            AI models.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">4. Plans, billing, cancellation</h2>
          <p>
            Free and paid plans as shown on the pricing page; usage limits apply
            per plan. Paid plans renew monthly or yearly and can be cancelled at
            any time effective at the end of the current billing period.
            Payment processing by Stripe.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">5. Liability</h2>
          <p>
            The service is provided with reasonable skill and care. To the
            extent permitted by law, liability is limited to the fees paid in
            the twelve months preceding the claim; we are not liable for
            indirect or consequential loss, including penalties arising from
            reliance on validation results without independent verification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-ink">6. Governing law</h2>
          <p>
            These terms are governed by the laws of [the Emirate of Dubai and
            the federal laws of the UAE / free-zone jurisdiction]. Place of
            jurisdiction: [courts of Dubai / DIFC].
          </p>
        </section>
      </div>
    </main>
  );
}
