/* AUTO-GENERATED · domain-mockup für /-Page */
import { CheckCircle2, XCircle, FileSearch } from "lucide-react";

export function ProductMockup({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-parchment-300/60 bg-white shadow-card ${className}`}
      role="img"
      aria-label="Preview EInvoiceReadyUAE: PINT-AE validation report with fix-list"
    >
      <div className="flex items-center justify-between border-b border-parchment-200 bg-parchment-50 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-parchment-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-parchment-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-parchment-300" />
        </div>
        <div className="font-mono text-[11px] text-ink-subtle">
          app.einvoice-ready.ae/validation/run-1182
        </div>
        <div className="w-12" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[240px_1fr]">
        <aside className="border-b border-parchment-200 bg-parchment-50/60 p-4 sm:border-b-0 sm:border-r">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
            Batch · 20 invoices
          </p>
          <ul className="space-y-1.5 text-sm">
            {[
              { t: "INV-2026-0341", status: "fail", active: true },
              { t: "INV-2026-0342", status: "pass" },
              { t: "CRN-2026-0019", status: "fail" },
              { t: "INV-2026-0344", status: "warn" },
              { t: "INV-2026-0345", status: "pass" },
            ].map((item) => (
              <li
                key={item.t}
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 font-mono text-[12px] ${
                  item.active
                    ? "bg-petrol-100/70 text-petrol-700 ring-1 ring-petrol-200/80"
                    : "text-ink-muted"
                }`}
              >
                <span
                  className={`h-2 w-2 flex-shrink-0 rounded-full ${
                    item.status === "fail"
                      ? "bg-red-500"
                      : item.status === "warn"
                        ? "bg-amber-400"
                        : "bg-success-500"
                  }`}
                  aria-hidden
                />
                <span className="leading-snug">{item.t}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="p-5">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cognac-600">
              PINT-AE Validation · INV-2026-0341
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-medium text-red-700">
              <XCircle className="h-2.5 w-2.5" aria-hidden /> 3 violations
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-[1.05rem] font-semibold text-ink leading-snug">
            Buyer TRN missing — invoice would be rejected
          </h3>

          <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">
            Field <span className="font-mono text-[12px] text-ink">BT-48</span> (buyer VAT
            identifier) is empty. Under the UAE mandate this invoice{" "}
            <span className="font-medium text-ink">cannot be transmitted</span> via your ASP
            from 1 January 2027.
          </p>

          <div className="mt-4 rounded-lg border-l-2 border-petrol-600 bg-petrol-50/60 p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-petrol-700">
              Fix-list
            </p>
            <ul className="mt-1.5 space-y-1.5 text-[13px] leading-relaxed text-ink">
              <li className="flex items-start gap-2">
                <XCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-red-600" aria-hidden />
                Add 15-digit TRN to customer master record (ERP field: VAT Reg No.)
              </li>
              <li className="flex items-start gap-2">
                <XCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-amber-600" aria-hidden />
                VAT category &quot;ZERO&quot; used without exemption reason code (BT-121)
              </li>
            </ul>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px]">
              <span className="text-ink-muted">Readiness score <span className="font-semibold text-ink">72 %</span></span>
              <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-success-50 px-2 py-0.5 font-medium text-success-700">
                <CheckCircle2 className="h-2.5 w-2.5" aria-hidden /> 14 / 20 pass
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-ink-subtle">
              <FileSearch className="h-3 w-3" aria-hidden /> Schema · VAT rules · Peppol business rules
            </span>
            <span className="text-cognac-600 font-medium">Readiness report (PDF) →</span>
          </div>
        </div>
      </div>
    </div>
  );
}
