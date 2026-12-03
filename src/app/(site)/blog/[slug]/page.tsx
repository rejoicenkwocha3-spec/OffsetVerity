import { notFound } from "next/navigation";
import Link from "next/link";
import { Section, LinkButton } from "@/components/ui";
import { posts } from "@/lib/content/site";
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const p = posts.find((x) => x.slug === slug); return { title: p?.title, description: p?.excerpt }; }
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = posts.find((x) => x.slug === slug); if (!p) notFound();
  return (<Section><article className="mx-auto max-w-3xl"><Link href="/blog" className="text-sm underline">← All articles</Link>
    <p className="mt-8 text-sm text-ink-mute">{p.tag} · {new Date(p.date).toLocaleDateString("en", { dateStyle: "long" })} · {p.mins} mins</p>
    <h1 className="mt-3 text-[40px] leading-tight tracking-tight sm:text-[56px]">{p.title}</h1><p className="lead mt-5">{p.excerpt}</p>
    <div className="mt-10 space-y-6 text-[19px] leading-[1.7]">{p.body.map((t, i) => <p key={i}>{t}</p>)}</div>
    <div className="mt-14 rounded-card bg-forest p-8 text-white"><p className="text-[24px]">Put the framework to work.</p><div className="mt-5"><LinkButton href="/signup" className="py-2.5 pl-6 pr-2.5">Get free access</LinkButton></div></div></article></Section>);
}
