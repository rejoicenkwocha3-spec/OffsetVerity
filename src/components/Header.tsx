"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { products } from "@/lib/content/products";
import { solutions } from "@/lib/content/solutions";
import { posts, events } from "@/lib/content/site";

const pHref = (s: string) => `/products/${s}`;
const short = (n: string) => n.replace("Mechanism Eligibility & Value", "Mechanism Eligibility & Value");

function ProductMenu() {
  const groups = ["Carbon Markets", "Commodities", "Across both markets"] as const;
  return (
    <div className="grid gap-8 p-8 md:grid-cols-3">
      {groups.map((g) => (
        <div key={g}>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-ink-mute">{g}</p>
          <ul className="space-y-4">
            {products.filter((p) => p.group === g).map((p) => (
              <li key={p.slug}><Link href={pHref(p.slug)} className="group block">
                <span className="block text-[17px] font-medium group-hover:underline">{short(p.name)}</span>
                <span className="block text-sm leading-snug text-ink-soft">{p.nav}</span></Link></li>
            ))}
          </ul>
          {g === "Across both markets" && <Link href="/products/decarbonization-toolkit" className="mt-5 inline-flex items-center gap-2 rounded-pill bg-lime px-4 py-2 text-sm">Open the toolkit <ArrowRight size={14} /></Link>}
        </div>
      ))}
    </div>
  );
}
function SolutionsMenu() {
  const aud = [...new Set(solutions.map((s) => s.audience))];
  return (
    <div className="grid gap-x-8 gap-y-6 p-8 md:grid-cols-3">
      {(["Carbon Markets", "Commodities"] as const).map((g) => (
        <div key={g} className={g === "Carbon Markets" ? "md:col-span-2" : ""}>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-ink-mute">{g}</p>
          <div className={g === "Carbon Markets" ? "grid gap-6 md:grid-cols-3" : "space-y-6"}>
            {aud.filter((a) => solutions.find((s) => s.audience === a)!.group === g).map((a) => (
              <div key={a}><p className="mb-2 text-sm font-semibold">{a}</p>
                {solutions.filter((s) => s.audience === a).map((s) => (
                  <Link key={s.slug} href={`/solutions/${s.slug}`} className="group mb-2 block"><span className="block text-[16px] group-hover:underline">{s.name}</span><span className="block text-sm leading-snug text-ink-soft">{s.nav}</span></Link>))}
              </div>))}
          </div>
        </div>
      ))}
    </div>
  );
}
function ResourcesMenu() {
  return (
    <div className="grid gap-8 p-8 md:grid-cols-[1fr_1fr_1.1fr]">
      <ul className="space-y-4">
        {[["Blog", "Latest thinking on carbon markets, data and climate policy.", "/blog"], ["Events & webinars", "Join and learn what’s shaping the carbon markets.", "/events"], ["Reports", "Independent research powering carbon market decisions.", "/reports"], ["Customers", "How teams use OffsetVerity to drive impact.", "/customers"], ["Glossary", "Plain-language definitions of market terms.", "/glossary"], ["FAQs", "Answers to common questions.", "/faqs"]].map(([t, d, h]) => (
          <li key={h}><Link href={h} className="group block"><span className="block text-[17px] font-medium group-hover:underline">{t}</span><span className="block text-sm text-ink-soft">{d}</span></Link></li>))}
      </ul>
      <div>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-ink-mute">Events &amp; webinars</p>
        {events.slice(0, 3).map((e) => (
          <Link key={e.title} href="/events" className="mb-3 flex gap-3 rounded-xl p-2 hover:bg-forest/5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-lime text-center text-[11px] leading-tight">{new Date(e.date).toLocaleDateString("en", { day: "numeric", month: "short" })}</span>
            <span className="text-sm leading-snug"><span className="text-ink-mute">{e.mode}</span><br />{e.title}</span></Link>))}
      </div>
      <Link href={`/blog/${posts[0].slug}`} className="rounded-2xl bg-forest p-6 text-white">
        <p className="text-xs uppercase tracking-[0.14em] text-lime">Featured blog · {posts[0].mins} mins</p>
        <p className="mt-3 text-[20px] leading-snug">{posts[0].title}</p>
        <p className="mt-3 text-sm text-white/70">{posts[0].excerpt}</p>
      </Link>
    </div>
  );
}
function CompanyMenu() {
  return (
    <ul className="grid gap-4 p-8 sm:grid-cols-2">
      {[["About OffsetVerity", "Who we are and what we do", "/our-company"], ["Partner Network", "Collaborating to scale credible carbon markets.", "/partners"], ["Careers", "Build the data infrastructure for carbon markets.", "/careers"], ["How we do it", "Advancing the carbon markets through science.", "/research"], ["Governance", "How we ensure independence, rigour and trust.", "/governance"], ["Contact", "Questions, partnerships and press.", "/get-in-touch"]].map(([t, d, h]) => (
        <li key={h}><Link href={h} className="group block"><span className="block text-[17px] font-medium group-hover:underline">{t}</span><span className="block text-sm text-ink-soft">{d}</span></Link></li>))}
    </ul>
  );
}

