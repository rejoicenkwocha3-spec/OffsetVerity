import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
export const metadata = { title: "Get in touch" };
export default function Contact() {
  return (<><PageHero eyebrow="Contact" title="Get in touch" sub="Questions about plans, partnerships or the data? Send us a note and we’ll reply by email." cta={false} />
    <Section className="!pt-0"><div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
      <div className="space-y-6"><div className="card p-6"><h2 className="text-[20px]">Support</h2><p className="mt-2 text-ink-soft">Signed-in customers can reach us from Settings in the app.</p></div>
        <div className="card p-6"><h2 className="text-[20px]">Partnerships</h2><p className="mt-2 text-ink-soft">Data providers, verifiers and advisers: tell us how you’d like to work together.</p></div>
        <div className="card p-6"><h2 className="text-[20px]">Press</h2><p className="mt-2 text-ink-soft">Select “Press &amp; media” and describe your request.</p></div></div>
      <ContactForm /></div></Section></>);
}
