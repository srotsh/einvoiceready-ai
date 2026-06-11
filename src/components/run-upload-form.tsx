"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CSV_COLUMNS } from "@/lib/validations";
import { createRunAction } from "@/app/(dashboard)/runs/new/actions";

export function RunUploadForm() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="space-y-5 rounded-md border bg-card p-6"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        const fd = new FormData(e.currentTarget);
        startTransition(async () => {
          const res = await createRunAction(fd);
          if (res.error) {
            setError(res.error);
            return;
          }
          router.push(`/runs/${res.id}`);
        });
      }}
    >
      <div className="space-y-2">
        <label className="text-sm font-medium">Run name</label>
        <input
          name="name"
          placeholder="e.g. June export — sample 20 invoices"
          className="w-full rounded-md border px-3 py-2 text-sm"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Invoice CSV (one row per invoice)</label>
        <input name="csv" type="file" accept=".csv,text/csv" className="w-full text-sm" />
        <p className="text-xs text-muted-foreground">… or paste CSV content below:</p>
        <textarea
          name="csv_text"
          rows={6}
          placeholder={"invoice_number,issue_date,currency,seller_trn,...\nINV-1,2026-06-01,AED,100000000000003,..."}
          className="w-full rounded-md border px-3 py-2 font-mono text-xs"
        />
      </div>

      <details className="text-xs text-muted-foreground">
        <summary className="cursor-pointer font-medium">Expected columns (any order)</summary>
        <p className="mt-2 font-mono leading-relaxed">{CSV_COLUMNS.join(", ")}</p>
        <p className="mt-1">
          Unknown columns are ignored, missing ones are treated as empty (and flagged
          by the rules where required). Best input: 20 representative invoices incl.
          credit notes, FX and zero-rated cases.
        </p>
      </details>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
      >
        {pending ? "Validating…" : "Validate against PINT-AE"}
      </button>
    </form>
  );
}
