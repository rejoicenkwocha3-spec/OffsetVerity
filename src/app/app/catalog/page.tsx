import Link from "next/link";
import { getProjects, getUserAndProfile } from "@/lib/data";
import { NOTCHES, ratingRank } from "@/lib/rating";
import { PageTitle, Panel, SampleNote } from "@/components/appui";
import { RatingBadge } from "@/components/ui";
import { toggleWatch } from "../actions";
import { Star } from "lucide-react";

type SP = { q?: string; type?: string; country?: string; min?: string; status?: string; sort?: string };
export default async function Catalog({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams; const { rows, live } = await getProjects(); const { sb, user } = await getUserAndProfile();
  const { data: w } = await sb.from("ov_watchlist").select("project_id").eq("user_id", user!.id); const watched = new Set((w ?? []).map((x) => x.project_id));
  const types = [...new Set(rows.map((r) => r.project_type))].sort(); const countries = [...new Set(rows.map((r) => r.country))].sort();
  let list = rows.filter((p) => (!sp.q || (p.name + p.registry_id + p.country).toLowerCase().includes(sp.q.toLowerCase())) && (!sp.type || p.project_type === sp.type) && (!sp.country || p.country === sp.country) && (!sp.status || p.status === sp.status) && (!sp.min || ratingRank(p.rating) >= ratingRank(sp.min)));
  list = [...list].sort((a, b) => sp.sort === "price" ? a.price_usd - b.price_usd : sp.sort === "volume" ? b.volume_kt - a.volume_kt : b.score - a.score);
  return (<>
    <PageTitle title="Project catalog" sub="Search, filter and compare rated and early-stage projects." />
    <SampleNote live={live} />
    <form className="mb-6 grid gap-3 rounded-2xl border border-forest/10 bg-white p-4 sm:grid-cols-2 lg:grid-cols-6" role="search">
      <input name="q" defaultValue={sp.q} placeholder="Search name, ID, country" className="field lg:col-span-2" aria-label="Search" />
      <select name="type" defaultValue={sp.type ?? ""} className="field" aria-label="Project type"><option value="">All types</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
      <select name="country" defaultValue={sp.country ?? ""} className="field" aria-label="Country"><option value="">All countries</option>{countries.map((t) => <option key={t}>{t}</option>)}</select>
      <select name="min" defaultValue={sp.min ?? ""} className="field" aria-label="Minimum rating"><option value="">Any rating</option>{NOTCHES.slice(0, 7).map((n) => <option key={n.r} value={n.r}>{n.r} or better</option>)}</select>
      <select name="status" defaultValue={sp.status ?? ""} className="field" aria-label="Stage"><option value="">Rated + early stage</option><option value="rated">Rated</option><option value="early_stage">Early stage</option></select>
      <select name="sort" defaultValue={sp.sort ?? ""} className="field" aria-label="Sort"><option value="">Sort: rating</option><option value="price">Sort: price (low)</option><option value="volume">Sort: volume</option></select>
      <button className="btn-dark lg:col-start-6">Apply filters</button>
    </form>
    <div className="mb-3 flex items-center justify-between"><p className="text-sm text-ink-soft">{list.length} projects · tick up to 4 to compare</p><button form="cmp" className="btn-outline !py-2 text-base">Compare selected</button></div>
    <Panel className="!p-0 overflow-hidden"><div className="overflow-x-auto"><table className="w-full min-w-[860px] text-left text-[15px]">
      <thead className="bg-cream-2 text-sm text-ink-mute"><tr><th className="p-3 pl-5" scope="col"><span className="sr-only">Compare</span></th><th scope="col">Rating</th><th scope="col">Project</th><th scope="col">Type</th><th scope="col">Vintage</th><th scope="col">Volume (kt)</th><th scope="col">Price (USD/t)</th><th scope="col"><span className="sr-only">Watch</span></th></tr></thead>
      <tbody>{list.slice(0, 60).map((p) => (
        <tr key={p.id} className="border-t border-forest/10 hover:bg-forest/[.02]">
          <td className="p-3 pl-5"><input form="cmp" type="checkbox" name="id" value={p.id} aria-label={`Compare ${p.name}`} className="h-4 w-4 accent-[#01311d]" /></td>
          <td className="py-2"><RatingBadge r={p.rating} size={38} pre={p.status === "early_stage"} /></td>
          <td className="max-w-[320px] py-2 pr-3"><Link href={`/app/catalog/${p.id}`} className="font-medium hover:underline">{p.name}</Link><p className="text-xs text-ink-mute">{p.registry} · {p.registry_id}</p></td>
          <td>{p.project_type}</td><td>{p.vintage}</td><td>{p.volume_kt.toLocaleString()}</td><td>${Number(p.price_usd).toFixed(2)}</td>
          <td className="pr-4"><form action={toggleWatch}><input type="hidden" name="project_id" value={p.id} /><input type="hidden" name="on" value={watched.has(p.id) ? "1" : "0"} /><button aria-label={watched.has(p.id) ? "Remove from watchlist" : "Add to watchlist"} className="p-1"><Star size={18} className={watched.has(p.id) ? "fill-lime text-forest" : "text-forest/40"} /></button></form></td>
        </tr>))}</tbody></table>{!list.length && <p className="p-8 text-center text-ink-soft">No projects match these filters.</p>}</div></Panel>
    <form id="cmp" action="/app/catalog/compare" />
  </>);
}
