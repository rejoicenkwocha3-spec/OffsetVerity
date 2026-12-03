import { getUserAndProfile } from "@/lib/data";
import { PageTitle, Panel } from "@/components/appui";
import { markAllRead } from "../actions";
export default async function Notifications() {
  const { sb, user } = await getUserAndProfile();
  const { data } = await sb.from("ov_notifications").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(50);
  return (<><PageTitle title="Notifications" right={<form action={markAllRead}><button className="btn-outline !py-2.5 text-base">Mark all read</button></form>} />
    <Panel className="!p-0">{data?.length ? <ul className="divide-y divide-forest/10">{data.map((n) => <li key={n.id} className={`flex gap-4 p-5 ${n.read ? "" : "bg-lime-100/50"}`}><span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${n.read ? "bg-forest/20" : "bg-[#e0245e]"}`} /><div><p className="font-medium">{n.title}</p>{n.body && <p className="text-ink-soft">{n.body}</p>}<p className="mt-1 text-xs text-ink-mute">{new Date(n.created_at).toLocaleString("en")}</p></div></li>)}</ul> : <p className="p-8 text-center text-ink-soft">You’re all caught up.</p>}</Panel></>);
}
