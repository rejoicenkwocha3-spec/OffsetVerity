import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function Arrow() { return <span className="arrow"><ArrowRight size={16} strokeWidth={2.2} /></span>; }

export function LinkButton({ href, children, variant = "lime", arrow = true, className = "" }:
  { href: string; children: ReactNode; variant?: "lime" | "outline" | "outline-light" | "dark"; arrow?: boolean; className?: string }) {
  return <Link href={href} className={`btn-${variant} ${className}`}>{children}{arrow && <Arrow />}</Link>;
}

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return <p className={`mb-4 text-sm font-medium uppercase tracking-[0.14em] ${light ? "text-lime" : "text-forest-600"}`}>{children}</p>;
}

export function Section({ children, className = "", id, tone = "cream" }:
  { children: ReactNode; className?: string; id?: string; tone?: "cream" | "cream2" | "forest" }) {
  const bg = tone === "forest" ? "bg-forest text-white" : tone === "cream2" ? "bg-cream-2" : "bg-cream";
  return <section id={id} className={`${bg} py-16 sm:py-24 ${className}`}><div className="wrap">{children}</div></section>;
}

/** Rating badge, mirrors the circular badges of the reference (AAA..D). */
export function RatingBadge({ r, size = 44, pre = false }: { r: string; size?: number; pre?: boolean }) {
  return (
    <span className="relative inline-grid place-items-center rounded-full border-2 border-indigoish bg-white font-semibold text-indigoish shadow-sm"
      style={{ width: size, height: size, fontSize: size * 0.34 }}>
      {r}
      {pre && <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-indigoish text-[9px] text-white">P</span>}
    </span>
  );
}
