import Link from "next/link";
import { createServerClient } from "@flow/db";
import type { ValidationRun } from "@/types";

function scoreColor(score: number | null): string {
  if (score == null) return "";
  if (score >= 85) return "text-emerald-700";
  if (score >= 60) return "text-amber-700";
  return "text-red-700";
}

export default async function RunsPage() {
  const supabase = createServerClient();
  const { data } = await supabase
    .from("validation_runs")
    .select("*")
    .order("created_at", { ascending: false });

  const runs = (data ?? []) as ValidationRun[];

  return (
    <main className="p-8 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Validation runs</h1>
          <p className="text-sm text-muted-foreground">
            Re-validate monthly until go-live — new customers and products reintroduce errors.
          </p>
        </div>
        <Link
          href="/runs/new"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          New run
        </Link>
      </header>

      {runs.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground">
          No runs yet. Export 20 representative invoices from your ERP (include
          credit notes, foreign currency and zero-rated cases) and validate them.
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Run</th>
                <th className="px-4 py-3">Invoices</th>
                <th className="px-4 py-3">Pass / Warn / Fail</th>
                <th className="px-4 py-3">Readiness</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {runs.map((r) => (
                <tr key={r.id} className="border-t hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <Link href={`/runs/${r.id}`} className="font-medium text-primary hover:underline">
                      {r.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{r.invoice_count}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {r.results
                      ? `${r.results.invoices_passed} / ${r.results.invoices_warned} / ${r.results.invoices_failed}`
                      : "—"}
                  </td>
                  <td className={`px-4 py-3 font-semibold ${scoreColor(r.readiness_score)}`}>
                    {r.readiness_score != null ? `${r.readiness_score} %` : "—"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(r.created_at).toLocaleDateString("en-GB")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
