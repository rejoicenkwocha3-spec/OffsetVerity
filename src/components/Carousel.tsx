"use client";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
export function Carousel({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * 430, behavior: "smooth" });
  return (
    <div>
      <div ref={ref} role="region" aria-label={label} tabIndex={0} className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-[60px] lg:px-[60px] [&::-webkit-scrollbar]:hidden">{children}</div>
      <div className="mt-4 flex gap-3">
        <button aria-label="Previous" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-forest/25 hover:bg-forest hover:text-white"><ArrowLeft size={20} /></button>
        <button aria-label="Next" onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-full border border-forest/25 hover:bg-forest hover:text-white"><ArrowRight size={20} /></button>
      </div>
    </div>
  );
}
