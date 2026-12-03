import Link from "next/link";
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`} aria-label="OffsetVerity home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
      <span className={`text-[28px] font-medium tracking-[-0.03em] ${light ? "text-white" : "text-forest"}`}>OffsetVerity</span>
    </Link>
  );
}
