import Link from "next/link";
import { getUserAndProfile, usageThisMonth } from "@/lib/data";
import { PageTitle, Panel } from "@/components/appui";
import { RatingBadge } from "@/components/ui";
export default async function Ratings() {
  const { sb, user, profile } = await getUserAndProfile();
  const { data, error } = await sb.from("ov_assessments").select("id,project_name,project_type,country,rating,score,stage,created_at,rationale_source").eq("user_id", user!.id).order("created_at", { ascending: false });
  const usage = await usageThisMonth(sb, user!.id, profile!.plan);
  return (<>
    <PageTitle title="Ratings" sub="Every assessment you create is scored by the published framework and stored with its evidence." right={<Link href="/app/ratings/new" className="btn-lime">New assessment</Link>} />
    {error && <p className="mb-4 rounded-xl bg-[#fff6dd] px-4 py-3 text-sm text-[#6b5200]">Database tables are not installed yet. Run supabase/migrations/0001_init.sql in the Supabase SQL editor.</p>}
    <p className="mb-4 text-sm text-ink-soft">{usage.used} of {usage.limit} assessments used this month on the <b className="capitalize">{profile!.plan}</b> plan.</p>
    <Panel className="!p-0">{data?.length ? <ul className="divide-y divide-forest/10">{data.map((a) => (
      <li key={a.id}><Link href={`/app/ratings/${a.id}`} className="flex flex-wrap items-center gap-4 p-5 hover:bg-forest/[.02]"><RatingBadge r={a.rating} size={48} pre={a.stage === "pre_issuance"} />
        <div className="min-w-0 flex-1"><p className="font-medium">{a.project_name}</p><p className="text-sm text-ink-mute">{[a.project_type, a.country].filter(Boolean).join(" · ")}</p></div>
        <span className="text-[18px]">{a.score}/100</span><span className="text-sm text-ink-mute">{new Date(a.created_at).toLocaleDateString("en", { dateStyle: "medium" })}</span></Link></li>))}</ul>
      : <div className="p-10 text-center"><p className="text-[20px]">No assessments yet</p><p className="mt-1 text-ink-soft">Describe a project, answer the pillar questions and get a stored, reproducible rating.</p><Link href="/app/ratings/new" className="btn-lime mt-5">Rate your first project</Link></div>}</Panel>
  </>);
}
