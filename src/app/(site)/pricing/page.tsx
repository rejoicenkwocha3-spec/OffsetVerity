import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { plans, comparison, faqs } from "@/lib/content/site";
export const metadata = { title: "Pricing" };
export default function Pricing() {
  return (<>
    <PageHero eyebrow="Pricing" title="Simple plans that grow with your portfolio" sub="Start free. Upgrade when you need more assessments, intelligence and team features." cta={false} />
    <Section className="!pt-0"><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {plans.map((p) => (
        <div key={p.id} className={`relative flex flex-col rounded-[26px] p-8 ${p.featured ? "bg-forest text-white shadow-[0_30px_60px_-24px_rgba(1,49,29,.5)]" : "card"}`}>
          {p.featured && <span className="absolute -top-3 left-8 rounded-pill bg-lime px-3 py-1 text-xs font-medium text-forest">Most popular</span>}
          <h2 className="text-[26px]">{p.name}</h2><p className={`mt-2 min-h-[48px] ${p.featured ? "text-white/70" : "text-ink-soft"}`}>{p.blurb}</p>
          <p className="mt-6 text-[56px] leading-none tracking-tight">{p.price}</p><p className={`mt-2 text-sm ${p.featured ? "text-white/60" : "text-ink-mute"}`}>{p.cadence}</p>
          <ul className="mt-7 space-y-3 text-[16px]">{p.features.map((f) => <li key={f} className="flex gap-3"><span className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full ${p.featured ? "bg-lime text-forest" : "bg-lime"}`}><Check size={12} /></span>{f}</li>)}</ul>
          <Link href={p.id === "free" ? "/signup" : `/signup?plan=${p.id}`} className={`mt-auto ${p.featured ? "btn-lime" : "btn-outline"} mt-8 w-full`}>{p.cta}</Link>
        </div>))}
    </div>
    <p className="mt-6 text-sm text-ink-mute">Paid plans are bought through secure Selar checkout. Your plan is activated after payment is confirmed. Sign in to your workspace and open Billing to upgrade.</p></Section>
    <Section tone="cream2"><h2 className="h-section">Compare plans</h2>
      <div className="mt-10 overflow-x-auto rounded-card border border-forest/10 bg-white"><table className="w-full min-w-[720px] text-left text-[16px]">
        <thead><tr className="border-b border-forest/10 text-sm"><th className="p-5 font-medium">Feature</th>{plans.map((p) => <th key={p.id} className="p-5 font-medium">{p.name}</th>)}</tr></thead>
        <tbody>{comparison.map((r) => <tr key={r.row} className="border-b border-forest/5 last:border-0"><td className="p-5">{r.row}</td>{r.vals.map((v, i) => <td key={i} className="p-5">{v === true ? <Check size={18} className="text-forest-600" /> : v === false ? <Minus size={18} className="text-forest/25" /> : v}</td>)}</tr>)}</tbody></table></div></Section>
    <Section><h2 className="h-section">Pricing questions</h2>
      <div className="mt-10 max-w-3xl divide-y divide-forest/10 border-y border-forest/10">{faqs.filter((f) => /billing|free|cancel|API/i.test(f.q + f.a)).map((f) => <details key={f.q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between text-[20px]">{f.q}<span className="text-2xl transition group-open:rotate-45">+</span></summary><p className="mt-3 text-ink-soft">{f.a}</p></details>)}</div></Section>
  </>);
}
