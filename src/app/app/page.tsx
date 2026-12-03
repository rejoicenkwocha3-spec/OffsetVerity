import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getUserAndProfile, getProjects, getNews, getCountries, usageThisMonth } from "@/lib/data";
import { PageTitle, Panel, Stat, SampleNote, RiskPill } from "@/components/appui";
import { RatingBadge } from "@/components/ui";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab } = await searchParams;
  const { sb, user, profile } = await getUserAndProfile();
  const [{ rows: projects, live }, news, { rows: countries }] = await Promise.all([getProjects(), getNews(), getCountries()]);
  const usage = await usageThisMonth(sb, user!.id, profile!.plan);
  const { data: mine } = await sb.from("ov_assessments").select("id,project_name,rating,score,stage,created_at").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(5);
  const { count: watch } = await sb.from("ov_watchlist").select("project_id", { count: "exact", head: true }).eq("user_id", user!.id);
  const list = projects.filter((p) => (tab === "early" ? p.status === "early_stage" : p.status === "rated")).slice(0, 6);
  const name = (profile!.full_name || user!.email || "").split(" ")[0];
  return (<>
    <PageTitle title={`Welcome back, ${name}`} sub="Here’s what’s happening in your workspace and in the market." right={<Link href="/app/ratings/new" className="btn-lime py-2.5 pl-6 pr-2.5">Rate a project<span className="arrow"><ArrowRight size={16} /></span></Link>} />
    <SampleNote live={live} />
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Stat label="Assessments this month" value={`${usage.used}/${usage.limit}`} sub={`${usage.left} left on ${profile!.plan} plan`} />
      <Stat label="Watchlist" value={watch ?? 0} sub="Projects you follow" />
      <Stat label="Projects in catalog" value={projects.length} sub="Illustrative sample" />
      <Stat label="Countries profiled" value={countries.length} sub="Risk index 1–10" />
    </div>
    <div className="grid gap-6 xl:grid-cols-[1.25fr_1fr]">
      <Panel title="Market commentary" right={<Link href="/app/intelligence" className="text-sm underline">See all</Link>}>
        <ul className="divide-y divide-forest/10">{news.rows.slice(0, 4).map((n) => (
          <li key={n.id} className="flex gap-4 py-4"><div className="h-20 w-24 shrink-0 rounded-lg bg-gradient-to-br from-[#2f8f4e] via-[#0a4a2b] to-[#01311d]" />
            <div className="min-w-0"><p className="text-xs text-ink-mute">{new Date(n.date).toLocaleDateString("en", { dateStyle: "medium" })} {n.tags.map((t) => <span key={t} className="chip ml-1">{t}</span>)}</p>
              <p className="mt-1 font-medium leading-snug">{n.title}</p><p className="mt-1 text-sm text-ink-soft"><b className="text-forest">Our take</b> {n.take}</p></div></li>))}</ul>
      </Panel>
      <Panel title="Project catalog" right={<span className="text-sm text-ink-mute">({projects.length} sample projects)</span>}>
        <div className="mb-3 flex gap-2 text-sm"><Link href="/app" className={`rounded-md px-3 py-1.5 ${tab !== "early" ? "bg-forest text-white" : ""}`}>Recently rated</Link><Link href="/app?tab=early" className={`rounded-md px-3 py-1.5 ${tab === "early" ? "bg-forest text-white" : ""}`}>Early stage</Link></div>
        <ul className="divide-y divide-forest/10">{list.map((p) => (
          <li key={p.id}><Link href={`/app/catalog/${p.id}`} className="flex items-center gap-3 py-3 hover:bg-forest/[.03]"><RatingBadge r={p.rating} size={40} pre={p.status === "early_stage"} /><div className="min-w-0"><p className="truncate font-medium">{p.name}</p><p className="text-xs text-ink-mute">{p.registry} · {p.registry_id} · {p.country}</p></div></Link></li>))}</ul>
        <Link href="/app/catalog" className="mt-3 inline-flex items-center gap-2 text-sm font-medium underline">Open catalog <ArrowRight size={14} /></Link>
      </Panel>
    </div>
    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <Panel title="Your recent assessments" right={<Link href="/app/ratings" className="text-sm underline">All</Link>}>
        {mine?.length ? <ul className="divide-y divide-forest/10">{mine.map((a) => <li key={a.id}><Link href={`/app/ratings/${a.id}`} className="flex items-center gap-3 py-3"><RatingBadge r={a.rating} size={38} pre={a.stage === "pre_issuance"} /><span className="min-w-0 flex-1 truncate">{a.project_name}</span><span className="text-sm text-ink-mute">{a.score}/100</span></Link></li>)}</ul>
          : <p className="py-6 text-ink-soft">No assessments yet. <Link href="/app/ratings/new" className="font-medium underline">Rate your first project</Link>.</p>}
      </Panel>
      <Panel title="Country profiles | Risk" right={<Link href="/app/countries" className="text-sm underline">Open</Link>}>
        <div className="mb-4 flex flex-wrap items-center gap-1">{Array.from({ length: 10 }).map((_, i) => <RiskPill key={i} n={i + 1} />)}<span className="ml-2 text-xs text-ink-mute">Low → High risk</span></div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">{[...countries].sort((a, b) => b.risk_index - a.risk_index).slice(0, 8).map((c) => <li key={c.code} className="flex items-center justify-between"><span>{c.name}</span><RiskPill n={c.risk_index} /></li>)}</ul>
      </Panel>
    </div>
  </>);
}
