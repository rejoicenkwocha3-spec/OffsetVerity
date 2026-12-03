import Link from "next/link";
import { getProjects, getCountries, getUserAndProfile } from "@/lib/data";
import { PageTitle, Panel, Stat, RiskPill } from "@/components/appui";
import { RatingBadge } from "@/components/ui";
import { ratingFor } from "@/lib/rating";
export default async function Portfolio() {
  const { sb, user } = await getUserAndProfile(); const { rows: projects } = await getProjects(); const { rows: countries } = await getCountries();
  const { data: w } = await sb.from("ov_watchlist").select("project_id").eq("user_id", user!.id); const ids = new Set((w ?? []).map((x) => x.project_id));
  const held = projects.filter((p) => ids.has(p.id));
  const by = <K extends string>(f: (p: (typeof held)[number]) => K) => Object.entries(held.reduce<Record<string, number>>((a, p) => ((a[f(p)] = (a[f(p)] ?? 0) + p.volume_kt), a), {})).sort((a, b) => b[1] - a[1]);
  const vol = held.reduce((a, p) => a + p.volume_kt, 0); const avg = held.length ? Math.round(held.reduce((a, p) => a + p.score, 0) / held.length) : 0;
  const value = held.reduce((a, p) => a + p.volume_kt * 1000 * Number(p.price_usd), 0);
  const bar = (rows: [string, number][]) => <ul className="space-y-3">{rows.map(([k, v]) => <li key={k}><div className="mb-1 flex justify-between text-sm"><span>{k}</span><span>{Math.round((v / vol) * 100)}%</span></div><div className="h-2.5 rounded-full bg-forest/10"><div className="h-full rounded-full bg-forest-600" style={{ width: `${(v / vol) * 100}%` }} /></div></li>)}</ul>;
  return (<><PageTitle title="Portfolio" sub="Projects on your watchlist with exposure analytics. Add projects from the catalog with the star." />
    {!held.length ? <Panel><div className="p-8 text-center"><p className="text-[20px]">Your watchlist is empty</p><p className="mt-1 text-ink-soft">Star projects in the catalog to build a portfolio view.</p><Link href="/app/catalog" className="btn-lime mt-5">Browse catalog</Link></div></Panel> : <>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat label="Projects" value={held.length} /><Stat label="Volume" value={`${vol.toLocaleString()} kt`} /><Stat label="Average rating" value={ratingFor(avg)} sub={`score ${avg}/100`} /><Stat label="Indicative value" value={`$${(value / 1e6).toFixed(1)}m`} sub="volume × sample price" /></div>
      <div className="grid gap-6 lg:grid-cols-3"><Panel title="By project type">{bar(by((p) => p.project_type))}</Panel><Panel title="By country">{bar(by((p) => p.country))}</Panel><Panel title="By vintage">{bar(by((p) => String(p.vintage)))}</Panel></div>
      <div className="mt-6"><Panel title="Holdings" className="!p-0"><ul className="divide-y divide-forest/10">{held.map((p) => { const c = countries.find((x) => x.code === p.country_code); return <li key={p.id}><Link href={`/app/catalog/${p.id}`} className="flex flex-wrap items-center gap-4 p-4 hover:bg-forest/[.02]"><RatingBadge r={p.rating} size={40} /><span className="min-w-0 flex-1 truncate">{p.name}</span><span className="text-sm text-ink-mute">{p.volume_kt.toLocaleString()} kt</span>{c && <span className="flex items-center gap-2 text-sm">Country risk <RiskPill n={c.risk_index} /></span>}</Link></li>; })}</ul></Panel></div></>}
  </>);
}
