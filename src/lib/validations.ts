import { z } from "zod";

/**
 * Domain model of the PINT-AE readiness validation.
 *
 * One uploaded CSV row = one invoice (aggregate level for the readiness
 * check). Violations and the readiness score are computed DETERMINISTICALLY
 * in lib/validator/pint-ae.ts — never by an LLM.
 */

/** UNCL5305 VAT category codes relevant for the UAE. */
export const VAT_CATEGORIES = ["S", "Z", "E", "O", "AE"] as const;
export type VatCategory = (typeof VAT_CATEGORIES)[number];

export const VAT_CATEGORY_LABELS: Record<VatCategory, string> = {
  S: "Standard rate (5 %)",
  Z: "Zero-rated",
  E: "Exempt",
  O: "Out of scope",
  AE: "Reverse charge",
};

/** One invoice record as parsed from the uploaded CSV. */
export const InvoiceRecordSchema = z.object({
  invoice_number: z.string().min(1),
  /** UNCL1001: 380 = invoice, 381 = credit note. */
  invoice_type: z.string().default("380"),
  issue_date: z.string().default(""),
  currency: z.string().default(""),
  seller_trn: z.string().default(""),
  buyer_trn: z.string().default(""),
  buyer_peppol_id: z.string().default(""),
  vat_category: z.string().default(""),
  exemption_reason_code: z.string().default(""),
  net_amount: z.string().default(""),
  vat_amount: z.string().default(""),
  total_amount: z.string().default(""),
  unit_code: z.string().default(""),
  payment_means_code: z.string().default(""),
  original_invoice_ref: z.string().default(""),
  tax_total_aed: z.string().default(""),
});
export type InvoiceRecord = z.infer<typeof InvoiceRecordSchema>;

/** Expected CSV columns (header row), in any order. */
export const CSV_COLUMNS = Object.keys(InvoiceRecordSchema.shape) as Array<keyof InvoiceRecord>;

export const SEVERITIES = ["error", "warning"] as const;
export type Severity = (typeof SEVERITIES)[number];

export const ViolationSchema = z.object({
  /** Stable rule code, e.g. "TRN-01". */
  code: z.string(),
  field: z.string(),
  severity: z.enum(SEVERITIES),
  message: z.string(),
  fix: z.string(),
  invoice_ref: z.string(),
});
export type Violation = z.infer<typeof ViolationSchema>;

export const RunResultsSchema = z.object({
  violations: z.array(ViolationSchema),
  invoices_passed: z.number().int().min(0),
  invoices_failed: z.number().int().min(0),
  invoices_warned: z.number().int().min(0),
});
export type RunResults = z.infer<typeof RunResultsSchema>;
