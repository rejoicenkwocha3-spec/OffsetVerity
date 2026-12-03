import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { solutions } from "@/lib/content/solutions";
export const metadata = { title: "Solutions" };
export default function Solutions() {
  return (<>
    <PageHero eyebrow="Solutions" title="Built around the decisions you actually make" sub="Pick your role and see how OffsetVerity supports the work, from financing a project to procuring supply." />
    {(["Carbon Markets", "Commodities"] as const).map((g, k) => (
      <Section key={g} tone={k ? "cream2" : "cream"}><h2 className="h-card mb-8">{g}</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{solutions.filter((s) => s.group === g).map((s) => (
          <Link key={s.slug} href={`/solutions/${s.slug}`} className="group card flex min-h-[260px] flex-col p-8 transition hover:-translate-y-1">
            <span className="chip self-start">{s.audience}</span><h3 className="h-card mt-5">{s.name}</h3><p className="mt-3 text-ink-soft">{s.nav}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-6 font-medium group-hover:underline">Learn more <ArrowRight size={16} /></span></Link>))}</div></Section>))}
  </>);
}
