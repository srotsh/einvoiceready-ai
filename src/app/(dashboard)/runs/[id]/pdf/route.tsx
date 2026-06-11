import { createServerClient } from "@flow/db";
import { renderToBuffer } from "@flow/pdf";
import { getProductSubscription, getApiIdentity } from "@flow/core";
import { ReadinessReportDoc, type FixListEntry } from "@/lib/pdf/readiness-report-doc";
import type { Violation } from "@/lib/validations";
import type { ValidationRun } from "@/types";

export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const identity = await getApiIdentity();
  if (!identity) return new Response("Not signed in.", { status: 401 });

  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("validation_runs")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error || !data?.results) {
    return new Response("Run not found or not yet validated", { status: 404 });
  }
  const run = data as unknown as ValidationRun;

  const byCode = new Map<string, { sample: Violation; count: number; invoices: Set<string> }>();
  for (const v of run.results!.violations) {
    const e = byCode.get(v.code) ?? { sample: v, count: 0, invoices: new Set<string>() };
    e.count++;
    e.invoices.add(v.invoice_ref);
    byCode.set(v.code, e);
  }
  const fixList: FixListEntry[] = [...byCode.values()]
    .sort(
      (a, b) =>
        Number(b.sample.severity === "error") - Number(a.sample.severity === "error") || b.count - a.count
    )
    .map((e) => ({ sample: e.sample, count: e.count, invoiceCount: e.invoices.size }));

  // Free plan → watermark (white-label letterhead is the Pro upsell).
  const sub = await getProductSubscription(identity.accountId, "einvoiceready");
  const showWatermark = sub.plan === "free";

  const buffer = await renderToBuffer(
    <ReadinessReportDoc
      run={run}
      fixList={fixList}
      erstelltAm={new Date(run.created_at).toLocaleDateString("en-GB")}
      showWatermark={showWatermark}
    />
  );

  const filename = `readiness-report-${run.name.replaceAll(" ", "-").toLowerCase()}.pdf`;
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
