import "server-only";
import seed from "./seed.json";
import { supabaseServer } from "./supabase/server";
import { creditsFor } from "./content/site";

export type Project = { id: number; name: string; registry: string; registry_id: string; country_code: string; country: string; project_type: string; vintage: number; volume_kt: number; status: string; rating: string; score: number; price_usd: number; summary: string };
export type Country = { code: string; name: string; risk_index: number; factors: Record<string, number>; authorisation: string; ca_ready: boolean };
export type SeriesRow = { month: string; project_type: string; tier: string; price_usd: number; issuance_kt: number; retirements_kt: number };
export type News = { id: number; date: string; tags: string[]; title: string; take: string };

/** Reads reference data from Supabase; falls back to the bundled sample if the tables are not installed yet. */
async function ref<T>(table: string, fallback: T[], order?: string): Promise<{ rows: T[]; live: boolean }> {
  try {
    const sb = await supabaseServer();
    let q = sb.from(table).select("*").limit(2000); if (order) q = q.order(order);
    const { data, error } = await q;
    if (!error && data && data.length) return { rows: data as T[], live: true };
  } catch {}
  return { rows: fallback, live: false };
}
export const getProjects = () => ref<Project>("ov_projects", seed.projects as Project[], "id");
export const getCountries = () => ref<Country>("ov_country_profiles", seed.country_profiles as Country[], "name");
export const getSeries = () => ref<SeriesRow>("ov_price_series", seed.series as SeriesRow[], "month");
export async function getNews() {
  const r = await ref<{ id: number; published_on: string; tags: string[]; title: string; take: string }>("ov_commentary", [], "published_on");
  if (r.live) return { live: true, rows: r.rows.map((x) => ({ id: x.id, date: x.published_on, tags: x.tags, title: x.title, take: x.take })).reverse() as News[] };
  return { live: false, rows: seed.commentary as News[] };
}

export type Profile = { id: string; email: string | null; full_name: string | null; company: string | null; role: string | null; plan: string; plan_status: string };
export async function getUserAndProfile() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return { sb, user: null, profile: null as Profile | null, dbReady: false };
  const fallback: Profile = { id: user.id, email: user.email ?? null, full_name: user.user_metadata?.full_name ?? null, company: user.user_metadata?.company ?? null, role: user.user_metadata?.role ?? null, plan: "free", plan_status: "active" };
  const { data, error } = await sb.from("ov_profiles").select("*").eq("id", user.id).maybeSingle();
  const dbReady = !error;
  if (data) return { sb, user, profile: data as Profile, dbReady };
  // Existing accounts (e.g. created before OffsetVerity was installed, or shared auth) get a free profile on first visit.
  if (dbReady) await sb.from("ov_profiles").insert({ id: user.id, email: user.email, full_name: fallback.full_name, company: fallback.company, role: fallback.role, plan: "free" });
  return { sb, user, profile: fallback, dbReady };
}
export async function usageThisMonth(sb: Awaited<ReturnType<typeof supabaseServer>>, userId: string, plan: string) {
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { count } = await sb.from("ov_assessments").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", start.toISOString());
  const limit = creditsFor(plan);
  return { used: count ?? 0, limit, left: Math.max(0, limit - (count ?? 0)) };
}
export const hasPlan = (plan: string, min: "starter" | "pro" | "team") => ["free", "starter", "pro", "team"].indexOf(plan) >= ["free", "starter", "pro", "team"].indexOf(min);
