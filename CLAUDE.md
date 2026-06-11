# CLAUDE.md — EInvoiceReadyUAE

> Produkt #10 im Flow-Portfolio (Slot 3 des Compliance-Deadline-Factory-Plans,
> gebaut 2026-06-11). Standalone-App nach dem Copy-Core-Muster
> (`src/core/*` = `@flow/*`, Core 1.15.0). **UI-Sprache: Englisch** (GCC).

## Was ist das?

UAE-E-Invoicing-Readiness (Peppol 5-Corner, PINT-AE): Pilot Juli 2026, Wave 1
(> AED 50M) live 1. Jan 2027 (ASP-Frist 30. Okt 2026), alle anderen Juli 2027.
CSV-Export hochladen → feldgenaue PINT-AE-Validierung → priorisierte Fix-List →
Readiness-Report (PDF, White-Label für Accounting-Firmen = Channel).
**Bewusst KEIN ASP** — unabhängige Readiness-Schicht vor der ASP-Wahl.

## Architektur-Landkarte

- **Domänenmodell**: [validations.ts](src/lib/validations.ts) — InvoiceRecord
  (1 CSV-Zeile = 1 Rechnung, Aggregat-Ebene), Violation (Rule-Code, Severity,
  Fix), RunResults. Migration: `005_einvoiceready_schema.sql` (validation_runs).
- **Kern ist DETERMINISTISCH, kein LLM**: [pint-ae.ts](src/lib/validator/pint-ae.ts)
  — Rule-Engine (TRN-01..PEP-01: TRN-Format, UNCL5305-VAT-Codes, Exemption-
  Reason, Reverse-Charge, Arithmetik ±0.01, FX→AED-Tax-Total, Credit-Note-Ref,
  ISO-Datum, UoM, UNCL4461, Peppol-ID) + CSV-Parser (,/; auto, quoted) +
  Readiness-Score (clean=1, warning=0.5). 17 Tests.
- **Flows**: `/runs` (Liste + Score-Trend manuell), `/runs/new` (Upload/Paste,
  synchron validiert — kein async-Generate), `/runs/[id]` (Report: Fix-List
  gruppiert nach Rule-Code, Prio errors→count).
- **Export**: [readiness-report-doc.tsx](src/lib/pdf/readiness-report-doc.tsx) —
  Score + Pass/Warn/Fail + Fix-List-Tabelle. Watermark bei Free (White-Label-
  Briefkopf = Pro-Upsell für Accountants).
- **Crons**: `lead-drip`, `user-drip` (englisch). Kein reminders (noch keine
  Review-Mechanik), kein Audio.

## Pricing (Katalog `@flow/billing`, Slug `einvoiceready`)

Free (3 Validierungen, Watermark) · Starter 79 € (~AED 315, 100 Rechnungen/Monat)
· Pro 199 € (White-Label, 9999/Monat). Preise im Katalog EUR-geführt
(Engine-Konvention); Stripe-Preise können in AED angelegt werden.

## Tests / Verifikation (Stand 2026-06-11)

`pnpm test` (17 Tests) · `pnpm type-check` 0 Fehler · `pnpm build` grün.

## Offene Punkte (Stand Build)

- **Lokalisierung**: Legal-Seiten (Impressum/Datenschutz/AVV) kommen deutsch
  aus gen-marketing — für UAE-Markt durch englische Terms/Privacy ersetzen
  (andere Rechtsordnung, kein DSGVO-AVV-Framing). Größter offener Punkt.
- Plan sagt: bis ~Wk 16 Service-first (manuelle Readiness-Audits AED 1.500-3.000
  an Dubai-Accounting-Firmen), Tool als Delivery-Beschleuniger nutzen.
- ERP-Field-Mapping-Assistent + ASP-Vergleich (Features 2+4 aus dem Plan) noch
  nicht gebaut — nach Audit-Learnings.
- PINT-AE-Regeln gegen die offizielle Spezifikation verifizieren, sobald die
  finale UAE-Dictionary-Version publiziert ist (`TODO(verify)` im Validator-Sinn).
- Region in vercel.json ist fra1 (kein Vercel-PoP in UAE; ggf. bom1 testen).
- Extern: Supabase, Stripe (`STRIPE_PRICE_EINVOICEREADY_*`), Resend, Vercel,
  Domain einvoice-ready.ae.
