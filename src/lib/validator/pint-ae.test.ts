import { describe, expect, it } from "vitest";
import { parseCsv, readinessScore, validateBatch, validateInvoice } from "./pint-ae";
import type { InvoiceRecord } from "@/lib/validations";

const CLEAN: InvoiceRecord = {
  invoice_number: "INV-1",
  invoice_type: "380",
  issue_date: "2026-06-01",
  currency: "AED",
  seller_trn: "100000000000003",
  buyer_trn: "100000000000004",
  buyer_peppol_id: "0235:100000000000004",
  vat_category: "S",
  exemption_reason_code: "",
  net_amount: "100.00",
  vat_amount: "5.00",
  total_amount: "105.00",
  unit_code: "C62",
  payment_means_code: "30",
  original_invoice_ref: "",
  tax_total_aed: "",
};

describe("validateInvoice", () => {
  it("clean invoice → no violations", () => {
    expect(validateInvoice(CLEAN)).toEqual([]);
  });

  it("missing seller TRN → TRN-01 error", () => {
    const v = validateInvoice({ ...CLEAN, seller_trn: "" });
    expect(v.map((x) => x.code)).toContain("TRN-01");
  });

  it("missing buyer TRN → TRN-02 warning only", () => {
    const v = validateInvoice({ ...CLEAN, buyer_trn: "" });
    expect(v).toHaveLength(1);
    expect(v[0]).toMatchObject({ code: "TRN-02", severity: "warning" });
  });

  it("invalid VAT category → VAT-01", () => {
    const v = validateInvoice({ ...CLEAN, vat_category: "STD" });
    expect(v.map((x) => x.code)).toContain("VAT-01");
  });

  it("zero-rated without exemption reason → VAT-02", () => {
    const v = validateInvoice({ ...CLEAN, vat_category: "Z", vat_amount: "0", total_amount: "100.00" });
    expect(v.map((x) => x.code)).toContain("VAT-02");
  });

  it("reverse charge with VAT amount → VAT-03", () => {
    const v = validateInvoice({ ...CLEAN, vat_category: "AE" });
    expect(v.map((x) => x.code)).toContain("VAT-03");
  });

  it("arithmetic mismatch → AMT-02", () => {
    const v = validateInvoice({ ...CLEAN, total_amount: "104.00" });
    expect(v.map((x) => x.code)).toContain("AMT-02");
  });

  it("rounding within tolerance passes", () => {
    const v = validateInvoice({ ...CLEAN, total_amount: "105.005" });
    expect(v.map((x) => x.code)).not.toContain("AMT-02");
  });

  it("FX invoice without AED tax total → CUR-02", () => {
    const v = validateInvoice({ ...CLEAN, currency: "USD" });
    expect(v.map((x) => x.code)).toContain("CUR-02");
  });

  it("credit note without original ref → REF-01", () => {
    const v = validateInvoice({ ...CLEAN, invoice_type: "381" });
    expect(v.map((x) => x.code)).toContain("REF-01");
  });

  it("non-ISO date → DAT-01", () => {
    const v = validateInvoice({ ...CLEAN, issue_date: "01.06.2026" });
    expect(v.map((x) => x.code)).toContain("DAT-01");
  });

  it("free-text payment means → PAY-01 warning", () => {
    const v = validateInvoice({ ...CLEAN, payment_means_code: "30 days net" });
    expect(v.find((x) => x.code === "PAY-01")?.severity).toBe("warning");
  });
});

describe("validateBatch + readinessScore", () => {
  it("aggregates pass/warn/fail and scores", () => {
    const results = validateBatch([
      CLEAN,
      { ...CLEAN, invoice_number: "INV-2", buyer_trn: "" }, // warning only
      { ...CLEAN, invoice_number: "INV-3", seller_trn: "" }, // error
    ]);
    expect(results.invoices_passed).toBe(1);
    expect(results.invoices_warned).toBe(1);
    expect(results.invoices_failed).toBe(1);
    expect(readinessScore(results)).toBe(50);
  });

  it("empty batch scores 0", () => {
    expect(readinessScore(validateBatch([]))).toBe(0);
  });
});

describe("parseCsv", () => {
  it("parses comma CSV with header in any order", () => {
    const { records, errors } = parseCsv(
      "invoice_number,seller_trn,currency\nINV-9,100000000000003,AED"
    );
    expect(errors).toEqual([]);
    expect(records).toHaveLength(1);
    expect(records[0].invoice_number).toBe("INV-9");
    expect(records[0].invoice_type).toBe("380");
  });

  it("parses semicolon CSV with quoted fields", () => {
    const { records } = parseCsv(
      'invoice_number;total_amount\n"INV-10";"1.234,50"'
    );
    expect(records[0].total_amount).toBe("1.234,50");
  });

  it("rejects CSV without invoice_number column", () => {
    const { records, errors } = parseCsv("foo,bar\n1,2");
    expect(records).toEqual([]);
    expect(errors[0]).toContain("invoice_number");
  });
});
