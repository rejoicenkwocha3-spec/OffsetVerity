import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ProductVisual } from "@/components/Visuals";
import { Section } from "@/components/ui";
import { products } from "@/lib/content/products";
export const metadata = { title: "Products" };
export default function Products() {
  return (<>
    <PageHero eyebrow="Products" title="Everything you need to assess, price and transact with confidence" sub="Ratings, market intelligence, compliance risk, eligibility and assurance tools in one workspace." />
    <Section tone="cream2"><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {products.map((p) => (
        <Link key={p.slug} href={`/products/${p.slug}`} className="group card flex min-h-[480px] flex-col p-7 transition hover:-translate-y-1">
          <p className="text-xs uppercase tracking-[0.14em] text-ink-mute">{p.group}</p>
          <h2 className="mt-2 text-[26px] leading-tight">{p.name}</h2><p className="mt-3 text-[16px] leading-snug text-ink-soft">{p.card}</p>
          <span className="mt-5 inline-flex items-center gap-2 font-medium group-hover:underline">Learn more <ArrowRight size={16} /></span>
          <div className="mt-auto h-[190px] overflow-hidden rounded-xl bg-indigoish-100/50 p-3"><ProductVisual kind={p.visual} /></div>
        </Link>))}
    </div></Section>
  </>);
}