const menus = [
  { id: "product", label: "Product", node: <ProductMenu />, w: "w-[min(980px,94vw)]" },
  { id: "solutions", label: "Solutions", node: <SolutionsMenu />, w: "w-[min(1060px,94vw)]" },
  { id: "resources", label: "Resources", node: <ResourcesMenu />, w: "w-[min(1060px,94vw)]" },
] as const;

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mAcc, setMAcc] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enter = (id: string) => { if (timer.current) clearTimeout(timer.current); setOpen(id); };
  const leave = () => { timer.current = setTimeout(() => setOpen(null), 120); };
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [mobile]);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setMobile(false)); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);

  const trigger = "flex items-center gap-1.5 rounded-lg px-3 py-2 text-[18px] hover:bg-forest/5";
  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-cream/95 backdrop-blur">
      <div className="wrap flex h-[84px] items-center justify-between gap-6 lg:h-[96px]">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {menus.map((m) => (
              <div key={m.id} className="relative" onMouseEnter={() => enter(m.id)} onMouseLeave={leave}>
                <button className={trigger} aria-expanded={open === m.id} onClick={() => setOpen(open === m.id ? null : m.id)} onFocus={() => enter(m.id)}>
                  {m.label}<ChevronDown size={16} className={`transition-transform ${open === m.id ? "rotate-180" : ""}`} /></button>
                {open === m.id && <div className={`absolute left-0 top-full pt-3 ${m.w}`} onMouseEnter={() => enter(m.id)}><div className="rounded-2xl border border-forest/10 bg-cream shadow-[0_30px_60px_-20px_rgba(1,49,29,.25)]">{m.node}</div></div>}
              </div>))}
            <Link href="/pricing" className={trigger}>Pricing</Link>
            <div className="relative" onMouseEnter={() => enter("company")} onMouseLeave={leave}>
              <button className={trigger} aria-expanded={open === "company"} onClick={() => setOpen(open === "company" ? null : "company")}>Company<ChevronDown size={16} className={`transition-transform ${open === "company" ? "rotate-180" : ""}`} /></button>
              {open === "company" && <div className="absolute left-0 top-full w-[min(640px,94vw)] pt-3" onMouseEnter={() => enter("company")}><div className="rounded-2xl border border-forest/10 bg-cream shadow-[0_30px_60px_-20px_rgba(1,49,29,.25)]"><CompanyMenu /></div></div>}
            </div>
          </nav>
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="btn-outline px-7 py-3.5">Login</Link>
          <Link href="/signup" className="btn-lime py-2.5 pl-6 pr-2.5">Get free access <span className="arrow"><ArrowRight size={16} /></span></Link>
        </div>
        <button className="grid h-11 w-11 place-items-center rounded-full border border-forest/20 lg:hidden" aria-label="Open menu" onClick={() => setMobile(true)}><Menu size={22} /></button>
      </div>

      {mobile && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-cream lg:hidden">
          <div className="flex h-[84px] items-center justify-between px-5"><Logo /><button aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full border border-forest/20" onClick={() => setMobile(false)}><X size={22} /></button></div>
          <div className="px-5 pb-10">
            {[{ id: "Product", items: products.map((p) => [p.name, pHref(p.slug)]) }, { id: "Solutions", items: solutions.map((s) => [s.name, `/solutions/${s.slug}`]) },
              { id: "Resources", items: [["Blog", "/blog"], ["Events & webinars", "/events"], ["Reports", "/reports"], ["Customers", "/customers"], ["Glossary", "/glossary"], ["FAQs", "/faqs"]] },
              { id: "Company", items: [["About", "/our-company"], ["Partner Network", "/partners"], ["Careers", "/careers"], ["How we do it", "/research"], ["Governance", "/governance"], ["Contact", "/get-in-touch"]] }].map((g) => (
              <div key={g.id} className="border-b border-forest/10">
                <button className="flex w-full items-center justify-between py-5 text-[22px]" onClick={() => setMAcc(mAcc === g.id ? null : g.id)} aria-expanded={mAcc === g.id}>{g.id}<ChevronDown className={mAcc === g.id ? "rotate-180" : ""} /></button>
                {mAcc === g.id && <ul className="pb-4 pl-1">{g.items.map(([t, h]) => <li key={h}><Link href={h} onClick={() => setMobile(false)} className="block py-2.5 text-[17px] text-ink-soft">{t}</Link></li>)}</ul>}
              </div>))}
            <Link href="/pricing" onClick={() => setMobile(false)} className="block border-b border-forest/10 py-5 text-[22px]">Pricing</Link>
            <div className="mt-8 grid gap-3"><Link href="/login" className="btn-outline" onClick={() => setMobile(false)}>Login</Link><Link href="/signup" className="btn-lime" onClick={() => setMobile(false)}>Get free access</Link></div>
          </div>
        </div>
      )}
    </header>
  );
}
