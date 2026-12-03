import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ProductVisual } from "@/components/Visuals";
import { Section, Eyebrow, LinkButton } from "@/components/ui";
import { products, productBySlug } from "@/lib/content/products";
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const p = productBySlug((await params).slug); return { title: p?.name, description: p?.hero.sub }; }
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug); if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (<>
    <PageHero tone="forest" eyebrow={p.group} title={p.hero.title} sub={p.hero.sub} />
    <Section className="!pb-0"><div className="grid gap-px overflow-hidden rounded-card border border-forest/10 bg-forest/10 sm:grid-cols-2 lg:grid-cols-4">
      {p.stats.map((s) => <div key={s.l} className="bg-cream-2 p-7"><p className="text-[40px] leading-none tracking-tight">{s.v}</p><p className="mt-3 text-[15px] text-ink-soft">{s.l}</p></div>)}</div></Section>
    {p.features.map((f, i) => (
      <Section key={f.title} tone={i % 2 ? "cream2" : "cream"}>
        <div className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <div><Eyebrow>Feature {i + 1}</Eyebrow><h2 className="h-section !text-[36px] sm:!text-[46px]">{f.title}</h2><p className="lead mt-5">{f.body}</p>
            <ul className="mt-6 space-y-3">{f.bullets.map((b) => <li key={b} className="flex gap-3 text-[17px]"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime"><Check size={12} /></span>{b}</li>)}</ul></div>
          <div className="card h-[360px] overflow-hidden bg-indigoish-100/40 p-6"><ProductVisual kind={p.visual} /></div>
        </div>
      </Section>))}
    <Section tone="forest"><Eyebrow light>How it works</Eyebrow><h2 className="h-section max-w-2xl">From question to answer in four steps</h2>
      <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{p.steps.map((s, i) => <li key={s.t} className="rounded-card border border-white/15 p-7"><span className="grid h-10 w-10 place-items-center rounded-full bg-lime text-forest">{i + 1}</span><h3 className="mt-6 text-[22px]">{s.t}</h3><p className="mt-2 text-white/70">{s.b}</p></li>)}</ol>
      <div className="mt-10"><LinkButton href="/signup" className="py-2.5 pl-6 pr-2.5">Get free access</LinkButton></div></Section>
    <Section><h2 className="h-section">Questions about {p.name}</h2>
      <div className="mt-10 max-w-3xl divide-y divide-forest/10 border-y border-forest/10">{p.faq.map((f) => <details key={f.q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between text-[20px]">{f.q}<span className="text-2xl transition group-open:rotate-45">+</span></summary><p className="mt-3 text-ink-soft">{f.a}</p></details>)}</div></Section>
    <Section tone="cream2"><h2 className="h-card mb-8">Explore more products</h2><div className="grid gap-5 md:grid-cols-3">{others.map((o) => <Link key={o.slug} href={`/products/${o.slug}`} className="card p-6 hover:border-forest/30"><h3 className="text-[22px]">{o.name}</h3><p className="mt-2 text-ink-soft">{o.nav}</p><span className="mt-4 inline-flex items-center gap-2 font-medium">Learn more <ArrowRight size={16} /></span></Link>)}</div></Section>
  </>);
}
