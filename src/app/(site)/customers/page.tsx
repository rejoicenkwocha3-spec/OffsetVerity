import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
const cases = [
  { who: "Project developers", h: "From pitch deck to evidence file", b: "Developers use a pre-issuance rating to show counterparties where the project is strong and what remains open, shortening diligence cycles.", pts: ["Rate before first sale", "Attach evidence once", "Re-rate as documents arrive"] },
  { who: "Corporate buyers", h: "Procure to a defensible quality floor", b: "Procurement teams set a minimum rating, compare offers on the same attributes and keep a record of every decision.", pts: ["Rating floor in the search", "Side-by-side offers", "Decision log"] },
  { who: "Investors", h: "See what drives value in the portfolio", b: "Analysts combine pillar scores, price curves and country risk to understand exposure and spot under-priced quality.", pts: ["Watchlist and exposure", "Price vs rating tier", "Country downgrade stress test"] },
  { who: "Policy makers", h: "Evidence for rule design", b: "Regulators and registries use the open framework to benchmark pipelines and reference transparent criteria.", pts: ["Pipeline benchmarking", "Open methodology", "Change monitoring"] },
];
export const metadata = { title: "Customers" };
export default function Customers() {
  return (<>
    <PageHero eyebrow="Customers" title="How teams use OffsetVerity to make real climate impact" sub="Illustrative scenarios built from the way the platform is designed to be used. Publish named customer stories here once you have permission." cta={false} />
    <Section tone="cream2"><div className="grid gap-6 md:grid-cols-2">{cases.map((c, i) => (
      <article key={c.who} className="rounded-[26px] p-[6px]" style={{ background: ["linear-gradient(135deg,#c9b800,#c9b80055)", "linear-gradient(135deg,#2a3fd0,#2a3fd055)", "linear-gradient(135deg,#d4202c,#d4202c55)", "linear-gradient(135deg,#1b6b3a,#1b6b3a55)"][i] }}>
        <div className="h-full rounded-[20px] bg-white p-8"><span className="chip">{c.who}</span><h2 className="mt-4 text-[28px] leading-tight">{c.h}</h2><p className="mt-3 text-ink-soft">{c.b}</p><ul className="mt-5 list-disc space-y-1 pl-5 text-[16px]">{c.pts.map((p) => <li key={p}>{p}</li>)}</ul></div></article>))}</div></Section>
  </>);
}
