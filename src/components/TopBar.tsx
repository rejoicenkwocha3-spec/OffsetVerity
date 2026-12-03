import Link from "next/link";
export function TopBar() {
  return (
    <div className="bg-lime text-forest">
      <div className="wrap flex min-h-[60px] flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-[15px] sm:text-[17px]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="rounded-lg bg-forest/10 px-3 py-1 text-[13px] font-medium tracking-wide sm:text-[15px]">FREE TOOL</span>
          <span>⚖️ Decarbonization Toolkit: see what counts toward your target</span>
          <Link href="/products/decarbonization-toolkit" className="underline underline-offset-4">Open the free toolkit</Link>
        </div>
        <div className="hidden items-center gap-5 text-[17px] font-medium md:flex" aria-label="Language">
          <span className="border-b-2 border-[#ff6b8a] pb-1 text-[#ff6b8a]">EN</span>
          {["JA", "ES", "ZH", "PT-BR"].map((l) => <span key={l} title="Translation coming soon" className="cursor-not-allowed text-forest/45">{l}</span>)}
        </div>
      </div>
    </div>
  );
}
