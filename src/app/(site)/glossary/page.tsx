import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { glossary } from "@/lib/content/site";
export const metadata = { title: "Glossary" };
export default function Glossary() {
  return (<><PageHero eyebrow="Glossary" title="Carbon market terms, in plain language" cta={false} />
    <Section className="!pt-0"><dl className="grid gap-x-10 gap-y-8 md:grid-cols-2">{glossary.map(([t, d]) => <div key={t} className="border-t border-forest/15 pt-5"><dt className="text-[22px]">{t}</dt><dd className="mt-2 text-ink-soft">{d}</dd></div>)}</dl></Section></>);
}
