import Link from "next/link";
import { getProjects } from "@/lib/data";
import { ratingRank } from "@/lib/rating";
import { PageTitle, Panel } from "@/components/appui";
import { RatingBadge } from "@/components/ui";
import { Check, X } from "lucide-react";
export default async function Compare({ searchParams }: { searchParams: Promise<{ id?: string | string[]; floor?: string; maxprice?: string; minvintage?: string }> }) {
  const sp = await searchParams; const ids = ([] as string[]).concat(sp.id ?? []).map(Number).filter(Boolean).slice(0, 4);
  const { rows } = await getProjects(); const sel = ids.map((i) => rows.find((r) => r.id === i)).filter(Boolean) as typeof rows;
  const floor = sp.floor || "BBB", maxprice = Number(sp.maxprice) || 20, minv = Number(sp.minvintage) || 2022;
  const checks = (p: (typeof rows)[number]) => [["Rating ≥ " + floor, ratingRank(p.rating) >= ratingRank(floor)], ["Price ≤ $" + maxprice, Number(p.price_usd) <= maxprice], ["Vintage ≥ " + minv, p.vintage >= minv], ["Rated (not pre-issuance)", p.status === "rated"]] as const;
  return (<><Link href="/app/catalog" className="text-sm underline">← Catalog</Link>
    <PageTitle title="Compare offers" sub="Side-by-side comparison with pass/fail against your criteria." />
    <form className="mb-6 grid gap-3 rounded-2xl border border-forest/10 bg-white p-4 sm:grid-cols-4">{ids.map((i) => <input key={i} type="hidden" name="id" value={i} />)}
      <div><label className="label">Rating floor</label><select name="floor" defaultValue={floor} className="field">{["AAA", "AA", "A", "BBB", "BB", "B"].map((r) => <option key={r}>{r}</option>)}</select></div>
      <div><label className="label">Max price (USD/t)</label><input name="maxprice" type="number" step="0.5" defaultValue={maxprice} className="field" /></div>
      <div><label className="label">Min vintage</label><input name="minvintage" type="number" defaultValue={minv} className="field" /></div><button className="btn-dark self-end">Update criteria</button></form>
    {sel.length < 2 ? <Panel><p className="text-ink-soft">Select at least two projects in the <Link href="/app/catalog" className="underline">catalog</Link> to compare.</p></Panel> :
      <Panel className="!p-0 overflow-x-auto"><table className="w-full min-w-[640px] text-left text-[15px]"><thead><tr className="bg-cream-2"><th className="p-4" /> {sel.map((p) => <th key={p.id} className="p-4 align-top"><RatingBadge r={p.rating} size={44} /><Link href={`/app/catalog/${p.id}`} className="mt-2 block font-medium hover:underline">{p.name}</Link></th>)}</tr></thead>
        <tbody>{[["Registry", (p: any) => `${p.registry} · ${p.registry_id}`], ["Country", (p: any) => p.country], ["Type", (p: any) => p.project_type], ["Vintage", (p: any) => p.vintage], ["Volume (kt)", (p: any) => p.volume_kt.toLocaleString()], ["Price (USD/t)", (p: any) => `$${Number(p.price_usd).toFixed(2)}`], ["Score", (p: any) => `${p.score}/100`]].map(([l, f]: any) => <tr key={l} className="border-t border-forest/10"><td className="p-4 text-ink-mute">{l}</td>{sel.map((p) => <td key={p.id} className="p-4">{f(p)}</td>)}</tr>)}
          {[0, 1, 2, 3].map((i) => <tr key={i} className="border-t border-forest/10 bg-cream/60"><td className="p-4 text-ink-mute">{checks(sel[0])[i][0]}</td>{sel.map((p) => { const ok = checks(p)[i][1]; return <td key={p.id} className="p-4">{ok ? <span className="inline-flex items-center gap-1 text-forest-600"><Check size={16} />Pass</span> : <span className="inline-flex items-center gap-1 text-[#c81d54]"><X size={16} />Fail</span>}</td>; })}</tr>)}
          <tr className="border-t-2 border-forest/20"><td className="p-4 font-medium">Meets all criteria</td>{sel.map((p) => <td key={p.id} className="p-4 font-medium">{checks(p).every((c) => c[1]) ? "✅ Shortlist" : "—"}</td>)}</tr></tbody></table></Panel>}
  </>);
}
