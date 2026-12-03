"use client";
import { useMemo, useState, useTransition } from "react";
import { MECHANISMS, evalEligibility } from "@/lib/rules";
import { saveAnalysis, type FormState } from "@/app/app/actions";
import { Panel } from "./appui";
const COLOR = { pass: "#2f9e4f", partial: "#f0b429", fail: "#e0245e" };
export function EligibilityTool() {
  const [mid, setMid] = useState(MECHANISMS[0].id); const mech = MECHANISMS.find((m) => m.id === mid)!;
  const [ans, setAns] = useState<Record<string, number>>({}); const [vol, setVol] = useState(50000); const [upl, setUpl] = useState(mech.uplift); const [name, setName] = useState("");
  const [msg, setMsg] = useState<FormState>(null); const [pending, start] = useTransition();
  const done = mech.reqs.every((r) => ans[r.id] !== undefined);
  const res = useMemo(() => (done ? evalEligibility(mech, ans, vol, upl) : null), [done, mech, ans, vol, upl]);
  const eur = (n: number) => new Intl.NumberFormat("en", { maximumFractionDigits: 0 }).format(n);
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <Panel title="Facility questionnaire">
        <div className="space-y-5">
          <div><label className="label" htmlFor="mech">Mechanism</label><select id="mech" className="field" value={mid} onChange={(e) => { const m = MECHANISMS.find((x) => x.id === e.target.value)!; setMid(m.id); setAns({}); setUpl(m.uplift); setMsg(null); }}>{MECHANISMS.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></div>
          <div><label className="label" htmlFor="fn">Facility or product name</label><input id="fn" className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Plant 2 – Clinker" /></div>
          {mech.reqs.map((r) => (<fieldset key={r.id}><legend className="mb-2">{r.text}</legend><div className="flex flex-wrap gap-2">{[["Met", 100], ["Partly", 50], ["Not met", 0]].map(([l, v]) => <label key={String(v)} className="cursor-pointer"><input type="radio" className="peer sr-only" name={`${mid}-${r.id}`} checked={ans[r.id] === v} onChange={() => setAns({ ...ans, [r.id]: v as number })} /><span className="inline-block rounded-pill border border-forest/20 px-4 py-2 text-sm peer-checked:border-forest peer-checked:bg-forest peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-lime">{l}</span></label>)}</div></fieldset>))}
          <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="vol">Annual volume (t or MWh)</label><input id="vol" type="number" min={0} className="field" value={vol} onChange={(e) => setVol(Math.max(0, +e.target.value))} /></div>
            <div><label className="label" htmlFor="upl">Assumed uplift ({mech.unit})</label><input id="upl" type="number" min={0} step="0.5" className="field" value={upl} onChange={(e) => setUpl(Math.max(0, +e.target.value))} /></div></div>
        </div>
      </Panel>
      <div className="space-y-6">
        {!res ? <Panel><p className="text-ink-soft">Answer every requirement to see the result.</p></Panel> : <>
          <Panel title={res.eligible ? "Eligible ✅" : `Not yet eligible · ${res.gaps.length} gap${res.gaps.length > 1 ? "s" : ""}`}>
            <ul className="space-y-2">{res.items.map((i) => <li key={i.id} className="flex items-start justify-between gap-3 text-sm"><span>{i.text}</span><span className="shrink-0 rounded-pill px-3 py-0.5 text-xs text-white" style={{ background: COLOR[i.status] }}>{i.status}</span></li>)}</ul></Panel>
          {res.gaps.length > 0 && <Panel title="Gap plan"><ol className="list-decimal space-y-2 pl-5 text-[15px]">{[...res.gaps].sort((a, b) => ["Low", "Medium", "High"].indexOf(a.effort) - ["Low", "Medium", "High"].indexOf(b.effort)).map((g) => <li key={g.id}>{g.action} <span className="chip ml-1">{g.effort} effort</span></li>)}</ol></Panel>}
          <Panel title="Indicative value"><dl className="grid grid-cols-2 gap-y-2 text-[15px]"><dt className="text-ink-mute">Value today</dt><dd>{eur(res.valueToday)} {mech.unit.split("/")[0]}/yr</dd><dt className="text-ink-mute">If gaps are closed</dt><dd>{eur(res.valueIfClosed)} {mech.unit.split("/")[0]}/yr</dd><dt className="text-ink-mute">Range (low–high)</dt><dd>{eur(res.range.low)} – {eur(res.range.high)}</dd></dl><p className="mt-3 text-xs text-ink-mute">Volume × your assumed uplift; low/high apply 0.6× and 1.3×. Rules {res.rules}. Planning aid, not advice.</p>
            <button disabled={pending} className="btn-dark mt-4 !py-2.5 text-base" onClick={() => start(async () => setMsg(await saveAnalysis("eligibility", `${name || "Facility"} · ${mech.name}`, { mech: mid, ans, vol, upl }, res)))}>{pending ? "Saving…" : "Save assessment"}</button>
            {msg && <p role="status" className={`mt-3 text-sm ${msg.error ? "text-red-700" : "text-forest-600"}`}>{msg.error ?? msg.ok}</p>}</Panel></>}
      </div>
    </div>
  );
}
