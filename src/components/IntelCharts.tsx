"use client";
import { useMemo, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid, BarChart, Bar } from "recharts";
import { Download } from "lucide-react";
import type { SeriesRow } from "@/lib/data";
import { Panel } from "./appui";

const COL: Record<string, string> = { High: "#5b4bf0", Mid: "#2f8f4e", Low: "#e0245e" };
export function IntelCharts({ series }: { series: SeriesRow[] }) {
  const types = useMemo(() => [...new Set(series.map((s) => s.project_type))], [series]);
  const [type, setType] = useState(types[0]); const [range, setRange] = useState(36);
  const rows = series.filter((s) => s.project_type === type);
  const months = [...new Set(rows.map((r) => r.month))].sort().slice(-range);
  const price = months.map((m) => { const o: Record<string, number | string> = { month: m.slice(0, 7) }; rows.filter((r) => r.month === m).forEach((r) => (o[r.tier] = r.price_usd)); return o; });
  const flow = months.map((m) => { const r = rows.filter((x) => x.month === m); return { month: m.slice(0, 7), Issuance: r.reduce((a, b) => a + b.issuance_kt, 0) / 3, Retirements: r.reduce((a, b) => a + b.retirements_kt, 0) / 3 }; });
  const last = price[price.length - 1] ?? {}; const premium = last.High && last.Low ? (Number(last.High) / Number(last.Low) - 1) * 100 : 0;
  function csv() {
    const head = "month,project_type,tier,price_usd,issuance_kt,retirements_kt"; const body = rows.filter((r) => months.includes(r.month)).map((r) => [r.month, `"${r.project_type}"`, r.tier, r.price_usd, r.issuance_kt, r.retirements_kt].join(","));
    const url = URL.createObjectURL(new Blob([[head, ...body].join("\n")], { type: "text/csv" })); const a = document.createElement("a"); a.href = url; a.download = `offsetverity-${type.replace(/\W+/g, "-").toLowerCase()}.csv`; a.click(); URL.revokeObjectURL(url);
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-3">
        <div><label className="label" htmlFor="pt">Project type</label><select id="pt" value={type} onChange={(e) => setType(e.target.value)} className="field !w-auto">{types.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div><label className="label" htmlFor="rg">Window</label><select id="rg" value={range} onChange={(e) => setRange(+e.target.value)} className="field !w-auto"><option value={12}>12 months</option><option value={24}>24 months</option><option value={36}>36 months</option></select></div>
        <button onClick={csv} className="btn-outline ml-auto !py-3 text-base"><Download size={16} />Export CSV</button>
      </div>
      <div className="rounded-2xl bg-lime-100 px-5 py-3 text-[15px]">Quality premium today: <b>{premium.toFixed(0)}%</b> between High- and Low-rated {type.toLowerCase()} credits <span className="text-ink-mute">(illustrative sample)</span>.</div>
      <Panel title="Price by rating tier (USD/t)"><div className="h-[320px]"><ResponsiveContainer><LineChart data={price}><CartesianGrid strokeDasharray="3 3" stroke="#01311d14" /><XAxis dataKey="month" tick={{ fontSize: 12 }} minTickGap={24} /><YAxis tick={{ fontSize: 12 }} width={44} /><Tooltip /><Legend />{["High", "Mid", "Low"].map((t) => <Line key={t} type="monotone" dataKey={t} stroke={COL[t]} strokeWidth={2} dot={false} />)}</LineChart></ResponsiveContainer></div></Panel>
      <Panel title="Issuance vs retirements (kt per month)"><div className="h-[300px]"><ResponsiveContainer><BarChart data={flow}><CartesianGrid strokeDasharray="3 3" stroke="#01311d14" /><XAxis dataKey="month" tick={{ fontSize: 12 }} minTickGap={24} /><YAxis tick={{ fontSize: 12 }} width={48} /><Tooltip /><Legend /><Bar dataKey="Issuance" fill="#5b4bf0" /><Bar dataKey="Retirements" fill="#bff102" /></BarChart></ResponsiveContainer></div></Panel>
    </div>
  );
}
