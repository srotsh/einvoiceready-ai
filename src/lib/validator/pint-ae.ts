import {
  CSV_COLUMNS,
  VAT_CATEGORIES,
  type InvoiceRecord,
  type RunResults,
  type Violation,
} from "@/lib/validations";

/**
 * Deterministic PINT-AE readiness validator.
 *
 * Rule set covers the most common UAE e-invoicing data errors (schema-level
 * and UAE VAT business rules). This is a READINESS check on exported ERP
 * data — the authoritative validation happens at the ASP/Peppol layer.
 * No LLM involved anywhere in this module.
 */

const TRN_RE = /^\d{15}$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const CURRENCY_RE = /^[A-Z]{3}$/;
/** UNCL4461 payment means: structured numeric codes. */
const PAYMENT_MEANS_RE = /^\d{1,3}$/;
const AMOUNT_TOLERANCE = 0.01;

function num(value: string): number | null {
  if (!value.trim()) return null;
  const n = Number(value.replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

export function validateInvoice(inv: InvoiceRecord): Violation[] {
  const v: Violation[] = [];
  const ref = inv.invoice_number;
  const add = (code: string, field: string, severity: Violation["severity"], message: string, fix: string) =>
    v.push({ code, field, severity, message, fix, invoice_ref: ref });

  // TRN rules
  if (!TRN_RE.test(inv.seller_trn)) {
    add("TRN-01", "seller_trn", "error",
      "Seller TRN missing or not a 15-digit number.",
      "Add the 15-digit Tax Registration Number to your company master data.");
  }
  if (!inv.buyer_trn) {
    add("TRN-02", "buyer_trn", "warning",
      "Buyer TRN missing — required for B2B invoices under the mandate.",
      "Collect the buyer's TRN in the customer master record (B2C is exempt).");
  } else if (!TRN_RE.test(inv.buyer_trn)) {
    add("TRN-03", "buyer_trn", "error",
      "Buyer TRN is not a valid 15-digit number.",
      "Correct the TRN format in the customer master record.");
  }

  // VAT category rules
  if (!VAT_CATEGORIES.includes(inv.vat_category as never)) {
    add("VAT-01", "vat_category", "error",
      `VAT category "${inv.vat_category || "(empty)"}" is not a valid UNCL5305 code (S, Z, E, O, AE).`,
      "Map your internal tax codes to the UNCL5305 code list.");
  }
  if ((inv.vat_category === "Z" || inv.vat_category === "E") && !inv.exemption_reason_code) {
    add("VAT-02", "exemption_reason_code", "error",
      "Zero-rated/exempt invoice without an exemption reason code (BT-121).",
      "Provide the applicable exemption reason code for every Z/E invoice.");
  }
  if (inv.vat_category === "AE") {
    const vat = num(inv.vat_amount);
    if (vat !== null && Math.abs(vat) > AMOUNT_TOLERANCE) {
      add("VAT-03", "vat_amount", "error",
        "Reverse-charge invoice carries a VAT amount — under reverse charge the buyer accounts for VAT.",
        "Set the VAT amount to 0 and flag the transaction as reverse charge.");
    }
  }

  // Arithmetic
  const net = num(inv.net_amount);
  const vat = num(inv.vat_amount);
  const total = num(inv.total_amount);
  if (net === null || vat === null || total === null) {
    add("AMT-01", "net_amount/vat_amount/total_amount", "error",
      "Amount fields missing or not numeric.",
      "Export net, VAT and total amounts as plain numbers.");
  } else if (Math.abs(net + vat - total) > AMOUNT_TOLERANCE) {
    add("AMT-02", "total_amount", "error",
      `Net (${net.toFixed(2)}) + VAT (${vat.toFixed(2)}) does not equal total (${total.toFixed(2)}).`,
      "Fix rounding: totals must add up within 0.01.");
  }

  // Currency
  if (!CURRENCY_RE.test(inv.currency)) {
    add("CUR-01", "currency", "error",
      "Currency code missing or not ISO 4217 (e.g. AED, USD).",
      "Export the 3-letter ISO currency code on every invoice.");
  } else if (inv.currency !== "AED" && !inv.tax_total_aed.trim()) {
    add("CUR-02", "tax_total_aed", "error",
      "Foreign-currency invoice without the VAT total in AED.",
      "Provide the tax total converted to AED on FX invoices.");
  }

  // Credit notes
  if (inv.invoice_type === "381" && !inv.original_invoice_ref.trim()) {
    add("REF-01", "original_invoice_ref", "error",
      "Credit note without a reference to the original invoice.",
      "Always carry the original invoice number on credit notes.");
  }

  // Dates
  if (!ISO_DATE_RE.test(inv.issue_date)) {
    add("DAT-01", "issue_date", "error",
      `Issue date "${inv.issue_date || "(empty)"}" is not in YYYY-MM-DD format.`,
      "Export dates in ISO format (YYYY-MM-DD).");
  }

  // Structured codes
  if (!inv.unit_code.trim()) {
    add("UOM-01", "unit_code", "warning",
      "Unit-of-measure code missing.",
      "Add UN/ECE Rec 20 unit codes (e.g. C62, KGM) to your product master.");
  }
  if (inv.payment_means_code.trim() && !PAYMENT_MEANS_RE.test(inv.payment_means_code)) {
    add("PAY-01", "payment_means_code", "warning",
      "Payment means is free text instead of a structured code.",
      "Map payment terms to UNCL4461 codes (e.g. 30 = credit transfer).");
  }
  if (!inv.buyer_peppol_id.trim()) {
    add("PEP-01", "buyer_peppol_id", "warning",
      "Buyer electronic address (Peppol participant ID) missing.",
      "Plan a master-data field for every customer's Peppol ID — usually it exists nowhere yet.");
  }

  return v;
}

export function validateBatch(invoices: InvoiceRecord[]): RunResults {
  const violations = invoices.flatMap(validateInvoice);
  const byInvoice = new Map<string, Violation[]>();
  for (const v of violations) {
    const list = byInvoice.get(v.invoice_ref) ?? [];
    list.push(v);
    byInvoice.set(v.invoice_ref, list);
  }
  let failed = 0;
  let warned = 0;
  for (const inv of invoices) {
    const list = byInvoice.get(inv.invoice_number) ?? [];
    if (list.some((x) => x.severity === "error")) failed++;
    else if (list.length > 0) warned++;
  }
  return {
    violations,
    invoices_passed: invoices.length - failed - warned,
    invoices_failed: failed,
    invoices_warned: warned,
  };
}

/**
 * Readiness score 0–100: share of clean invoices, with warnings counting half.
 */
export function readinessScore(results: RunResults): number {
  const total = results.invoices_passed + results.invoices_failed + results.invoices_warned;
  if (total === 0) return 0;
  return Math.round(((results.invoices_passed + results.invoices_warned * 0.5) / total) * 100);
}

/** Minimal CSV parser: auto-detects , or ; delimiter, supports quoted fields. */
export function parseCsv(text: string): { records: InvoiceRecord[]; errors: string[] } {
  const lines = text.replace(/^﻿/, "").split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return { records: [], errors: ["CSV needs a header row and at least one invoice row."] };

  const delimiter = (lines[0].match(/;/g)?.length ?? 0) >= (lines[0].match(/,/g)?.length ?? 0) ? ";" : ",";

  const split = (line: string): string[] => {
    const out: string[] = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === delimiter && !inQuotes) {
        out.push(cur);
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur);
    return out.map((s) => s.trim());
  };

  const header = split(lines[0]).map((h) => h.toLowerCase().replace(/\s+/g, "_"));
  const errors: string[] = [];
  if (!header.includes("invoice_number")) {
    return { records: [], errors: ["Column 'invoice_number' is required. Expected columns: " + CSV_COLUMNS.join(", ")] };
  }

  const records: InvoiceRecord[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cells = split(lines[i]);
    const raw: Record<string, string> = {};
    header.forEach((h, idx) => {
      raw[h] = cells[idx] ?? "";
    });
    if (!raw.invoice_number) {
      errors.push(`Row ${i + 1}: missing invoice_number — skipped.`);
      continue;
    }
    const rec = Object.fromEntries(
      CSV_COLUMNS.map((c) => [c, raw[c] ?? ""])
    ) as unknown as InvoiceRecord;
    if (!rec.invoice_type) rec.invoice_type = "380";
    records.push(rec);
  }
  return { records, errors };
}
