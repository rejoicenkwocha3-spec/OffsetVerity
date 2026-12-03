"use client";
import { useState, useTransition } from "react";
import { INSTRUMENTS, BOUNDARIES, classify } from "@/lib/rules";
import { saveAnalysis, type FormState } from "@/app/app/actions";
import { Panel } from "./appui";
type Row = { instrument: string; boundary: string; tonnes: number };
export function ToolkitTool() {
  const [rows, setRows] = useState<Row[]>([{ instrument: "lcc", boundary: "scope3", tonnes: 10000 }]); const [target, setTarget] = useState(50000); const [title, setTitle] = useState("");
  const [msg, setMsg] = useState<FormState>(null); const [pending, start] = useTransition();
  const calc = rows.map((r) => ({ ...r, ...classify(r.instrument, r.boundary) })); const counted = calc.reduce((a, r) => a + r.tonnes * r.factor, 0); const pct = target ? Math.min(100, (counted / target) * 100) : 0;
  const upd = (i: number, p: Partial<Row>) => setRows(rows.map((r, k) => (k === i ? { ...r, ...p } : r)));
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <Panel title="Plan">
        <div className="space-y-4">{rows.map((r, i) => (
          <div key={i} className="grid gap-3 rounded-xl border border-forest/10 p-4 sm:grid-cols-[1fr_1fr_120px_auto]">
            <select aria-label="Instrument" className="field" value={r.instrument} onChange={(e) => upd(i, { instrument: e.target.value })}>{INSTRUMENTS.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
            <select aria-label="Boundary" className="field" value={r.boundary} onChange={(e) => upd(i, { boundary: e.target.value })}>{BOUNDARIES.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
            <input aria-label="Tonnes CO2e" type="number" min={0} className="field" value={r.tonnes} onChange={(e) => upd(i, { tonnes: Math.max(0, +e.target.value) })} />
            <button aria-label="Remove row" className="px-2 text-ink-mute hover:text-red-700" onClick={() => setRows(rows.filter((_, k) => k !== i))}>✕</button>
          </div>))}
          <button className="btn-outline !py-2.5 text-base" onClick={() => setRows([...rows, { instrument: "removal", boundary: "residual", tonnes: 1000 }])}>+ Add instrument</button></div>
        <div className="mt-6"><label className="label" htmlFor="tg">Target-year reduction needed (tCO2e)</label><input id="tg" type="number" min={0} className="field !w-60" value={target} onChange={(e) => setTarget(Math.max(0, +e.target.value))} /></div>
      </Panel>
      <div className="space-y-6">
        <Panel title="What counts"><ul className="space-y-3">{calc.map((r, i) => <li key={i} className="text-sm"><div className="flex items-center justify-between"><span className="font-medium">{INSTRUMENTS.find((x) => x.id === r.instrument)!.name}</span><span className="rounded-pill px-3 py-0.5 text-xs text-white" style={{ background: r.factor === 1 ? "#2f9e4f" : r.factor ? "#f0b429" : "#e0245e" }}>{r.label}</span></div><p className="mt-1 text-ink-soft">{r.reason}</p></li>)}</ul></Panel>
        <Panel title="Contribution to target"><p className="text-[34px] leading-none">{Math.round(counted).toLocaleString()} <span className="text-base text-ink-mute">of {target.toLocaleString()} t</span></p><div className="mt-3 h-3 rounded-full bg-forest/10"><div className="h-full rounded-full bg-lime" style={{ width: `${pct}%` }} /></div><p className="mt-2 text-sm text-ink-soft">{pct.toFixed(0)}% of the target is covered by instruments that count.</p>
          <div className="mt-4 flex gap-2"><input aria-label="Plan name" className="field" placeholder="Plan name" value={title} onChange={(e) => setTitle(e.target.value)} /><button disabled={pending} className="btn-dark !py-2.5 text-base" onClick={() => start(async () => setMsg(await saveAnalysis("toolkit", title || "Untitled plan", { rows, target }, { counted, pct, calc })))}>{pending ? "…" : "Save"}</button></div>
          {msg && <p role="status" className={`mt-3 text-sm ${msg.error ? "text-red-700" : "text-forest-600"}`}>{msg.error ?? msg.ok}</p>}
          <p className="mt-3 text-xs text-ink-mute">A planning aid summarising common target-setting rules, not an authoritative interpretation. Check the primary standard before making public claims.</p></Panel>
      </div>
    </div>
  );
}
