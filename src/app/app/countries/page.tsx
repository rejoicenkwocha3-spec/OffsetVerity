import { getCountries, getProjects } from "@/lib/data";
import { PageTitle, Panel, RiskPill, SampleNote } from "@/components/appui";
const F: Record<string, string> = { regulatory: "Regulatory clarity", registry: "Registry capacity", authorisation: "Authorisation track record", stability: "Political stability", ca_readiness: "Corresponding-adjustment readiness" };
export default async function Countries({ searchParams }: { searchParams: Promise<{ c?: string; q?: string }> }) {
  const sp = await searchParams; const { rows, live } = await getCountries(); const { rows: projects } = await getProjects();
  const list = rows.filter((r) => !sp.q || r.name.toLowerCase().includes(sp.q.toLowerCase())).sort((a, b) => b.risk_index - a.risk_index);
  const sel = rows.find((r) => r.code === sp.c) ?? list[0];
  const exposure = sel ? projects.filter((p) => p.country_code === sel.code) : [];
  return (<><PageTitle title="Country risk" sub="Composite risk index (1 = low, 10 = high) from five factors. Illustrative sample scores; confirm authorisation status with the host authority before transacting." />
    <SampleNote live={live} />
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <Panel title="League table" right={<form><input name="q" defaultValue={sp.q} placeholder="Search country" className="field !w-44 !py-2" aria-label="Search country" /></form>}>
        <ul className="divide-y divide-forest/10">{list.map((c) => <li key={c.code}><a href={`?c=${c.code}${sp.q ? `&q=${sp.q}` : ""}`} className={`flex items-center justify-between gap-3 px-2 py-3 hover:bg-forest/[.03] ${sel?.code === c.code ? "bg-lime-100/60" : ""}`}><span>{c.name}</span><span className="flex items-center gap-3 text-sm text-ink-mute">{c.authorisation}<RiskPill n={c.risk_index} /></span></a></li>)}</ul>
      </Panel>
      {sel && <div className="space-y-6">
        <Panel title={`${sel.name} · risk ${sel.risk_index}/10`} right={<RiskPill n={sel.risk_index} />}>
          <ul className="space-y-3">{Object.entries(sel.factors).map(([k, v]) => <li key={k}><div className="mb-1 flex justify-between text-sm"><span>{F[k] ?? k}</span><span>{v}/10</span></div><div className="h-2.5 rounded-full bg-forest/10"><div className="h-full rounded-full bg-indigoish" style={{ width: `${v * 10}%` }} /></div></li>)}</ul>
          <div className="mt-5 flex flex-wrap gap-2 text-sm"><span className="chip">Authorisation: {sel.authorisation}</span><span className="chip">Corresponding adjustment: {sel.ca_ready ? "Ready" : "Not ready"}</span></div>
        </Panel>
        <Panel title={`Catalog exposure in ${sel.name}`}>{exposure.length ? <ul className="divide-y divide-forest/10 text-sm">{exposure.slice(0, 8).map((p) => <li key={p.id} className="flex justify-between py-2.5"><a className="hover:underline" href={`/app/catalog/${p.id}`}>{p.name}</a><b>{p.rating}</b></li>)}</ul> : <p className="text-ink-soft">No sample projects in this country.</p>}</Panel>
      </div>}
    </div></>);
}
