/* AUTO-GENERATED skeleton — wird vom Generator ueberschrieben bis manuell ausgearbeitet. Marker entfernen um Schutz zu aktivieren. */
import type { Metadata } from "next";
import { ArticleHead, ArticleBody, Callout } from "@/components/marketing/article";

export const metadata: Metadata = {
  title: "Choosing an Accredited Service Provider (ASP) in the UAE: Selection Guide",
  description: "By 30 October 2026 large taxpayers must appoint an ASP — the criteria that matter, the questions to ask, and the traps in pricing models.",
  alternates: { canonical: "/ratgeber/uae-asp-selection-guide" },
  openGraph: { title: "Choosing an Accredited Service Provider (ASP) in the UAE: Selection Guide", description: "By 30 October 2026 large taxpayers must appoint an ASP — the criteria that matter, the questions to ask, and the traps in pricing models." },
  // Skeleton-Artikel: erst indexieren lassen, wenn der Inhalt ausgearbeitet ist.
  robots: { index: false, follow: true },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Choosing an Accredited Service Provider (ASP) in the UAE: Selection Guide",
  datePublished: "2026-05-08",
  dateModified: "2026-05-08",
  author: { "@type": "Organization", name: "EInvoiceReadyUAE" },
  publisher: {
    "@type": "Organization",
    name: "EInvoiceReadyUAE",
    logo: { "@type": "ImageObject", url: "https://einvoice-ready.ae/logo.png" },
  },
  mainEntityOfPage: "https://einvoice-ready.ae/ratgeber/uae-asp-selection-guide",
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
        title="Choosing an Accredited Service Provider (ASP) in the UAE: Selection Guide"
        subtitle="By 30 October 2026 large taxpayers must appoint an ASP — the criteria that matter, the questions to ask, and the traps in pricing models."
        date="2026-05-08"
        readingTime={8}
      />

      <ArticleBody>
        <h2>What an ASP does</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Accreditation status</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>ERP connectivity</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Pricing models</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Question checklist</h2>
        <p>{/* TODO: Inhalt */}</p>

        <h2>Readiness before onboarding</h2>
        <p>{/* TODO: Inhalt */}</p>

        <Callout variant="info">
          {/* Skeleton-Artikel — Inhalt wird sukzessive ausgearbeitet. */}
          "Skeleton-Artikel — Inhalt sukzessive ergaenzen."
        </Callout>
      </ArticleBody>
    </article>
  );
}
