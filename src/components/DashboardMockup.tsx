import { Home, MessageSquare, Target, BarChart3, LayoutGrid, Route, Scan, HandCoins, Layers, HelpCircle } from "lucide-react";
import { RatingBadge } from "./ui";

const news = [
  { d: "Dec 02, 2026", tags: ["Brazil", "Registry"], t: "Registry opens consultation on updated forestry methodology", take: "A tighter buffer requirement would lower the quantity of credits issued per project." },
  { d: "Nov 28, 2026", tags: ["Article 6", "Policy"], t: "Two host countries publish authorisation procedures for 2027", take: "Clearer procedures reduce authorisation risk for units due in the next compliance window." },
  { d: "Nov 24, 2026", tags: ["CORSIA", "Cookstove"], t: "First Phase 1 eligible units retired by an airline", take: "A milestone for demand visibility; watch the retirement rate by category." },
];
const projects = [
  { r: "B", p: true, n: "Highland Afforestation Programme", s: "Registry A · 2745" },
  { r: "C", p: true, n: "Riverbank Restoration Project", s: "Registry A · 2375" },
  { r: "BBB", p: true, n: "Regenerative cropland carbon programme", s: "Registry B · 3115" },
  { r: "B", p: false, n: "Mixed-species Reforestation Group", s: "Registry A · 2647" },
  { r: "BB", p: true, n: "Improved Cookstove Programme, Region K", s: "Registry C · 7495" },
];
export function DashboardMockup() {
  const icons = [Home, MessageSquare, Target, BarChart3, LayoutGrid, Route, Scan, HandCoins, Layers];
  return (
    <div className="flex overflow-hidden rounded-tl-[28px] border border-white/20 bg-cream text-forest shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]" aria-hidden>
      <div className="hidden w-[52px] shrink-0 flex-col items-center gap-4 border-r border-forest/10 bg-white py-4 sm:flex">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" className="h-7 w-7 object-contain" />
        {icons.map((I, i) => <I key={i} size={18} className={i === 0 ? "text-indigoish" : "text-forest/70"} />)}
        <HelpCircle size={18} className="mt-auto text-forest/60" />
      </div>
      <div className="min-w-0 flex-1 p-5 sm:p-7">
        <h3 className="text-[28px] font-medium tracking-tight">Welcome back, Jake</h3>
        <div className="mt-5 grid gap-4 xl:grid-cols-[1.25fr_1fr]">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <div className="mb-3 flex justify-between text-sm font-medium"><span>Market Commentary</span><span className="text-xs font-normal underline">See all</span></div>
            <div className="mb-3 flex gap-2 text-[11px]"><span className="rounded-md bg-forest px-2 py-1 text-white">Most recent</span><span className="px-2 py-1">For you</span></div>
            {news.map((n) => (
              <div key={n.t} className="flex gap-3 border-t border-forest/10 py-3">
                <div className="h-[72px] w-[92px] shrink-0 rounded-md bg-gradient-to-br from-[#2f8f4e] via-[#0a4a2b] to-[#01311d]" />
                <div className="min-w-0 text-[11px] leading-snug">
                  <p className="text-ink-mute">{n.d} {n.tags.map((t) => <span key={t} className="ml-1 rounded bg-forest/[.07] px-1.5 py-0.5">{t}</span>)}</p>
                  <p className="mt-1 text-[12.5px] font-medium">{n.t}</p>
                  <p className="mt-1 line-clamp-2 text-ink-soft"><b className="text-forest">Our take</b> {n.take}</p>
                </div>
              </div>))}
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-baseline gap-2 text-sm font-medium">Project Catalog <span className="text-[10px] font-normal text-ink-mute">(sample data)</span></div>
            <div className="mb-3 flex gap-2 text-[11px]"><span className="rounded-md bg-forest px-2 py-1 text-white">Recently Rated</span><span className="px-2 py-1">Early Stage</span></div>
            {projects.map((p) => (
              <div key={p.n} className="flex items-center gap-3 border-t border-forest/10 py-2.5">
                <RatingBadge r={p.r} size={36} pre={p.p} />
                <div className="min-w-0 text-[12px] leading-snug"><p className="truncate font-medium">{p.n}</p><p className="text-[11px] text-ink-mute">{p.s}</p></div>
              </div>))}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-white p-4 text-sm font-medium shadow-sm">
          <span>Country Profiles <span className="text-ink-mute">| Risk</span></span>
          <div className="flex gap-1">{Array.from({ length: 10 }).map((_, i) => <span key={i} className="grid h-5 w-5 place-items-center rounded text-[10px]" style={{ background: ["#2f9e4f", "#3fae5c", "#cfe8d2", "#dff0d8", "#fbe9d8", "#fbd9d0", "#f8c9cb", "#f3b4bc", "#e0245e", "#c81d54"][i], color: i > 7 || i < 2 ? "#fff" : "#01311d" }}>{i + 1}</span>)}</div>
        </div>
      </div>
    </div>
  );
}
