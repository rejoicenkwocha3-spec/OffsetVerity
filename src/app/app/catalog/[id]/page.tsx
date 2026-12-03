import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjects, getUserAndProfile } from "@/lib/data";
import { PageTitle, Panel, Stat } from "@/components/appui";
import { RatingBadge } from "@/components/ui";
import { toggleWatch } from "../../actions";
export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id); const { rows } = await getProjects(); const p = rows.find((r) => r.id === id); if (!p) notFound();
  const { sb, user } = await getUserAndProfile();
  const { data: w } = await sb.from("ov_watchlist").select("project_id").eq("user_id", user!.id).eq("project_id", id).maybeSingle();
  const { data: mine } = await sb.from("ov_assessments").select("id,rating,score,created_at").eq("user_id", user!.id).eq("project_id", id).order("created_at", { ascending: false }).limit(5);
  const q = new URLSearchParams({ project_id: String(p.id), name: p.name, type: p.project_type, country: p.country, registry: p.registry, stage: p.status === "early_stage" ? "pre_issuance" : "issued" });
  return (<>
    <Link href="/app/catalog" className="text-sm underline">← Catalog</Link>
    <PageTitle title={p.name} sub={p.summary} right={<div className="flex items-center gap-3"><RatingBadge r={p.rating} size={60} pre={p.status === "early_stage"} />
      <form action={toggleWatch}><input type="hidden" name="project_id" value={p.id} /><input type="hidden" name="on" value={w ? "1" : "0"} /><button className="btn-outline !py-2.5">{w ? "Remove from watchlist" : "Add to watchlist"}</button></form></div>} />
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat label="Catalog score" value={`${p.score}/100`} sub="Illustrative sample" /><Stat label="Price" value={`$${Number(p.price_usd).toFixed(2)}`} sub="USD per tonne" /><Stat label="Volume" value={`${p.volume_kt.toLocaleString()} kt`} /><Stat label="Vintage" value={p.vintage} /></div>
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel title="Project details"><dl className="grid grid-cols-2 gap-y-3 text-[15px]">{[["Registry", `${p.registry} · ${p.registry_id}`], ["Country", p.country], ["Type", p.project_type], ["Stage", p.status === "early_stage" ? "Early stage (pre-issuance)" : "Rated"]].map(([k, v]) => <div key={k} className="contents"><dt className="text-ink-mute">{k}</dt><dd>{v}</dd></div>)}</dl></Panel>
      <Panel title="Your assessments of this project" right={<Link href={`/app/ratings/new?${q}`} className="btn-lime !py-2 text-base">Rate this project</Link>}>
        {mine?.length ? <ul className="divide-y divide-forest/10">{mine.map((a) => <li key={a.id}><Link href={`/app/ratings/${a.id}`} className="flex items-center justify-between py-3"><span className="flex items-center gap-3"><RatingBadge r={a.rating} size={34} />{a.score}/100</span><span className="text-sm text-ink-mute">{new Date(a.created_at).toLocaleDateString("en", { dateStyle: "medium" })}</span></Link></li>)}</ul> : <p className="text-ink-soft">You haven’t assessed this project yet. Run the framework to create a scored, evidenced rating.</p>}
      </Panel>
    </div>
  </>);
}
