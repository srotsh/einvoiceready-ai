import { NextResponse } from "next/server";
import { createServiceClient } from "@flow/db";
import { isAuthorizedCron } from "@flow/storage";
import { sendEmail, escapeHtml } from "@flow/email";

export const runtime = "nodejs";
export const maxDuration = 120;

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://einvoice-ready.ae";

interface DripStep {
  step: number;
  daysAfterSignup: number;
  subject: string;
  html: (name: string) => string;
}

const btn = (href: string, label: string) =>
  `<p style="margin:24px 0"><a href="${href}" style="background:#1d4ed8;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">${label}</a></p>`;

const wrap = (inner: string) =>
  `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0f172a">${inner}</div>`;

/** Trial/onboarding sequence: D0 welcome, D2 nudge, D7 case example, D12 close. */
const STEPS: DripStep[] = [
  {
    step: 0,
    daysAfterSignup: 0,
    subject: "Welcome — your first PINT-AE validation in 10 minutes",
    html: (name) =>
      wrap(`<h1 style="font-size:18px">Welcome, ${escapeHtml(name)}</h1>
<p>How to start: export 20 representative invoices from your ERP (include
credit notes, foreign currency and zero-rated cases), upload the CSV and get
a field-level fix-list instantly. 3 validations are free.</p>
${btn(`${APP_URL}/runs/new`, "Run your first validation")}`),
  },
  {
    step: 1,
    daysAfterSignup: 2,
    subject: "No export yet? Paste 5 invoices and see your gaps",
    html: (name) =>
      wrap(`<h1 style="font-size:18px">Hello ${escapeHtml(name)}</h1>
<p>You don't need a perfect export — paste a handful of invoice rows and the
validator shows you exactly which master data is missing (TRNs, tax-code
mapping, unit codes). Master data fixes solve 80&nbsp;% of findings.</p>
${btn(`${APP_URL}/runs/new`, "Paste sample invoices")}`),
  },
  {
    step: 2,
    daysAfterSignup: 7,
    subject: "Case example: from 54 % to 97 % readiness in two weeks",
    html: (name) =>
      wrap(`<h1 style="font-size:18px">Hello ${escapeHtml(name)}</h1>
<p>A Dubai trading company validated 200 invoices: readiness 54&nbsp;%. The
fix-list pointed to missing buyer TRNs and unmapped tax codes. After a
master-data sprint, the re-run scored 97&nbsp;% — before they even shortlisted
an ASP. That is the right order: know your gaps, then choose the provider.</p>
${btn(`${APP_URL}/runs/new`, "Validate your invoices")}`),
  },
  {
    step: 3,
    daysAfterSignup: 12,
    subject: "30 October 2026: ASP deadline for large taxpayers — your status?",
    html: (name) =>
      wrap(`<h1 style="font-size:18px">Hello ${escapeHtml(name)}</h1>
<p>Wave 1 must appoint an Accredited Service Provider by 30 October 2026 and
go live on 1 January 2027 — everyone else follows by July 2027. With the
Starter plan (from AED&nbsp;315/month) you validate up to 100 invoices per
month and track your readiness score until go-live. Accounting firms:
the Pro plan white-labels reports for all your clients.</p>
${btn(`${APP_URL}/preise`, "See plans")}`),
  },
];

export async function GET(req: Request) {
  if (!isAuthorizedCron(req)) {
    return new Response("Unauthorized", { status: 401 });
  }

  const admin = createServiceClient();
  const { data: users } = await admin
    .from("users")
    .select("id, account_id, full_name, created_at")
    .gte("created_at", new Date(Date.now() - 21 * 86400_000).toISOString());

  let sent = 0;
  for (const u of users ?? []) {
    const ageDays = (Date.now() - new Date(u.created_at).getTime()) / 86400_000;
    const due = STEPS.filter((s) => ageDays >= s.daysAfterSignup);
    if (due.length === 0) continue;

    const { data: log } = await admin
      .from("user_drip_log")
      .select("step")
      .eq("user_id", u.id);
    const sentSteps = new Set((log ?? []).map((l) => l.step));
    const next = due.find((s) => !sentSteps.has(s.step));
    if (!next) continue;

    const { data: authUser } = await admin.auth.admin.getUserById(u.id);
    const email = authUser?.user?.email;
    if (!email) continue;

    const res = await sendEmail({
      to: email,
      subject: next.subject,
      html: next.html(u.full_name || "and welcome"),
    });
    if (res.status === "sent") {
      await admin.from("user_drip_log").insert({
        user_id: u.id,
        account_id: u.account_id,
        step: next.step,
      });
      sent++;
    }
  }

  return NextResponse.json({ ok: true, emailsSent: sent });
}
