import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, Eyebrow, LinkButton } from "@/components/ui";
import { solutions, solutionBySlug } from "@/lib/content/solutions";
import { productBySlug } from "@/lib/content/products";
export const dynamicParams = false;
export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const s = solutionBySlug((await params).slug); return { title: s?.name, description: s?.hero.sub }; }
export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = solutionBySlug((await params).slug); if (!s) notFound();
  return (<>
    <PageHero tone="forest" eyebrow={s.audience} title={s.hero.title} sub={s.hero.sub} />
    <Section><Eyebrow>The challenge</Eyebrow><h2 className="h-section max-w-3xl">What gets in the way</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{s.problems.map((p) => <div key={p.t} className="card p-7"><h3 className="text-[22px]">{p.t}</h3><p className="mt-3 text-ink-soft">{p.b}</p></div>)}</div></Section>
    <Section tone="cream2"><Eyebrow>The outcome</Eyebrow><h2 className="h-section max-w-3xl">What you get with OffsetVerity</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{s.outcomes.map((o, i) => <div key={o.t} className="rounded-card bg-white p-7 shadow-card"><span className="grid h-10 w-10 place-items-center rounded-full bg-lime">{i + 1}</span><h3 className="mt-5 text-[22px]">{o.t}</h3><p className="mt-3 text-ink-soft">{o.b}</p></div>)}</div>
      <ul className="mt-10 grid gap-3 md:grid-cols-3">{s.uses.map((u) => <li key={u} className="flex gap-3"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime"><Check size={12} /></span>{u}</li>)}</ul></Section>
    <Section><h2 className="h-card mb-8">Products that power this</h2><div className="grid gap-5 md:grid-cols-3">{s.products.map((slug) => { const p = productBySlug(slug)!; return <Link key={slug} href={`/products/${slug}`} className="card p-6 hover:border-forest/30"><h3 className="text-[22px]">{p.name}</h3><p className="mt-2 text-ink-soft">{p.card}</p><span className="mt-4 inline-flex items-center gap-2 font-medium">Learn more <ArrowRight size={16} /></span></Link>; })}</div>
      <div className="mt-10"><LinkButton href="/signup" className="py-2.5 pl-6 pr-2.5">Get free access</LinkButton></div></Section>
  </>);
}
