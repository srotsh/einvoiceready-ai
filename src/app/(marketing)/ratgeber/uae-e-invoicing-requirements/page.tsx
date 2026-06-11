/* AUTO-GENERATED skeleton — wird vom Generator ueberschrieben bis manuell ausgearbeitet. Marker entfernen um Schutz zu aktivieren. */
import type { Metadata } from "next";
import { ArticleHead, ArticleBody, Callout } from "@/components/marketing/article";
import { LeadMagnetCTA } from "@/components/marketing/lead-magnet-cta";

export const metadata: Metadata = {
  title: "UAE E-Invoicing: Requirements, Deadlines and How to Prepare (2026/2027)",
  description: "The UAE moves to Peppol-based e-invoicing — who must comply when, what PINT-AE means for your invoices, and the readiness checklist.",
  alternates: { canonical: "/ratgeber/uae-e-invoicing-requirements" },
  openGraph: { title: "UAE E-Invoicing: Requirements, Deadlines and How to Prepare (2026/2027)", description: "The UAE moves to Peppol-based e-invoicing — who must comply when, what PINT-AE means for your invoices, and the readiness checklist." },
  // Skeleton-Artikel: erst indexieren lassen, wenn der Inhalt ausgearbeitet ist.
  robots: { index: false, follow: true },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "UAE E-Invoicing: Requirements, Deadlines and How to Prepare (2026/2027)",
  datePublished: "2026-05-08",
  dateModified: "2026-05-08",
  author: { "@type": "Organization", name: "EInvoiceReadyUAE" },
  publisher: {
    "@type": "Organization",
    name: "EInvoiceReadyUAE",
    logo: { "@type": "ImageObject", url: "https://einvoice-ready.ae/logo.png" },
  },
  mainEntityOfPage: "https://einvoice-ready.ae/ratgeber/uae-e-invoicing-requirements",
};

export default function Page() {
  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <ArticleHead
        category="Guides"
        title="UAE E-Invoicing: Requirements, Deadlines and How to Prepare (2026/2027)"
        subtitle="The UAE moves to Peppol-based e-invoicing — who must comply when, what PINT-AE means for your invoices, and the readiness checklist."
        date="2026-05-08"
        readingTime={12}
      />

      <ArticleBody>
        <h2>The 5-corner Peppol model</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Timeline: pilot, wave 1, wave 2</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>What is PINT-AE</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>ASPs and accreditation</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>What happens to PDF invoices</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Penalties</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Readiness checklist</h2>
        <p>{/* TODO: Inhalt */}</p>

        <Callout variant="info">
          {/* Skeleton-Artikel — Inhalt wird sukzessive ausgearbeitet. */}
          "⭐ Pillar-Artikel — bitte mit voller Tiefe ausarbeiten (12 Min Zielzeit)."
        </Callout>
      
        <LeadMagnetCTA
          asset="uae-einvoicing-readiness-checklist"
          headline="Free download: UAE E-Invoicing Readiness Checklist"
          bullets={["Timeline: pilot, ASP deadline, wave 1 and wave 2", "The 12 most common PINT-AE data errors", "ERP field-mapping starter sheet"]}
        />
      </ArticleBody>
    </article>
  );
}
