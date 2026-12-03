import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * Selar payment confirmation. Plan activation happens ONLY here (server-to-server, shared secret),
 * never from a browser redirect. Configure the Selar webhook URL as:
 *   https://YOUR-DOMAIN/api/selar/webhook?secret=<SELAR_WEBHOOK_SECRET>
 * NOTE: Selar's exact payload shape must be confirmed against your Selar dashboard; this handler reads the
 * buyer email and the paid amount / product URL from common field names and maps them to a plan.
 */
const BY_AMOUNT: Record<string, "starter" | "pro" | "team"> = { "47": "starter", "57": "pro", "97": "team" };
const pick = (o: any, keys: string[]) => keys.map((k) => k.split(".").reduce((a: any, p) => a?.[p], o)).find((v) => v !== undefined && v !== null && v !== "");

export async function POST(req: Request) {
  const secret = process.env.SELAR_WEBHOOK_SECRET, url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !key || !url) return NextResponse.json({ error: "Payment webhook is not configured" }, { status: 501 });
  if (new URL(req.url).searchParams.get("secret") !== secret) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null); if (!body) return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  const email = String(pick(body, ["email", "customer.email", "buyer.email", "data.email", "data.customer.email"]) ?? "").toLowerCase();
  const amount = String(Math.round(Number(pick(body, ["amount", "total", "price", "data.amount", "data.total"]) ?? NaN)));
  const text = JSON.stringify(body); const plan = BY_AMOUNT[amount] ?? (/57plan/.test(text) ? "pro" : /97plan/.test(text) ? "team" : /47plan/.test(text) ? "starter" : null);
  const ref = String(pick(body, ["reference", "order_id", "id", "data.reference", "data.id"]) ?? "");
  const status = String(pick(body, ["status", "data.status", "event"]) ?? "").toLowerCase();
  if (!email || !plan || !ref) return NextResponse.json({ error: "Could not identify buyer email, plan or reference" }, { status: 422 });
  if (status && !/(success|paid|complete|confirm)/.test(status)) return NextResponse.json({ ignored: true });
  const sb = createClient(url, key, { auth: { persistSession: false } });
  const { error: dup } = await sb.from("ov_payment_events").insert({ provider: "selar", ref, email, plan, raw: body });
  if (dup) return NextResponse.json({ ok: true, duplicate: true });
  const { error: rpcErr } = await sb.rpc("ov_activate_plan", { p_email: email, p_plan: plan, p_ref: ref, p_by: "webhook" });
  if (rpcErr) return NextResponse.json({ ok: true, pending: "No account with that email yet; activate manually with ov_activate_plan()" });
  return NextResponse.json({ ok: true, plan });
}
