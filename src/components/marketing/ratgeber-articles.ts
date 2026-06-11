/**
 * Single source of truth fuer alle Ratgeber-Artikel dieses Produkts.
 * AUTO-GENERATED aus shared-core/scripts/SEO_TOPICS.py — manuelle Edits
 * werden bei naechstem `pnpm gen:ratgeber` ueberschrieben.
 */

export type RatgeberCategory =
  | "Grundlagen"
  | "Recht"
  | "Beschluesse"
  | "Finanzen"
  | "Versammlung"
  | "Verwalter"
  | "Spezialthemen"
  | "Methoden"
  | "Branchen-Muster"
  | "Praxis"
  | "Guides"
  | "Technical";

export interface RatgeberArticle {
  slug: string;
  title: string;
  excerpt: string;
  readingTime: number;
  keyword: string;
  category: RatgeberCategory;
  isPillar: boolean;
}

export const RATGEBER_ARTICLES: RatgeberArticle[] = [
  {
    slug: 'uae-e-invoicing-requirements',
    title: 'UAE E-Invoicing: Requirements, Deadlines and How to Prepare (2026/2027)',
    excerpt: 'The UAE moves to Peppol-based e-invoicing — who must comply when, what PINT-AE means for your invoices, and the readiness checklist.',
    readingTime: 12,
    keyword: 'UAE e-invoicing requirements',
    category: 'Guides',
    isPillar: true,
  },
  {
    slug: 'pint-ae-validation-errors',
    title: 'PINT-AE Validation: The 12 Most Common Errors in UAE Invoice Data',
    excerpt: 'Missing TRNs, wrong VAT category codes, free-text where codes are required — the field-level errors that will block your e-invoices.',
    readingTime: 9,
    keyword: 'PINT-AE validation',
    category: 'Technical',
    isPillar: false,
  },
  {
    slug: 'uae-asp-selection-guide',
    title: 'Choosing an Accredited Service Provider (ASP) in the UAE: Selection Guide',
    excerpt: 'By 30 October 2026 large taxpayers must appoint an ASP — the criteria that matter, the questions to ask, and the traps in pricing models.',
    readingTime: 8,
    keyword: 'UAE ASP e-invoicing',
    category: 'Guides',
    isPillar: false,
  },
  {
    slug: 'erp-field-mapping-pint-ae',
    title: 'Mapping Your ERP Data to PINT-AE: A Practical Field Guide',
    excerpt: 'The data dictionary problem nobody warns you about — how to map ERP exports to PINT-AE elements and find the gaps early.',
    readingTime: 10,
    keyword: 'PINT-AE field mapping',
    category: 'Technical',
    isPillar: false,
  },
  {
    slug: 'uae-e-invoicing-accountants',
    title: 'UAE E-Invoicing for Accounting Firms: Turning the Mandate into a Service Line',
    excerpt: 'Hundreds of SME clients will ask the same question — how accounting firms run readiness assessments at scale and white-label the reports.',
    readingTime: 8,
    keyword: 'UAE e-invoicing accountants',
    category: 'Guides',
    isPillar: false,
  },
];
