import * as React from "react";
import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  LetterheadHeader,
  FooterWithPageNumbers,
  Watermark,
} from "@flow/pdf";
import type { Violation } from "@/lib/validations";
import type { ValidationRun } from "@/types";

const s = StyleSheet.create({
  page: { padding: 40, paddingBottom: 60, fontSize: 9, color: "#0f172a", lineHeight: 1.4 },
  h2: { fontSize: 12, fontWeight: "bold", marginTop: 14, marginBottom: 6 },
  meta: { fontSize: 9, color: "#475569", marginBottom: 2 },
  summaryRow: { flexDirection: "row", gap: 12, marginTop: 12 },
  summaryBox: { borderWidth: 0.5, borderColor: "#cbd5e1", borderRadius: 4, padding: 10, flex: 1 },
  big: { fontSize: 16, fontWeight: "bold" },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f1f5f9",
    borderBottomWidth: 0.5,
    borderColor: "#cbd5e1",
    fontWeight: "bold",
    fontSize: 8,
  },
  tableRow: { flexDirection: "row", borderBottomWidth: 0.5, borderColor: "#e2e8f0", fontSize: 8 },
  cell: { padding: 4 },
  error: { color: "#b91c1c", fontWeight: "bold" },
  warning: { color: "#b45309" },
});

const FOOTER_NOTE =
  "Created with EInvoiceReadyUAE. Readiness assessment on exported data — authoritative validation happens at the ASP/Peppol layer.";

export interface FixListEntry {
  sample: Violation;
  count: number;
  invoiceCount: number;
}

export function ReadinessReportDoc(props: {
  run: ValidationRun;
  fixList: FixListEntry[];
  erstelltAm: string;
  firmName?: string;
  showWatermark: boolean;
}) {
  const { run, fixList } = props;
  const r = run.results;

  return (
    <Document>
      <Page size="A4" style={s.page}>
        {props.showWatermark && <Watermark text="DRAFT" />}
        <LetterheadHeader
          firmName={props.firmName ?? "EInvoiceReadyUAE"}
          documentTitle="UAE E-Invoicing Readiness Report"
          documentSubtitle={`PINT-AE validation · ${run.name}`}
          date={props.erstelltAm}
        />

        <Text style={s.h2}>Summary</Text>
        <Text style={s.meta}>
          {run.invoice_count} invoices validated against the PINT-AE rule set and UAE VAT rules.
        </Text>

        <View style={s.summaryRow}>
          <View style={s.summaryBox}>
            <Text style={s.big}>{run.readiness_score != null ? `${run.readiness_score} %` : "—"}</Text>
            <Text>Readiness score</Text>
          </View>
          <View style={s.summaryBox}>
            <Text style={s.big}>{r?.invoices_passed ?? 0}</Text>
            <Text>Pass</Text>
          </View>
          <View style={s.summaryBox}>
            <Text style={[s.big, s.warning]}>{r?.invoices_warned ?? 0}</Text>
            <Text>Warnings only</Text>
          </View>
          <View style={s.summaryBox}>
            <Text style={[s.big, s.error]}>{r?.invoices_failed ?? 0}</Text>
            <Text>Would be rejected</Text>
          </View>
        </View>

        <Text style={s.h2}>Prioritised fix-list</Text>
        {fixList.length === 0 ? (
          <Text style={s.meta}>No violations — this batch is PINT-AE-ready.</Text>
        ) : (
          <>
            <View style={s.tableHeader}>
              <Text style={[s.cell, { width: "10%" }]}>Rule</Text>
              <Text style={[s.cell, { width: "38%" }]}>Finding</Text>
              <Text style={[s.cell, { width: "38%" }]}>Recommended fix</Text>
              <Text style={[s.cell, { width: "14%" }]}>Invoices</Text>
            </View>
            {fixList.map(({ sample, invoiceCount }) => (
              <View key={sample.code} style={s.tableRow}>
                <Text style={[s.cell, { width: "10%" }, sample.severity === "error" ? s.error : s.warning]}>
                  {sample.code}
                </Text>
                <Text style={[s.cell, { width: "38%" }]}>{sample.message}</Text>
                <Text style={[s.cell, { width: "38%" }]}>{sample.fix}</Text>
                <Text style={[s.cell, { width: "14%" }]}>{invoiceCount}</Text>
              </View>
            ))}
          </>
        )}

        <Text style={[s.meta, { marginTop: 14 }]}>
          Next steps: fix master data first (TRNs, tax-code mapping, unit codes) — it
          typically resolves the majority of findings. Re-validate monthly until go-live.
        </Text>
        <FooterWithPageNumbers customNote={FOOTER_NOTE} />
      </Page>
    </Document>
  );
}
