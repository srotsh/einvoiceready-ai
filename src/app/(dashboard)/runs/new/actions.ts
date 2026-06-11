"use server";

import { revalidatePath } from "next/cache";
import { tryGetAccount } from "@/lib/server-auth";
import { createServerClient } from "@flow/db";
import { auditLog, checkUsageLimit, recordUsage } from "@flow/core";
import { parseCsv, readinessScore, validateBatch } from "@/lib/validator/pint-ae";

const MAX_CSV_BYTES = 5 * 1024 * 1024;
const MAX_INVOICES = 1000;

/**
 * Runs a validation batch: parse CSV → PINT-AE rules → store results.
 * Fully deterministic and synchronous — no LLM, no async generation step.
 */
export async function createRunAction(formData: FormData) {
  const auth = await tryGetAccount();
  if (!auth) return { error: "Not signed in." };
  const { account, user } = auth;

  const name = String(formData.get("name") ?? "").trim() || `Run ${new Date().toISOString().slice(0, 10)}`;
  const file = formData.get("csv") as File | null;
  const pasted = String(formData.get("csv_text") ?? "");

  let csv = pasted;
  if (file && file.size > 0) {
    if (file.size > MAX_CSV_BYTES) return { error: "CSV exceeds 5 MB." };
    csv = Buffer.from(await file.arrayBuffer()).toString("utf-8");
  }
  if (!csv.trim()) return { error: "Please upload or paste a CSV export." };

  // Plan limit: one run consumes one unit per started batch.
  const usage = await checkUsageLimit(account.id, "einvoiceready");
  if (!usage.allowed) {
    return { error: `Monthly limit reached (${usage.used}/${usage.limit}, plan ${usage.plan}). Please upgrade.` };
  }

  const { records, errors } = parseCsv(csv);
  if (records.length === 0) {
    return { error: errors[0] ?? "No invoice rows found in the CSV." };
  }
  if (records.length > MAX_INVOICES) {
    return { error: `Too many rows (${records.length}). Limit per run: ${MAX_INVOICES}.` };
  }

  const results = validateBatch(records);
  const score = readinessScore(results);

  const supabase = createServerClient();
  const { data: row, error } = await supabase
    .from("validation_runs")
    .insert({
      account_id: account.id,
      name,
      source_format: "csv",
      invoice_count: records.length,
      results,
      readiness_score: score,
    })
    .select("id")
    .single();
  if (error) return { error: error.message };

  await recordUsage({
    accountId: account.id,
    userId: user.id,
    product: "einvoiceready",
    eventType: "validation-run",
    metadata: { run_id: row.id as string, invoices: records.length, score },
  });

  await auditLog({
    accountId: account.id,
    userId: user.id,
    product: "einvoiceready",
    action: "validation_run",
    entityType: "validation_run",
    entityId: row.id as string,
    metadata: { invoices: records.length, score, parse_warnings: errors.length },
  });

  revalidatePath("/runs");
  return { id: row.id as string, parseWarnings: errors };
}
