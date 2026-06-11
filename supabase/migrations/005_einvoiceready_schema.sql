-- EInvoiceReadyUAE — product schema.
-- Requires 001_engine_schema.sql (accounts, users, RLS pattern).

-- Validation runs: one uploaded batch of invoices, validated against the
-- PINT-AE rule set. Violations live structured in results (Zod-validated);
-- the readiness score is computed DETERMINISTICALLY in lib/validator/pint-ae.ts.
create table if not exists validation_runs (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts(id) on delete cascade,
  name text not null,
  source_format text not null default 'csv' check (source_format in ('csv')),
  invoice_count int not null default 0,
  results jsonb,
  readiness_score int,
  created_at timestamptz default now()
);
create index if not exists idx_validation_runs_account on validation_runs(account_id, created_at desc);

-- RLS (engine standard pattern)
alter table validation_runs enable row level security;

create policy validation_runs_account on validation_runs
  using (account_id in (select account_id from users where id = auth.uid()))
  with check (account_id in (select account_id from users where id = auth.uid()));
