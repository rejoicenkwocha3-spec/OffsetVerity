import Link from "next/link";
const MIGRATION_HINT = "Database tables are not installed yet. Run supabase/migrations/0001_init.sql then supabase/seed.sql in the Supabase SQL editor.";
import { Lock } from "lucide-react";
export function PageTitle({ title, sub, right }: { title: string; sub?: string; right?: React.ReactNode }) {
  return (<div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[34px] leading-tight tracking-[-0.02em] sm:text-[42px]">{title}</h1>{sub && <p className="mt-1.5 max-w-2xl text-ink-soft">{sub}</p>}</div>{right}</div>);
}
export function Panel({ title, right, children, className = "" }: { title?: string; right?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (<section className={`rounded-2xl border border-forest/10 bg-white p-5 shadow-sm sm:p-6 ${className}`}>{title && <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-[18px] font-medium">{title}</h2>{right}</div>}{children}</section>);
}
export function SampleNote({ live }: { live: boolean }) {
  return live ? null : <p className="mb-4 rounded-xl bg-[#fff6dd] px-4 py-3 text-sm text-[#6b5200]">Showing the bundled illustrative sample. {MIGRATION_HINT}</p>;
}
export function Locked({ need, feature }: { need: string; feature: string }) {
  return (<div className="grid place-items-center rounded-2xl border border-dashed border-forest/25 bg-cream-2 p-10 text-center"><Lock className="mb-3 text-forest/60" /><h2 className="text-[22px]">{feature} is on the {need} plan</h2><p className="mt-2 max-w-md text-ink-soft">Upgrade to unlock this module. Your plan activates once Selar confirms the payment.</p><Link href="/app/billing" className="btn-lime mt-5">See plans</Link></div>);
}
export function Stat({ label, value, sub }: { label: string; value: React.ReactNode; sub?: string }) {
  return (<div className="rounded-2xl border border-forest/10 bg-white p-5"><p className="text-sm text-ink-mute">{label}</p><p className="mt-1 text-[34px] leading-none tracking-tight">{value}</p>{sub && <p className="mt-2 text-sm text-ink-soft">{sub}</p>}</div>);
}
export const riskColor = (n: number) => ["#2f9e4f", "#3fae5c", "#cfe8d2", "#dff0d8", "#fbe9d8", "#fbd9d0", "#f8c9cb", "#f3b4bc", "#e0245e", "#c81d54"][Math.min(9, Math.max(0, n - 1))];
export const RiskPill = ({ n }: { n: number }) => <span className="inline-grid h-6 min-w-6 place-items-center rounded px-1 text-xs font-medium" style={{ background: riskColor(n), color: n > 8 || n < 3 ? "#fff" : "#01311d" }}>{n}</span>;
