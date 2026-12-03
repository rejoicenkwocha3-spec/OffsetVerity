import Link from "next/link";
import { notFound } from "next/navigation";
import { getUserAndProfile } from "@/lib/data";
import { PILLARS } from "@/lib/rating";
import { PageTitle, Panel } from "@/components/appui";
import { RatingBadge } from "@/components/ui";
import { EvidenceUploader } from "@/components/EvidenceUploader";
import { deleteAssessment } from "../../actions";
import { Flag } from "lucide-react";
export default async function Assessment({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id); const { sb, user } = await getUserAndProfile();
  const { data: a } = await sb.from("ov_assessments").select("*").eq("id", id).eq("user_id", user!.id).maybeSingle(); if (!a) notFound();
  const { data: files } = await sb.from("ov_evidence_files").select("*").eq("assessment_id", id).order("created_at", { ascending: false });
  const q = new URLSearchParams({ ...(a.project_id ? { project_id: String(a.project_id) } : {}), name: a.project_name, type: a.project_type ?? "", country: a.country ?? "", registry: a.registry ?? "", stage: a.stage });
  return (<>
    <Link href="/app/ratings" className="text-sm underline">← Ratings</Link>
    <PageTitle title={a.project_name} sub={[a.project_type, a.country, a.registry].filter(Boolean).join(" · ")} right={<div className="flex items-center gap-4"><RatingBadge r={a.rating} size={72} pre={a.stage === "pre_issuance"} /><div><p className="text-[40px] leading-none">{a.score}<span className="text-lg text-ink-mute">/100</span></p><p className="text-sm text-ink-mute">Framework {a.framework_version}</p></div></div>} />
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-6">
        <Panel title="Rationale" right={<span className="chip">{a.rationale_source === "ai" ? "AI-drafted (score set by rules)" : "Rules-based text"}</span>}><p className="text-[17px] leading-relaxed">{a.rationale}</p></Panel>
        <Panel title="Pillar scores"><ul className="space-y-4">{PILLARS.map((p) => { const s = a.pillar_scores[p.id] as number; return (
          <li key={p.id}><div className="mb-1 flex justify-between text-sm"><span>{p.name} <span className="text-ink-mute">· {p.weight}%</span></span><span>{s}</span></div>
            <div className="h-2.5 overflow-hidden rounded-full bg-forest/10" role="img" aria-label={`${p.name} ${s} out of 100`}><div className="h-full rounded-full" style={{ width: `${s}%`, background: s >= 75 ? "#2f9e4f" : s >= 50 ? "#f0b429" : "#e0245e" }} /></div></li>); })}</ul></Panel>
      </div>
      <div className="space-y-6">
        <Panel title={`Evidence flags (${(a.flags as string[]).length})`}>{(a.flags as string[]).length ? <ul className="space-y-3">{(a.flags as string[]).map((f) => <li key={f} className="flex gap-3 text-[15px]"><Flag size={16} className="mt-1 shrink-0 text-[#e0245e]" />{f}</li>)}</ul> : <p className="text-ink-soft">No open flags.</p>}</Panel>
        <Panel title="Evidence files"><EvidenceUploader assessmentId={a.id} userId={user!.id} initial={(files ?? []).map((f) => ({ id: f.id, name: f.name, path: f.path, size: f.size }))} /></Panel>
        <Panel title="Actions"><div className="flex flex-wrap gap-3"><Link href={`/app/ratings/new?${q}`} className="btn-outline !py-2.5">Re-rate with new evidence</Link>
          <form action={deleteAssessment}><input type="hidden" name="id" value={a.id} /><button className="btn !border !border-red-200 !py-2.5 text-red-700 hover:bg-red-50">Delete</button></form></div>
          <p className="mt-3 text-xs text-ink-mute">Created {new Date(a.created_at).toLocaleString("en")}. Re-rating creates a new dated record and uses one assessment credit.</p></Panel>
      </div>
    </div>
  </>);
}
