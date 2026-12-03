import { PageHero } from "@/components/PageHero";
import { Section, LinkButton } from "@/components/ui";
import { careers } from "@/lib/content/site";
export const metadata = { title: "Careers" };
export default function Careers() {
  return (<><PageHero eyebrow="Careers" title="Build the data infrastructure for global carbon markets" cta={false} />
    <Section className="!pt-0"><div className="divide-y divide-forest/10 border-y border-forest/10">{careers.map((c) => (
      <div key={c.title} className="flex flex-wrap items-center justify-between gap-4 py-6"><div><h2 className="text-[24px]">{c.title}</h2><p className="text-ink-soft">{c.team} · {c.loc}</p></div><LinkButton href="/get-in-touch" variant="outline" arrow={false}>Enquire</LinkButton></div>))}</div></Section></>);
}
