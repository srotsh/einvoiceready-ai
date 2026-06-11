/* AUTO-GENERATED skeleton — wird vom Generator ueberschrieben bis manuell ausgearbeitet. Marker entfernen um Schutz zu aktivieren. */
import type { Metadata } from "next";
import { ArticleHead, ArticleBody, Callout } from "@/components/marketing/article";

export const metadata: Metadata = {
  title: "PINT-AE Validation: The 12 Most Common Errors in UAE Invoice Data",
  description: "Missing TRNs, wrong VAT category codes, free-text where codes are required — the field-level errors that will block your e-invoices.",
  alternates: { canonical: "/ratgeber/pint-ae-validation-errors" },
  openGraph: { title: "PINT-AE Validation: The 12 Most Common Errors in UAE Invoice Data", description: "Missing TRNs, wrong VAT category codes, free-text where codes are required — the field-level errors that will block your e-invoices." },
  // Skeleton-Artikel: erst indexieren lassen, wenn der Inhalt ausgearbeitet ist.
  robots: { index: false, follow: true },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "PINT-AE Validation: The 12 Most Common Errors in UAE Invoice Data",
  datePublished: "2026-05-08",
  dateModified: "2026-05-08",
  author: { "@type": "Organization", name: "EInvoiceReadyUAE" },
  publisher: {
    "@type": "Organization",
    name: "EInvoiceReadyUAE",
    logo: { "@type": "ImageObject", url: "https://einvoice-ready.ae/logo.png" },
  },
  mainEntityOfPage: "https://einvoice-ready.ae/ratgeber/pint-ae-validation-errors",
};

export default function Page() {
  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <ArticleHead
        category="Technical"
        title="PINT-AE Validation: The 12 Most Common Errors in UAE Invoice Data"
        subtitle="Missing TRNs, wrong VAT category codes, free-text where codes are required — the field-level errors that will block your e-invoices."
        date="2026-05-08"
        readingTime={9}
      />

      <ArticleBody>
        <h2>Schema vs. business rules</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>TRN format errors</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>VAT category mistakes</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Line-level arithmetic</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Currency and rounding</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>How to fix each</h2>
        <p>{/* TODO: Inhalt */}</p>

        <Callout variant="info">
          {/* Skeleton-Artikel — Inhalt wird sukzessive ausgearbeitet. */}
          "Skeleton-Artikel — Inhalt sukzessive ergaenzen."
        </Callout>
      </ArticleBody>
    </article>
  );
}
