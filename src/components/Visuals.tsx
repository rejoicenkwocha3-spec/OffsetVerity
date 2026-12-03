import type { Visual } from "@/lib/content/products";
import { RatingBadge } from "./ui";

function Dots() {
  // Dot-matrix world approximation: continents as unions of ellipses.
  const blobs = [[22, 28, 16, 12], [30, 52, 7, 14], [50, 24, 8, 8], [53, 46, 8, 14], [70, 28, 18, 12], [78, 56, 7, 5], [14, 20, 6, 5]];
  const out: { x: number; y: number; hot: boolean }[] = [];
  for (let y = 0; y < 70; y += 2.4) for (let x = 0; x < 100; x += 2.4) {
    if (blobs.some(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1)) out.push({ x, y, hot: ((x * 7 + y * 13) | 0) % 29 === 0 });
  }
  return (
    <svg viewBox="0 0 100 70" className="h-full w-full" role="img" aria-label="Dot-matrix world map with country risk hot spots">
      {out.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.hot ? 1.1 : 0.55} fill={d.hot ? (i % 3 ? "#ff7a45" : "#e0245e") : "#c9c4b4"} />)}
    </svg>
  );
}
function Area() {
  return (
    <svg viewBox="0 0 300 180" className="h-full w-full" role="img" aria-label="Retirements and issuance trend lines">
      <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b4bf0" stopOpacity=".22" /><stop offset="1" stopColor="#5b4bf0" stopOpacity=".05" /></linearGradient></defs>
      <path d="M0 120 L50 112 L110 98 L160 70 L210 62 L260 30 L300 12 L300 180 L0 180Z" fill="url(#g1)" />
      <path d="M0 120 L50 112 L110 98 L160 70 L210 62 L260 30 L300 12" fill="none" stroke="#5b4bf0" strokeWidth="2" />
      <path d="M0 165 L60 150 L120 140 L180 128 L240 118 L300 108" fill="none" stroke="#7d70f5" strokeWidth="2" />
      <circle cx="160" cy="70" r="5" fill="#5b4bf0" /><circle cx="210" cy="125" r="5" fill="#5b4bf0" />
      <text x="110" y="52" fontSize="11" fontWeight="600" fill="#01311d">Retirements</text><text x="110" y="66" fontSize="10" fill="#5b4bf0">+3.9%</text>
      <text x="170" y="100" fontSize="11" fontWeight="600" fill="#01311d">Issuance</text><text x="170" y="113" fontSize="10" fill="#5b4bf0">+2.0%</text>
    </svg>
  );
}
function Blocks() {
  const c = ["#4a5266", "#f0eee9", "#3ad060", "#b8e8c0", "#7a7863", "#ff8a3d", "#e3e5e0", "#0a2c1a", "#0aa0ff", "#f7e8d5", "#6c5bf0", "#24b04a"];
  return (
    <div className="grid h-full grid-cols-4 gap-2 p-1">{Array.from({ length: 16 }).map((_, i) => <div key={i} className="rounded-[3px]" style={{ background: c[(i * 5) % c.length], height: 24 + ((i * 13) % 40) }} />)}</div>
  );
}
function Badges() {
  const r = ["A", "AA", "BBB", "BB", "D", "A", "AAA", "B"];
  return <div className="flex h-full flex-wrap content-center items-center justify-center gap-4 p-2">{r.map((x, i) => <RatingBadge key={i} r={x} size={i % 3 === 0 ? 60 : 52} />)}</div>;
}
function Gateway() {
  const o = [["Offer A", "Supplier B", false], ["Offer D", "Supplier M", true], ["Offer B", "Developer H", false]] as const;
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-1">
      {o.map(([a, b, on]) => (
        <div key={a} className={`rounded-xl bg-white p-3 text-xs ${on ? "border-2 border-indigoish shadow-card" : "border border-forest/10 opacity-70"}`}>
          <p className={`font-semibold ${on ? "text-indigoish" : ""}`}>{a} <span className="font-normal text-ink-mute">· {b}</span></p>
          <div className="mt-2 flex flex-wrap gap-1.5">{["Rating", "Vintage", "Delivery", "Price", "Volume"].map((t) => <span key={t} className="rounded-pill bg-[#e7f6e9] px-2 py-0.5 text-[10px]">✓ {t}</span>)}</div>
        </div>))}
    </div>
  );
}
function Pipeline() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-2">
      {[["Requirement 1", "Pass", "#3ad060"], ["Requirement 2", "Partial", "#f0b429"], ["Requirement 3", "Gap", "#e0245e"], ["Requirement 4", "Pass", "#3ad060"]].map(([t, s, c]) => (
        <div key={t} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm shadow-sm"><span>{t}</span><span className="rounded-pill px-3 py-0.5 text-xs text-white" style={{ background: c }}>{s}</span></div>))}
    </div>
  );
}
function Toolkit() {
  return (
    <div className="flex h-full flex-col justify-center gap-3 p-2 text-sm">
      {[["Removal credit", "Counts", "#3ad060"], ["Avoidance credit", "Partly counts", "#f0b429"], ["EAC", "Scope 2 only", "#6c5bf0"]].map(([t, s, c]) => (
        <div key={t} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-sm"><span>⚖️ {t}</span><span className="font-medium" style={{ color: c }}>{s}</span></div>))}
    </div>
  );
}
export function ProductVisual({ kind }: { kind: Visual }) {
  const m: Record<Visual, React.ReactNode> = { map: <Dots />, chart: <Area />, bars: <Blocks />, badges: <Badges />, gateway: <Gateway />, pipeline: <Pipeline />, toolkit: <Toolkit />, cards: <Blocks /> };
  return <div className="h-full w-full">{m[kind]}</div>;
}
