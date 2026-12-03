import { Check } from "lucide-react";
import { getUserAndProfile, usageThisMonth } from "@/lib/data";
import { plans } from "@/lib/content/site";
import { PageTitle, Panel } from "@/components/appui";
export default async function Billing() {
  const { sb, user, profile } = await getUserAndProfile(); const u = await usageThisMonth(sb, user!.id, profile!.plan);
  const { data: subs } = await sb.from("ov_subscriptions").select("*").eq("user_id", user!.id).order("activated_at", { ascending: false }).limit(5);
  return (<><PageTitle title="Billing & plan" sub="Upgrade through secure Selar checkout. Your plan is activated only after Selar confirms the payment, not when you return from checkout." />
    <div className="mb-6 grid gap-6 lg:grid-cols-2">
      <Panel title="Current plan"><p className="text-[34px] capitalize leading-none">{profile!.plan}</p><p className="mt-1 text-sm text-ink-mute">Status: {profile!.plan_status}</p>
        <div className="mt-5"><div className="mb-1 flex justify-between text-sm"><span>Assessments this month</span><span>{u.used} / {u.limit}</span></div><div className="h-3 rounded-full bg-forest/10"><div className="h-full rounded-full bg-lime" style={{ width: `${Math.min(100, (u.used / u.limit) * 100)}%` }} /></div></div></Panel>
      <Panel title="Payment history">{subs?.length ? <ul className="divide-y divide-forest/10 text-sm">{subs.map((s) => <li key={s.id} className="flex justify-between py-2.5"><span className="capitalize">{s.plan} · {s.provider}</span><span className="text-ink-mute">{new Date(s.activated_at).toLocaleDateString("en", { dateStyle: "medium" })}</span></li>)}</ul> : <p className="text-ink-soft">No paid plan activated yet.</p>}</Panel></div>
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{plans.map((p) => { const cur = p.id === profile!.plan; return (
      <div key={p.id} className={`flex flex-col rounded-2xl border p-6 ${cur ? "border-forest bg-lime-100/50" : "border-forest/10 bg-white"}`}><h2 className="text-[22px]">{p.name}</h2><p className="mt-2 text-[40px] leading-none">{p.price}</p>
        <ul className="mt-4 space-y-2 text-sm">{p.features.slice(0, 5).map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-forest-600" />{f}</li>)}</ul>
        <div className="mt-auto pt-5">{cur ? <span className="chip">Current plan</span> : p.id === "free" ? null : <a href={p.href} target="_blank" rel="noopener noreferrer" className="btn-lime w-full !py-2.5 text-base">{p.cta}</a>}</div></div>); })}</div>
    <p className="mt-6 text-sm text-ink-mute">Paid with email <b>{user!.email}</b>? Use the same email at checkout so we can match the payment. If your plan hasn’t changed shortly after paying, contact us from the <a className="underline" href="/get-in-touch">contact page</a> with your order reference.</p></>);
}
