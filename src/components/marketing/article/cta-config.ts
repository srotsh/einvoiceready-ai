/* AUTO-GENERATED via shared-core/scripts/gen-ratgeber.py
 * Produktspezifische Inhalte fuer den Artikel-End-CTA (ConversionCTA).
 * Quelle: PRODUCT_REGISTRY — NICHT von Hand editieren.
 */
import { Mic, Calculator } from "lucide-react";
import type { ConversionVariant } from "./related-map";

export interface CtaVariantContent {
  Icon: typeof Mic;
  eyebrow: string;
  headline: string;
  body: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  bullets: string[];
}

const PRODUKT: CtaVariantContent = {
  Icon: Mic,
  eyebrow: "EInvoiceReadyUAE",
  headline: "UAE e-invoicing is coming. Find out if your invoices will pass - before the FTA does.",
  body: "The UAE moves to Peppol-based e-invoicing: pilot from July 2026, large taxpayers live on 1 January 2027, everyone else by July 2027. PDFs will no longer be valid invoices. Upload your current invoice data and get a field-by-field PINT-AE validation with a concrete fix-list.",
  primary: { label: "Kostenlos starten", href: "/signup" },
  secondary: { label: "Preise ansehen", href: "/preise" },
  bullets: [
    "3 invoice validations free — keine Kreditkarte",
    "DSGVO-konform · EU-Hosting (Frankfurt) · AVV zum Download",
    "PINT-AE validator",
  ],
};

const PREISE: CtaVariantContent = {
  Icon: Calculator,
  eyebrow: "EInvoiceReadyUAE",
  headline: "Rechnet sich ab dem ersten Monat.",
  body: "Starter 79 EUR/Monat, Pro 199 EUR/Monat — monatlich kündbar, jährlich zahlen spart 2 Monate. Zum Vergleich: Penalties of up to AED 5,000 per month for non-compliance, and ERP data that was never designed for PINT-AE: missing TRNs, wrong VAT categories, free-text fields where structured codes are required.",
  primary: { label: "Preise ansehen", href: "/preise" },
  secondary: { label: "Kostenlos starten", href: "/signup" },
  bullets: [
    "3 invoice validations free",
    "Monatlich kündbar, Export jederzeit",
    "AVV nach Art. 28 DSGVO zum Download",
  ],
};

// Die vier historischen Varianten-Keys mappen auf zwei Inhalts-Typen:
// protokoll/beschluss -> Produkt-Pitch, finanzen/verwalter -> Preis-Pitch.
export const VARIANT_CONFIG: Record<ConversionVariant, CtaVariantContent> = {
  protokoll: PRODUKT,
  beschluss: PRODUKT,
  finanzen: PREISE,
  verwalter: PREISE,
};
