import { getUserAndProfile, getSeries, getNews, hasPlan } from "@/lib/data";
import { PageTitle, Panel, Locked, SampleNote } from "@/components/appui";
import { IntelCharts } from "@/components/IntelCharts";
export default async function Intelligence() {
  const { profile } = await getUserAndProfile(); const { rows, live } = await getSeries(); const news = await getNews();
  return (<><PageTitle title="Market intelligence" sub="Price, issuance and retirement signals by project type and rating tier, plus market commentary." />
    <SampleNote live={live} />
    {hasPlan(profile!.plan, "pro") ? <IntelCharts series={rows} /> : <Locked need="Professional" feature="Market Intelligence charts" />}
    <div className="mt-8"><Panel title="Market commentary"><ul className="divide-y divide-forest/10">{news.rows.map((n) => <li key={n.id} className="py-4"><p className="text-xs text-ink-mute">{new Date(n.date).toLocaleDateString("en", { dateStyle: "medium" })} {n.tags.map((t) => <span key={t} className="chip ml-1">{t}</span>)}</p><p className="mt-1 text-[17px] font-medium">{n.title}</p><p className="mt-1 text-ink-soft"><b className="text-forest">Our take</b> {n.take}</p></li>)}</ul></Panel></div></>);
}
