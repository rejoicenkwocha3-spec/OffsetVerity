import { PageHero } from "@/components/PageHero";
import { Section, LinkButton } from "@/components/ui";
import { reports } from "@/lib/content/site";
export const metadata = { title: "Reports" };
export default function Reports() {
  return (<><PageHero eyebrow="Reports" title="Independent research powering carbon market decisions" cta={false} />
    <Section className="!pt-0"><div className="grid gap-5 md:grid-cols-2">{reports.map((r) => (
      <article key={r.title} className="card flex gap-6 p-6"><div className="grid h-44 w-32 shrink-0 place-items-end rounded-lg bg-forest p-3 text-left text-sm leading-tight text-white"><span>{r.title}</span></div>
        <div className="flex flex-col"><h2 className="text-[24px]">{r.title}</h2><p className="mt-2 text-ink-soft">{r.blurb}</p><p className="mt-2 text-sm text-ink-mute">{r.pages} pages · Available inside the app after sign-up</p><div className="mt-auto pt-4"><LinkButton href="/signup" variant="outline" arrow={false} className="!py-2 text-base">Get access</LinkButton></div></div></article>))}</div></Section></>);
}
