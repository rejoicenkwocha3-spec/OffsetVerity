import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { pageCopy } from "@/lib/content/site";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pageCopy).map((page) => ({ page }));
export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) { const c = pageCopy[(await params).page]; return { title: c?.title, description: c?.sub }; }
export default async function ContentPage({ params }: { params: Promise<{ page: string }> }) {
  const c = pageCopy[(await params).page]; if (!c) notFound();
  return (<><PageHero title={c.title} sub={c.sub} cta={false} />
    <Section className="!pt-0"><div className="grid gap-x-12 gap-y-10 md:grid-cols-2">{c.blocks.map((b) => <div key={b.h} className="border-t border-forest/15 pt-6"><h2 className="text-[26px]">{b.h}</h2><p className="mt-3 text-[18px] leading-relaxed text-ink-soft">{b.p}</p></div>)}</div></Section></>);
}
