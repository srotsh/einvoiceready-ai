/* AUTO-GENERATED via shared-core/scripts/gen-landing-pages.py
 * Edits in PRODUCT_REGISTRY[EInvoiceReadyUAE] -> Generator neu laufen lassen.
 */
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check, ShieldCheck, Server, FileDown, Lock, Timer } from "lucide-react";
import { Section, Container, Eyebrow } from "@/components/marketing/section";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { ProductMockup } from "@/components/marketing/product-mockup";
import { RoiCalculator } from "@/components/marketing/roi-calculator";
import { LeadMagnetCTA } from "@/components/marketing/lead-magnet-cta";


export const metadata: Metadata = {
  title: "EInvoiceReadyUAE — UAE e-invoicing readiness. Validate against PINT-AE before the mandate does.",
  description: "The UAE moves to Peppol-based e-invoicing: pilot from July 2026, large taxpayers live on 1 January 2027, everyone else by July 2027. PDFs will no longer be valid invoices. Upload your current invoice data and get a field-by-field PINT-AE validation with a concrete fix-list.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "EInvoiceReadyUAE",
    description: "The UAE moves to Peppol-based e-invoicing: pilot from July 2026, large taxpayers live on 1 January 2027, everyone else by July 2027. PDFs will no longer be valid invoices. Upload your current invoice data and get a field-by-field PINT-AE validation with a concrete fix-list.",
    type: "website",
    images: [{ url: "/api/og?title=EInvoiceReadyUAE&category=Start", width: 1200, height: 630 }],
  },
};

const STEPS = [
  { title: "Upload invoices", body: "Sample invoices or ERP export - CSV, XML or UBL." },
            { title: "Validate against PINT-AE", body: "Schema, UAE VAT rules and Peppol business rules - every violation explained in plain English." },
            { title: "Get the fix-list", body: "Prioritised field-mapping report: what to change in your ERP, what your ASP will need, what can wait." },
];

const FEATURES = [
  { title: "PINT-AE validator", body: "Field-level validation against the UAE Peppol PINT billing specification with plain-English explanations." },
            { title: "UAE VAT rule checks", body: "TRN format, VAT categories, reverse charge, zero-rating - the rules the FTA will enforce." },
            { title: "ERP field-mapping assistant", body: "Maps your export columns to PINT-AE elements and shows exactly which data is missing." },
            { title: "Readiness report", body: "Board-ready PDF scorecard: readiness percentage, gap list, remediation plan." },
            { title: "White-label for accountants", body: "Run validations for all your clients and deliver reports under your own letterhead (Pro plan)." },
            { title: "ASP selection guide", body: "Compare accredited service providers on the criteria that matter for your stack." },
];

const FAQS = [
  { q: "Are you an Accredited Service Provider (ASP)?", a: "No - and that is the point. We are the independent readiness layer before you commit to an ASP. We validate, map and prepare; your ASP transmits." },
            { q: "Which formats can I upload?", a: "CSV exports from any ERP, UBL 2.1 XML, or existing e-invoice XML. PDFs can be parsed in the Pro plan." },
            { q: "When do I need to act?", a: "Large taxpayers (> AED 50m revenue) must appoint an ASP by 30 October 2026 and go live on 1 January 2027. Everyone else follows by July 2027. Data cleanup takes months - start now." },
            { q: "Was passiert mit meinen Daten — trainiert die KI damit?", a: "Nein. Ihre Inhalte werden ausschliesslich zur Erstellung Ihrer Dokumente verarbeitet und nicht fuer KI-Training verwendet. Hosting in der EU (Frankfurt), Details in der Datenschutzerklaerung." },
            { q: "Wer haftet fuer den Inhalt der Dokumente?", a: "Sie pruefen jedes Dokument vor der Finalisierung im Editor — die inhaltliche Verantwortung traegt der unterzeichnende Verantwortliche. Wir liefern die strukturierte, formell korrekte Dokumentation." },
            { q: "Was sage ich meinem Datenschutzbeauftragten?", a: "Den Auftragsverarbeitungsvertrag nach Art. 28 DSGVO koennen Sie jederzeit unter /avv abrufen und drucken — inklusive Liste aller Unterauftragsverarbeiter." },
            { q: "Wie komme ich wieder raus?", a: "Monatlich kuendbar zum Periodenende, Ihre Dokumente exportieren Sie jederzeit als PDF. Kein Lock-in." },
];

