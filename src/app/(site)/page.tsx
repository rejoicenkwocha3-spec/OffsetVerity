import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LinkButton, Section, Eyebrow, Arrow } from "@/components/ui";
import { DashboardMockup } from "@/components/DashboardMockup";
import { ProductVisual } from "@/components/Visuals";
import { Carousel } from "@/components/Carousel";
import { Newsletter } from "@/components/Newsletter";
import { products } from "@/lib/content/products";
import { posts, events } from "@/lib/content/site";

const audiences = [
  { t: "Project developers", b: "Understand how your project is assessed and priced, and use independent data to attract investment and maximise value.", h: "/solutions/secure-project-finance" },
  { t: "Buyers and investors", b: "Compare projects, assess quality and delivery risk, and track market and pricing signals to optimise your climate impact and return.", h: "/solutions/procure-carbon-credits" },
  { t: "Policy makers", b: "Use independent, transparent data to inform policy design, compliance frameworks and national carbon and commodity strategies.", h: "/solutions/build-market-infrastructure" },
];
const stories = [
  { c: "#c9b800", who: "A project developer", q: "We had a strong methodology, but a published rating gave buyers a common language. It helped us explain additionality and permanence in a way that resonates, and shortened our diligence calls." },
  { c: "#2a3fd0", who: "A corporate buyer", q: "We think about where we can invest to make the most impact on the planet, not just on us. A transparent score and the evidence behind it is what makes our procurement decisions defensible." },
  { c: "#d4202c", who: "An investment analyst", q: "Pillar-level scores beat a single headline grade. We can see which risk drives a rating, compare it to price and decide whether the premium is justified." },
];
const tabs = ["Ratings", "Market Intelligence", "Article 6 & CORSIA Hub", "Market Gateway", "Mechanism Eligibility", "EAC Assurance", "Commodity Insights"];

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="wrap pb-6 pt-4 sm:pt-6">
        <div className="relative overflow-hidden rounded-[28px] bg-forest text-white sm:rounded-[40px]">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_110%,#2f8f4e55,transparent_55%),radial-gradient(ellipse_at_90%_0%,#0a4a2b,transparent_50%)]" />
          <div className="relative grid gap-10 pl-6 pt-12 sm:pl-12 sm:pt-16 lg:grid-cols-[0.82fr_1.18fr] lg:gap-0 lg:pl-[96px] lg:pt-[96px]">
            <div className="pb-10 pr-6 sm:pr-12 lg:pb-[96px] lg:pr-0">
              <h1 className="reveal text-[48px] leading-[1.06] tracking-[-0.025em] sm:text-[68px] lg:text-[84px]">Confidence for every carbon credit and commodity decision.</h1>
              <div className="reveal mt-10 flex flex-wrap gap-3" style={{ animationDelay: ".12s" }}>
                <Link href="/signup" className="btn-lime py-3 pl-7 pr-3 text-[20px]">Get free access <span className="arrow h-9 w-9"><ArrowRight size={18} /></span></Link>
                <Link href="/login" className="btn-outline-light py-3.5 text-[20px]">Sign in</Link>
              </div>
            </div>
            <div className="reveal relative lg:mt-12 lg:min-h-[640px]" style={{ animationDelay: ".2s" }}>
              <div className="lg:absolute lg:left-0 lg:top-0 lg:w-[132%]"><DashboardMockup /></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Positioning + product carousel */}
      <section className="overflow-hidden pb-20 pt-20 sm:pt-28">
        <div className="wrap text-center">
          <h2 className="mx-auto max-w-[1100px] text-[40px] leading-[1.08] tracking-[-0.025em] sm:text-[64px] lg:text-[82px]">Trusted ratings and market intelligence for credits and lower-carbon commodities</h2>
          <p className="lead mx-auto mt-8 max-w-2xl">From project-level ratings and eligibility assessment to market-wide pricing, OffsetVerity gives market participants the intelligence to transact, invest and build with confidence.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <LinkButton href="/signup" className="py-2.5 pl-6 pr-2.5">Get started</LinkButton>
            <LinkButton href="/login" variant="outline" arrow={false}>Sign in</LinkButton>
          </div>
        </div>
        <div className="mt-16 overflow-hidden" aria-hidden>
          <div className="marquee flex w-max gap-5 pl-5">
            {[...products.slice(0, 4), ...products.slice(0, 4)].map((p, i) => (
              <div key={i} className="card h-[220px] w-[404px] shrink-0 overflow-hidden bg-white p-5"><ProductVisual kind={p.visual} /></div>))}
          </div>
        </div>
        <div className="wrap mt-10 flex flex-wrap justify-center gap-2">
          {tabs.map((t, i) => <Link key={t} href={`/products/${products[i].slug}`} className="rounded-pill border border-forest/15 bg-white px-4 py-2 text-[15px] hover:border-forest">{t}</Link>)}
        </div>
      </section>

      {/* 3. Audience strip */}
      <section className="border-y border-forest/10 bg-cream-2 py-10" aria-label="Who OffsetVerity is built for">
        <p className="wrap mb-7 text-center text-[19px] text-ink-soft">Built for developers, buyers, investors and governments worldwide</p>
        <div className="overflow-hidden" aria-hidden>
          <div className="marquee flex w-max gap-4">
            {Array.from({ length: 2 }).flatMap((_, k) => ["Project developers", "Corporate buyers", "Investors & funds", "Registries & standards", "Governments", "Commodity producers", "Offtakers", "Verifiers & advisers", "Traders & brokers"].map((t) => (
              <span key={t + k} className="rounded-pill border border-forest/15 bg-white px-7 py-3.5 text-[19px] text-forest">{t}</span>)))}
          </div>
        </div>
      </section>

      {/* 4. Explore products */}
      <section className="relative overflow-hidden bg-cream-2 py-20 sm:py-28">
        <div className="wrap">
          <h2 className="h-section">Explore our products</h2>
          <p className="lead mt-5 max-w-3xl text-forest/80">Whether you&apos;re assessing carbon projects, analysing pricing data or comparing scope 3 decarbonisation options, OffsetVerity has the data, insights and tools to help you act with confidence.</p>
          <div className="mt-12">
            <Carousel label="Products">
              {products.map((p) => (
                <article key={p.slug} className="card flex h-[560px] w-[86vw] shrink-0 snap-start flex-col p-8 sm:w-[404px]">
                  <h3 className="text-[30px] leading-tight">{p.name}</h3>
                  <p className="mt-3 text-[17px] leading-snug text-ink-soft">{p.card}</p>
                  <Link href={`/products/${p.slug}`} className="mt-6 inline-flex items-center gap-2 text-[18px] font-medium hover:underline">Learn more <ArrowRight size={18} /></Link>
                  <div className="mt-auto h-[240px] overflow-hidden rounded-xl bg-indigoish-100/50 p-4"><ProductVisual kind={p.visual} /></div>
                </article>))}
            </Carousel>
          </div>
        </div>
      </section>

      {/* 5. CTA band */}
      <Section tone="forest" className="!py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div><Eyebrow light>Start in minutes</Eyebrow><h2 className="h-section max-w-3xl">See where your portfolio stands, free for your first assessments.</h2></div>
          <div className="flex flex-wrap gap-3 lg:justify-end"><LinkButton href="/signup" className="py-2.5 pl-6 pr-2.5">Get free access</LinkButton><LinkButton href="/login" variant="outline-light" arrow={false}>Sign in</LinkButton></div>
        </div>
      </Section>

      {/* 6. Audiences */}
      <Section>
        <h2 className="h-section max-w-3xl">One platform, whichever side of the market you&apos;re on</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {audiences.map((a, i) => (
            <Link key={a.t} href={a.h} className="group card flex min-h-[340px] flex-col p-8 transition hover:-translate-y-1">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-lime text-lg">{i + 1}</span>
              <h3 className="h-card mt-8">{a.t}</h3><p className="mt-3 text-[17px] leading-snug text-ink-soft">{a.b}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[18px] font-medium group-hover:underline">Learn more <ArrowRight size={18} /></span>
            </Link>))}
        </div>
      </Section>

      {/* 7. Report banner */}
      <section className="wrap pb-20">
        <div className="relative overflow-hidden rounded-[28px] bg-forest p-8 text-white sm:rounded-[40px] sm:p-14">
          <div aria-hidden className="absolute -right-20 -top-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,#bff10233,transparent_65%)]" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div><Eyebrow light>Report</Eyebrow><h2 className="h-section">Market Outlook 2027</h2>
              <p className="mt-4 max-w-xl text-lg text-white/75">Supply, demand and the widening premium for quality across project types, with the pillar data behind it.</p></div>
            <div className="md:text-right"><LinkButton href="/reports" className="py-2.5 pl-6 pr-2.5">Read the report</LinkButton></div>
          </div>
        </div>
      </section>

      {/* 8. Scenarios (testimonial-style) */}
      <Section tone="cream2">
        <h2 className="h-section max-w-3xl">Empowering our customers to make real climate impact</h2>
        <p className="mt-4 text-sm text-ink-mute">Illustrative scenarios based on how teams use the platform. Replace with customer quotes once you have permission to publish them.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stories.map((s) => (
            <figure key={s.who} className="rounded-[26px] p-[6px]" style={{ background: `linear-gradient(135deg, ${s.c}, ${s.c}55, ${s.c})` }}>
              <div className="flex h-full min-h-[420px] flex-col rounded-[20px] bg-white p-8">
                <figcaption className="text-lg font-medium">{s.who}</figcaption>
                <blockquote className="mt-5 text-[20px] leading-[1.5] text-ink-soft">“{s.q}”</blockquote>
              </div>
            </figure>))}
        </div>
        <div className="mt-10"><LinkButton href="/customers" variant="outline" arrow={false}>See how teams use OffsetVerity</LinkButton></div>
      </Section>

      {/* 9. Resources */}
      <Section>
        <h2 className="h-section">Discover our resources</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group card overflow-hidden transition hover:-translate-y-1">
              <div className="h-44 bg-[linear-gradient(135deg,#0a4a2b,#01311d)] p-6"><span className="rounded-pill bg-lime px-3 py-1 text-sm text-forest">{p.tag}</span></div>
              <div className="p-6"><p className="text-sm text-ink-mute">Blog · {p.mins} mins</p><h3 className="mt-2 text-[22px] leading-snug group-hover:underline">{p.title}</h3></div>
            </Link>))}
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {events.slice(0, 3).map((e) => (
            <Link key={e.title} href="/events" className="card flex gap-4 p-5 hover:border-forest/30">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-lime text-center text-sm leading-tight">{new Date(e.date).toLocaleDateString("en", { day: "numeric" })}<br />{new Date(e.date).toLocaleDateString("en", { month: "short" })}</span>
              <span><span className="text-sm text-ink-mute">Event · {e.mode}</span><br /><span className="text-[17px] leading-snug">{e.title}</span></span></Link>))}
        </div>
      </Section>

      {/* 10. Newsletter */}
      <Section tone="cream2">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div><h2 className="h-section">Join our newsletter</h2><p className="lead mt-4">One concise email on carbon markets, rating changes and new research. No spam, unsubscribe any time.</p></div>
          <div><Newsletter /></div>
        </div>
      </Section>
    </>
  );
}
