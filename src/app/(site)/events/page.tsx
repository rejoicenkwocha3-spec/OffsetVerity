import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { events } from "@/lib/content/site";
export const metadata = { title: "Events & webinars" };
export default function Events() {
  return (<><PageHero eyebrow="Events & webinars" title="Join and learn what’s shaping the carbon markets" cta={false} />
    <Section className="!pt-0"><div className="space-y-4">{events.map((e) => { const d = new Date(e.date); return (
      <div key={e.title} className="card flex items-center gap-6 p-6"><span className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-lime text-center leading-tight"><span><span className="block text-[28px]">{d.getDate()}</span><span className="text-sm">{d.toLocaleDateString("en", { month: "short" })}</span></span></span>
        <div><p className="text-sm text-ink-mute">{e.mode} · {d.getFullYear()}</p><h2 className="text-[22px] leading-snug">{e.title}</h2></div></div>); })}</div></Section></>);
}
