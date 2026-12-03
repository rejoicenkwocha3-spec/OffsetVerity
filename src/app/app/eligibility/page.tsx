import { getUserAndProfile, hasPlan } from "@/lib/data";
import { PageTitle, Panel, Locked } from "@/components/appui";
import { EligibilityTool } from "@/components/EligibilityTool";
export default async function Eligibility() {
  const { sb, user, profile } = await getUserAndProfile(); const ok = hasPlan(profile!.plan, "team");
  const { data } = await sb.from("ov_saved_analyses").select("id,title,created_at,result").eq("user_id", user!.id).eq("kind", "eligibility").order("created_at", { ascending: false }).limit(10);
  return (<><PageTitle title="Mechanism eligibility & value" sub="Screen a facility against a mechanism, get a gap plan and an indicative value range." />
    {ok ? <EligibilityTool /> : <Locked need="Team" feature="Mechanism eligibility assessments" />}
    {ok && !!data?.length && <div className="mt-8"><Panel title="Saved assessments"><ul className="divide-y divide-forest/10 text-sm">{data.map((d) => <li key={d.id} className="flex justify-between py-3"><span>{d.title}</span><span className="text-ink-mute">{(d.result as { eligible?: boolean }).eligible ? "Eligible" : "Gaps"} · {new Date(d.created_at).toLocaleDateString("en", { dateStyle: "medium" })}</span></li>)}</ul></Panel></div>}</>);
}
