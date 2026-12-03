"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getUserAndProfile, usageThisMonth, hasPlan } from "@/lib/data";
import { PILLARS, computeRating, templateRationale, FRAMEWORK_VERSION } from "@/lib/rating";
import { aiRationale } from "@/lib/ai";

export type FormState = { error?: string; ok?: string } | null;

export async function createAssessment(_: FormState, fd: FormData): Promise<FormState> {
  const { sb, user, profile } = await getUserAndProfile();
  if (!user || !profile) redirect("/login");
  const head = z.object({ project_name: z.string().trim().min(3, "Enter the project name (3+ characters).").max(160), project_type: z.string().trim().max(80).optional(), country: z.string().trim().max(80).optional(), registry: z.string().trim().max(80).optional(), stage: z.enum(["pre_issuance", "issued"]), project_id: z.string().optional() }).safeParse(Object.fromEntries(fd));
  if (!head.success) return { error: head.error.issues[0].message };
  const answers: Record<string, number> = {};
  for (const p of PILLARS) for (const q of p.questions) { const v = Number(fd.get(q.id)); if (![0, 50, 100].includes(v)) return { error: `Please answer every question (missing: “${q.text}”).` }; answers[q.id] = v; }
  const usage = await usageThisMonth(sb, user.id, profile.plan);
  if (usage.left <= 0) return { error: `You have used all ${usage.limit} assessments on the ${profile.plan} plan this month. Upgrade from Billing to continue.` };

  const result = computeRating(answers);
  let rationale = templateRationale(head.data.project_name, result); let source = "rules";
  if (hasPlan(profile.plan, "pro")) { const ai = await aiRationale(head.data.project_name, { type: head.data.project_type, country: head.data.country }, result); if (ai) { rationale = ai; source = "ai"; } }
  const { data, error } = await sb.from("ov_assessments").insert({
    user_id: user.id, project_id: head.data.project_id ? Number(head.data.project_id) : null, project_name: head.data.project_name, project_type: head.data.project_type || null,
    country: head.data.country || null, registry: head.data.registry || null, inputs: answers, pillar_scores: result.pillarScores, flags: result.flags,
    score: result.score, rating: result.rating, stage: head.data.stage, rationale, rationale_source: source, framework_version: FRAMEWORK_VERSION,
  }).select("id").single();
  if (error) return { error: /relation|schema cache/i.test(error.message) ? "Database tables are not installed yet. Run supabase/migrations/0001_init.sql in the Supabase SQL editor." : /row-level security/i.test(error.message) ? "Assessment limit reached for your plan." : error.message };
  await sb.from("ov_notifications").insert({ user_id: user.id, title: `Assessment complete: ${head.data.project_name}`, body: `Rated ${result.rating} (${result.score}/100).` });
  revalidatePath("/app", "layout");
  redirect(`/app/ratings/${data.id}`);
}

export async function toggleWatch(fd: FormData) {
  const { sb, user } = await getUserAndProfile(); if (!user) redirect("/login");
  const id = Number(fd.get("project_id")); if (!Number.isFinite(id)) return;
  if (fd.get("on") === "1") await sb.from("ov_watchlist").delete().eq("user_id", user.id).eq("project_id", id);
  else await sb.from("ov_watchlist").insert({ user_id: user.id, project_id: id });
  revalidatePath("/app", "layout");
}
export async function markAllRead() {
  const { sb, user } = await getUserAndProfile(); if (!user) redirect("/login");
  await sb.from("ov_notifications").update({ read: true }).eq("user_id", user.id).eq("read", false); revalidatePath("/app", "layout");
}
export async function deleteAssessment(fd: FormData) {
  const { sb, user } = await getUserAndProfile(); if (!user) redirect("/login");
  await sb.from("ov_assessments").delete().eq("id", Number(fd.get("id"))).eq("user_id", user.id); revalidatePath("/app", "layout"); redirect("/app/ratings");
}
export async function updateProfile(_: FormState, fd: FormData): Promise<FormState> {
  const { sb, user } = await getUserAndProfile(); if (!user) redirect("/login");
  const p = z.object({ full_name: z.string().trim().max(120), company: z.string().trim().max(160), role: z.string().trim().max(60) }).safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: "Check your details and try again." };
  const { error } = await sb.from("ov_profiles").update(p.data).eq("id", user.id);
  if (error) return { error: /relation|schema cache/i.test(error.message) ? "Database tables are not installed yet. Run the SQL migration." : error.message };
  await sb.auth.updateUser({ data: p.data }); revalidatePath("/app", "layout"); return { ok: "Profile saved." };
}
export async function changePassword(_: FormState, fd: FormData): Promise<FormState> {
  const { sb } = await getUserAndProfile(); const pw = String(fd.get("password") || "");
  if (pw.length < 8) return { error: "Password must be at least 8 characters." };
  if (pw !== String(fd.get("confirm") || "")) return { error: "Passwords do not match." };
  const { error } = await sb.auth.updateUser({ password: pw }); return error ? { error: error.message } : { ok: "Password updated." };
}
export async function saveAnalysis(kind: "eligibility" | "toolkit", title: string, input: unknown, result: unknown): Promise<FormState> {
  const { sb, user } = await getUserAndProfile(); if (!user) redirect("/login");
  const { error } = await sb.from("ov_saved_analyses").insert({ user_id: user.id, kind, title: title.slice(0, 160), input, result });
  if (error) return { error: /relation|schema cache/i.test(error.message) ? "Database tables are not installed yet. Run the SQL migration." : error.message };
  revalidatePath("/app", "layout"); return { ok: "Saved to your workspace." };
}
