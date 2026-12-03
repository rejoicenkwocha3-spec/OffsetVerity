import { getUserAndProfile } from "@/lib/data";
import { PageTitle, Panel } from "@/components/appui";
import { ToolkitTool } from "@/components/ToolkitTool";
export default async function Toolkit() {
  const { sb, user } = await getUserAndProfile();
  const { data } = await sb.from("ov_saved_analyses").select("id,title,created_at,result").eq("user_id", user!.id).eq("kind", "toolkit").order("created_at", { ascending: false }).limit(10);
  return (<><PageTitle title="Decarbonization toolkit" sub="Free on every plan. Combine instruments and see how each one counts against your target." /><ToolkitTool />
    {!!data?.length && <div className="mt-8"><Panel title="Saved plans"><ul className="divide-y divide-forest/10 text-sm">{data.map((d) => <li key={d.id} className="flex justify-between py-3"><span>{d.title}</span><span className="text-ink-mute">{Math.round((d.result as { pct?: number }).pct ?? 0)}% covered · {new Date(d.created_at).toLocaleDateString("en", { dateStyle: "medium" })}</span></li>)}</ul></Panel></div>}</>);
}
