import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { faqs } from "@/lib/content/site";
export const metadata = { title: "FAQs" };
export default function Faqs() {
  return (<><PageHero eyebrow="FAQs" title="Frequently asked questions" cta={false} />
    <Section className="!pt-0"><div className="max-w-3xl divide-y divide-forest/10 border-y border-forest/10">{faqs.map((f) => <details key={f.q} className="group py-6"><summary className="flex cursor-pointer list-none items-center justify-between text-[21px]">{f.q}<span className="text-2xl transition group-open:rotate-45">+</span></summary><p className="mt-3 text-[17px] text-ink-soft">{f.a}</p></details>)}</div></Section></>);
}
