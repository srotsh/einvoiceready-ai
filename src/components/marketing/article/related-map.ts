/**
 * AUTO-GENERATED via shared-core/scripts/gen-related-map.py
 * Cross-Reference-Map fuer Ratgeber-Artikel — Single source of truth fuer
 * <RelatedArticles slug="..." /> und <ConversionCTA slug="..." />.
 *
 * Heuristik: pro Slug 5 thematisch-naechste Slugs (Pillar + Kategorie-Cluster).
 * Manuelles Tuning: einfach diesen File neu schreiben oder ans Generator-Skript
 * weitergeben.
 */

export type ConversionVariant =
  | "protokoll"
  | "beschluss"
  | "finanzen"
  | "verwalter";

export interface RelatedConfig {
  related: string[];
  cta: ConversionVariant;
}

export const RELATED_MAP: Record<string, RelatedConfig> = {
  "uae-e-invoicing-requirements": {
    related: [
      "uae-asp-selection-guide",
      "uae-e-invoicing-accountants",
      "pint-ae-validation-errors",
      "erp-field-mapping-pint-ae",
    ],
    cta: "protokoll",
  },
  "pint-ae-validation-errors": {
    related: [
      "uae-e-invoicing-requirements",
      "erp-field-mapping-pint-ae",
      "uae-asp-selection-guide",
      "uae-e-invoicing-accountants",
    ],
    cta: "protokoll",
  },
  "uae-asp-selection-guide": {
    related: [
      "uae-e-invoicing-requirements",
      "uae-e-invoicing-accountants",
      "pint-ae-validation-errors",
      "erp-field-mapping-pint-ae",
    ],
    cta: "protokoll",
  },
  "erp-field-mapping-pint-ae": {
    related: [
      "uae-e-invoicing-requirements",
      "pint-ae-validation-errors",
      "uae-asp-selection-guide",
      "uae-e-invoicing-accountants",
    ],
    cta: "protokoll",
  },
  "uae-e-invoicing-accountants": {
    related: [
      "uae-e-invoicing-requirements",
      "uae-asp-selection-guide",
      "pint-ae-validation-errors",
      "erp-field-mapping-pint-ae",
    ],
    cta: "protokoll",
  },
};
