/* AUTO-GENERATED skeleton — wird vom Generator ueberschrieben bis manuell ausgearbeitet. Marker entfernen um Schutz zu aktivieren. */
import type { Metadata } from "next";
import { ArticleHead, ArticleBody, Callout } from "@/components/marketing/article";

export const metadata: Metadata = {
  title: "Mapping Your ERP Data to PINT-AE: A Practical Field Guide",
  description: "The data dictionary problem nobody warns you about — how to map ERP exports to PINT-AE elements and find the gaps early.",
  alternates: { canonical: "/ratgeber/erp-field-mapping-pint-ae" },
  openGraph: { title: "Mapping Your ERP Data to PINT-AE: A Practical Field Guide", description: "The data dictionary problem nobody warns you about — how to map ERP exports to PINT-AE elements and find the gaps early." },
  // Skeleton-Artikel: erst indexieren lassen, wenn der Inhalt ausgearbeitet ist.
  robots: { index: false, follow: true },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Mapping Your ERP Data to PINT-AE: A Practical Field Guide",
  datePublished: "2026-05-08",
  dateModified: "2026-05-08",
  author: { "@type": "Organization", name: "EInvoiceReadyUAE" },
  publisher: {
    "@type": "Organization",
    name: "EInvoiceReadyUAE",
    logo: { "@type": "ImageObject", url: "https://einvoice-ready.ae/logo.png" },
  },
  mainEntityOfPage: "https://einvoice-ready.ae/ratgeber/erp-field-mapping-pint-ae",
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
        title="Mapping Your ERP Data to PINT-AE: A Practical Field Guide"
        subtitle="The data dictionary problem nobody warns you about — how to map ERP exports to PINT-AE elements and find the gaps early."
        date="2026-05-08"
        readingTime={10}
      />

      <ArticleBody>
        <h2>The data dictionary approach</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Mandatory vs. conditional fields</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Common ERP gaps</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Master data cleanup</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Testing with sample invoices</h2>
        <p>{/* TODO: Inhalt */}</p>

        <Callout variant="info">
          {/* Skeleton-Artikel — Inhalt wird sukzessive ausgearbeitet. */}
          "Skeleton-Artikel — Inhalt sukzessive ergaenzen."
        </Callout>
      </ArticleBody>
    </article>
  );
}
