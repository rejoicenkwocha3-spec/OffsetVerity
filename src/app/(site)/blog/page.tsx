import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { posts } from "@/lib/content/site";
export const metadata = { title: "Blog" };
export default function Blog() {
  return (<><PageHero eyebrow="Blog" title="Latest thinking on carbon markets, data and policy" cta={false} />
    <Section className="!pt-0"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{posts.map((p) => (
      <Link key={p.slug} href={`/blog/${p.slug}`} className="group card overflow-hidden transition hover:-translate-y-1"><div className="h-44 bg-[linear-gradient(135deg,#0a4a2b,#01311d)] p-6"><span className="rounded-pill bg-lime px-3 py-1 text-sm">{p.tag}</span></div>
        <div className="p-6"><p className="text-sm text-ink-mute">{new Date(p.date).toLocaleDateString("en", { dateStyle: "medium" })} · {p.mins} mins</p><h2 className="mt-2 text-[22px] leading-snug group-hover:underline">{p.title}</h2><p className="mt-2 text-ink-soft">{p.excerpt}</p></div></Link>))}</div></Section></>);
}
