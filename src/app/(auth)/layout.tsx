import { Logo } from "@/components/Logo";
import Link from "next/link";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <div className="relative hidden overflow-hidden bg-forest p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo light />
        <div className="relative z-10">
          <h2 className="text-[56px] leading-[1.08] tracking-[-0.02em]">Confidence for every carbon credit decision.</h2>
          <p className="mt-6 max-w-md text-lg text-white/70">Independent ratings, pricing intelligence and compliance tools for buyers, investors, developers and policy makers.</p>
        </div>
        <div aria-hidden className="absolute -bottom-24 -right-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_30%_30%,#2f8f4e55,transparent_65%)]" />
        <p className="relative z-10 text-sm text-white/50">© {new Date().getFullYear()} OffsetVerity</p>
      </div>
      <div className="flex flex-col bg-cream px-5 py-8 sm:px-10">
        <div className="mb-8 flex items-center justify-between lg:justify-end"><div className="lg:hidden"><Logo /></div><Link href="/" className="text-sm underline">← Back to site</Link></div>
        <div className="flex flex-1 items-center justify-center pb-10">{children}</div>
      </div>
    </div>
  );
}
