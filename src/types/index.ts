import type { RunResults } from "@/lib/validations";

export interface ValidationRun {
  id: string;
  account_id: string;
  name: string;
  source_format: "csv";
  invoice_count: number;
  results: RunResults | null;
  readiness_score: number | null;
  created_at: string;
}