const TRUST = [
  { Icon: ShieldCheck, label: "DSGVO-konform" },
  { Icon: Server, label: "EU-Hosting (Frankfurt)" },
  { Icon: FileDown, label: "AVV zum Download", href: "/avv" },
  { Icon: Lock, label: "Keine KI-Trainingsnutzung Ihrer Daten" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <Section tone="default" className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Container size="narrow" className="text-center">
          <Eyebrow>EInvoiceReadyUAE</Eyebrow>
          <h1 className="mt-4 font-display text-display-lg md:text-display-xl leading-[1.05] text-balance text-ink">
            UAE e-invoicing is coming. Find out if your invoices will pass - before the FTA does.
          </h1>
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-ink-muted text-pretty mx-auto max-w-2xl">
            The UAE moves to Peppol-based e-invoicing: pilot from July 2026, large taxpayers live on 1 January 2027, everyone else by July 2027. PDFs will no longer be valid invoices. Upload your current invoice data and get a field-by-field PINT-AE validation with a concrete fix-list.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <TrackedLink
              href="/signup"
              event="Plan CTA"
              eventProps={{ plan: "free", source: "hero" }}
              className="inline-flex items-center gap-2 rounded-full bg-cognac-600 px-7 py-3.5 text-sm font-semibold text-white shadow-card transition hover:bg-cognac-700"
            >
              Kostenlos starten <ArrowRight className="h-4 w-4" />
            </TrackedLink>
            <TrackedLink
              href="/preise"
              event="Pricing CTA"
              eventProps={{ source: "hero" }}
              className="inline-flex items-center gap-2 rounded-full border border-parchment-300 bg-white px-7 py-3.5 text-sm font-semibold text-ink hover:border-cognac-300"
            >
              Preise ansehen
            </TrackedLink>
          </div>
          <p className="mt-5 text-xs text-ink-subtle">
            3 invoice validations free — keine Kreditkarte.
          </p>

          {/* TRUST STRIP */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-muted">
            {TRUST.map((t) => {
              const Icon = t.Icon;
              const inner = (
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-petrol-700" /> {t.label}
                </span>
              );
              return t.href ? (
                <Link key={t.label} href={t.href} className="hover:text-cognac-700 underline-offset-4 hover:underline">
                  {inner}
                </Link>
              ) : (
                <span key={t.label}>{inner}</span>
              );
            })}
          </div>

          <div className="mt-12 max-w-5xl mx-auto">
            <ProductMockup />
          </div>
        </Container>
      </Section>

      {/* PROBLEM */}
      <Section tone="warm" className="py-16 md:py-20">
        <Container size="narrow">
          <Eyebrow>Das Problem</Eyebrow>
          <p className="mt-4 text-xl md:text-2xl leading-relaxed text-ink text-pretty">
            Penalties of up to AED 5,000 per month for non-compliance, and ERP data that was never designed for PINT-AE: missing TRNs, wrong VAT categories, free-text fields where structured codes are required. Accounting firms face hundreds of SME clients asking the same question: are we ready?
          </p>
        </Container>
      </Section>

      {/* HOW IT WORKS */}
      <Section tone="default" className="py-16 md:py-24">
        <Container>
          <div className="text-center mb-12">
            <Eyebrow>So funktioniert&apos;s</Eyebrow>
            <h2 className="mt-3 font-display text-display-md text-ink">
              In drei Schritten zum fertigen Ergebnis.
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-2xl border border-parchment-300 bg-white p-7 shadow-soft"
              >
                <div className="absolute -top-3 left-7 inline-flex h-7 w-7 items-center justify-center rounded-full bg-cognac-600 text-xs font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* FEATURES */}
      <Section tone="surface" className="py-16 md:py-24">
        <Container>
          <div className="text-center mb-12">
            <Eyebrow>Funktionen</Eyebrow>
            <h2 className="mt-3 font-display text-display-md text-ink">
              Alles, was Sie für rechts­sichere Doku brauchen.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-parchment-300 bg-white p-6"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cognac-100 text-cognac-700">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-ink">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ROI */}
      <Section tone="default" className="py-16 md:py-24">
        <Container>
          <div className="text-center mb-10">
            <Eyebrow>Rechnet sich das?</Eyebrow>
            <h2 className="mt-3 font-display text-display-md text-ink">
              Rechnen Sie mit Ihren eigenen Zahlen.
            </h2>
          </div>
          <RoiCalculator />
        </Container>
      </Section>

      {/* PRICING CTA */}
      <Section tone="deep" className="py-16 md:py-20 text-center">
        <Container size="narrow">
          <Eyebrow tone="cognac">Preise</Eyebrow>
          <h2 className="mt-3 font-display text-display-md text-parchment-50">
            Klein anfangen, mitwachsen.
          </h2>
          <p className="mt-4 text-lg text-parchment-200 mx-auto max-w-xl">
            Free (3 invoice validations free), Starter 79 EUR/Monat,
            Pro 199 EUR/Monat. Jährlich zahlen spart 2 Monate. Monatlich kündbar.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href="/preise"
              event="Pricing CTA"
              eventProps={{ source: "pricing-band" }}
              className="inline-flex items-center gap-2 rounded-full bg-cognac-500 px-7 py-3.5 text-sm font-semibold text-white shadow-card transition hover:bg-cognac-400"
            >
              Alle Tarife im Detail <ArrowRight className="h-4 w-4" />
            </TrackedLink>
            <TrackedLink
              href="/signup"
              event="Plan CTA"
              eventProps={{ plan: "free", source: "pricing-band" }}
              className="inline-flex items-center gap-2 rounded-full border border-parchment-50/30 bg-transparent px-7 py-3.5 text-sm font-semibold text-parchment-50 hover:bg-parchment-50/10"
            >
              Free starten
            </TrackedLink>
          </div>
        </Container>
      </Section>

      {/* LEAD MAGNET */}
      <Section tone="surface" className="py-16 md:py-20">
        <Container size="narrow">
          <LeadMagnetCTA
            asset="uae-einvoicing-readiness-checklist"
            headline="Free download: UAE E-Invoicing Readiness Checklist"
            bullets={["Timeline: pilot, ASP deadline, wave 1 and wave 2", "The 12 most common PINT-AE data errors", "ERP field-mapping starter sheet"]}
          />
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="default" className="py-16 md:py-24">
        <Container size="narrow">
          <div className="text-center mb-10">
            <Eyebrow>Häufige Fragen</Eyebrow>
            <h2 className="mt-3 font-display text-display-md text-ink">
              Die Fragen, die uns wirklich gestellt werden.
            </h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-xl border border-parchment-300 bg-white p-5 open:border-cognac-300"
              >
                <summary className="cursor-pointer font-display text-base font-semibold text-ink list-none flex items-center justify-between gap-4">
                  {f.q}
                  <span className="text-cognac-600 transition group-open:rotate-45 text-2xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/ratgeber"
              className="text-sm font-semibold text-cognac-700 underline-offset-4 hover:underline"
            >
              Mehr im Ratgeber lesen →
            </Link>
          </div>
        </Container>
      </Section>

      {/* FINAL CTA */}
      <Section tone="warm" className="py-16 md:py-20">
        <Container size="narrow" className="text-center">
          <h2 className="font-display text-display-md text-ink">
            Bereit für rechts­sichere Doku in Minuten?
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href="/signup"
              event="Plan CTA"
              eventProps={{ plan: "free", source: "footer-cta" }}
              className="inline-flex items-center gap-2 rounded-full bg-cognac-600 px-7 py-3.5 text-sm font-semibold text-white shadow-card transition hover:bg-cognac-700"
            >
              Kostenlos starten <ArrowRight className="h-4 w-4" />
            </TrackedLink>
          </div>
          <p className="mt-4 text-xs text-ink-subtle">
            3 invoice validations free — DSGVO-konform · EU-Server
          </p>
        </Container>
      </Section>
    </>
  );
}
