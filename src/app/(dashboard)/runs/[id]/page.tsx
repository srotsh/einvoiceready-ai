import { notFound } from "next/navigation";
import { createServerClient } from "@flow/db";
import type { Violation } from "@/lib/validations";
import type { ValidationRun } from "@/types";

function scoreColor(score: number | null): string {
  if (score == null) return "";
  if (score >= 85) return "text-emerald-700";
  if (score >= 60) return "text-amber-700";
  return "text-red-700";
}

export default async function RunDetailPage({ params }: { params: { id: string } }) {
  const supabase = createServerClient();
  const { data } = await supabase
    .from("validation_runs")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!data) notFound();
  const run = data as unknown as ValidationRun;
  const results = run.results;

  // Fix-list: group violations by rule code, ordered by frequency.
  const byCode = new Map<string, { sample: Violation; count: number; invoices: Set<string> }>();
  for (const v of results?.violations ?? []) {
    const e = byCode.get(v.code) ?? { sample: v, count: 0, invoices: new Set<string>() };
    e.count++;
    e.invoices.add(v.invoice_ref);
    byCode.set(v.code, e);
  }
  const fixList = [...byCode.values()].sort(
    (a, b) =>
      Number(b.sample.severity === "error") - Number(a.sample.severity === "error") || b.count - a.count
  );

  return (
    <main className="mx-auto max-w-4xl p-8 space-y-6">
      <header className="flex items-start justify-between border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold">{run.name}</h1>
          <p className="text-sm text-muted-foreground">
            {run.invoice_count} invoices · validated {new Date(run.created_at).toLocaleDateString("en-GB")}
          </p>
        </div>
        <a href={`/runs/${run.id}/pdf`} className="rounded-md border px-3 py-1 text-xs hover:bg-muted">
          Readiness report (PDF)
        </a>
      </header>

      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-lg border bg-card p-4">
          <div className={`text-2xl font-bold ${scoreColor(run.readiness_score)}`}>
            {run.readiness_score != null ? `${run.readiness_score} %` : "—"}
          </div>
          <div className="text-xs text-muted-foreground">Readiness score</div>
        </div>
        <Stat label="Pass" value={results?.invoices_passed ?? 0} tone="ok" />
        <Stat label="Warnings only" value={results?.invoices_warned ?? 0} tone="warn" />
        <Stat label="Would be rejected" value={results?.invoices_failed ?? 0} tone="bad" />
      </div>

      <section className="space-y-3">
        <h2 className="font-semibold">Prioritised fix-list</h2>
        {fixList.length === 0 ? (
          <div className="rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            No violations — this batch is PINT-AE-ready.
          </div>
        ) : (
          fixList.map(({ sample, count, invoices }) => (
            <div key={sample.code} className="rounded-md border bg-card p-4 space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${
                    sample.severity === "error" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {sample.code}
                </span>
                <span className="text-sm font-medium">{sample.message}</span>
              </div>
              <p className="text-sm text-muted-foreground">Fix: {sample.fix}</p>
              <p className="text-xs text-muted-foreground">
                {count} occurrence(s) in {invoices.size} invoice(s):{" "}
                <span className="font-mono">{[...invoices].slice(0, 8).join(", ")}{invoices.size > 8 ? ", …" : ""}</span>
              </p>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: "ok" | "warn" | "bad" }) {
  const color = tone === "ok" ? "text-emerald-700" : tone === "warn" ? "text-amber-700" : "text-red-700";
  return (
    <div className="rounded-lg border bg-card p-4">
      <div className={`text-2xl font-bold ${value > 0 || tone === "ok" ? color : ""}`}>{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
