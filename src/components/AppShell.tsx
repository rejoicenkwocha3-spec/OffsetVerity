"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Home, Target, Layers, BarChart3, Globe2, Briefcase, ShieldCheck, Calculator, Bell, Settings, CreditCard, Menu, X, LogOut } from "lucide-react";

const nav = [
  { h: "/app", l: "Home", i: Home }, { h: "/app/catalog", l: "Project catalog", i: Layers }, { h: "/app/ratings", l: "Ratings", i: Target },
  { h: "/app/intelligence", l: "Market intelligence", i: BarChart3 }, { h: "/app/countries", l: "Country risk", i: Globe2 }, { h: "/app/portfolio", l: "Portfolio", i: Briefcase },
  { h: "/app/eligibility", l: "Mechanism eligibility", i: ShieldCheck }, { h: "/app/toolkit", l: "Decarbonization toolkit", i: Calculator },
];
const nav2 = [{ h: "/app/notifications", l: "Notifications", i: Bell }, { h: "/app/billing", l: "Billing & plan", i: CreditCard }, { h: "/app/settings", l: "Settings", i: Settings }];

export function AppShell({ children, name, plan, unread, email }: { children: React.ReactNode; name: string; plan: string; unread: number; email: string }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const Item = ({ h, l, i: I }: (typeof nav)[number]) => {
    const active = h === "/app" ? path === "/app" : path.startsWith(h);
    return (<Link href={h} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[16px] transition ${active ? "bg-forest text-white" : "text-forest hover:bg-forest/5"}`}>
      <I size={19} />{l}{h === "/app/notifications" && unread > 0 && <span className="ml-auto rounded-pill bg-lime px-2 text-xs text-forest">{unread}</span>}</Link>);
  };
  const side = (
    <div className="flex h-full flex-col gap-1 p-4">
      <Link href="/" className="mb-5 flex items-center gap-2 px-2 pt-1">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo.png" alt="" className="h-9 w-9 object-contain" /><span className="text-[22px] font-medium tracking-tight">OffsetVerity</span></Link>
      {nav.map((n) => <Item key={n.h} {...n} />)}
      <div className="my-3 border-t border-forest/10" />
      {nav2.map((n) => <Item key={n.h} {...n} />)}
      <form action="/auth/signout" method="post" className="mt-auto"><button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[16px] text-forest hover:bg-forest/5"><LogOut size={19} />Sign out</button></form>
    </div>
  );
  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[264px_1fr]">
      <aside className="sticky top-0 hidden h-screen border-r border-forest/10 bg-white lg:block">{side}</aside>
      {open && <div className="fixed inset-0 z-50 lg:hidden"><div className="absolute inset-0 bg-forest/40" onClick={() => setOpen(false)} /><div className="absolute inset-y-0 left-0 w-[280px] bg-white shadow-xl">{side}</div></div>}
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-forest/10 bg-cream/95 px-4 backdrop-blur sm:px-8">
          <button className="grid h-10 w-10 place-items-center rounded-full border border-forest/20 lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
          <div className="ml-auto flex items-center gap-3">
            <Link href="/app/billing" className="rounded-pill bg-lime px-3 py-1 text-sm font-medium capitalize">{plan} plan</Link>
            <Link href="/app/notifications" aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-forest/5"><Bell size={20} />{unread > 0 && <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-[#e0245e]" />}</Link>
            <Link href="/app/settings" className="flex items-center gap-2 rounded-pill border border-forest/15 py-1 pl-1 pr-3 text-sm" title={email}><span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-white">{(name || email)[0]?.toUpperCase()}</span><span className="hidden max-w-[140px] truncate sm:block">{name || email}</span></Link>
          </div>
        </header>
        <main id="main" className="px-4 py-8 sm:px-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
