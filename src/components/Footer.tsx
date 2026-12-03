import Link from "next/link";
import { Logo } from "./Logo";
import { products } from "@/lib/content/products";
import { solutions } from "@/lib/content/solutions";

const col = (title: string, items: [string, string][]) => (
  <div key={title}><p className="mb-5 text-sm font-medium uppercase tracking-[0.14em] text-lime">{title}</p>
    <ul className="space-y-3">{items.map(([t, h]) => <li key={h + t}><Link href={h} className="text-[16px] text-white/80 hover:text-white hover:underline">{t}</Link></li>)}</ul></div>
);
export function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="wrap py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2.8fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-white/70">Independent carbon credit ratings, pricing data and market intelligence.</p>
            <div className="mt-6 flex gap-3"><Link href="/signup" className="btn-lime py-2.5">Get free access</Link><Link href="/login" className="btn-outline-light py-2.5">Login</Link></div>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {col("Product", products.map((p) => [p.name, `/products/${p.slug}`]))}
            {col("Solutions", solutions.map((s) => [s.name, `/solutions/${s.slug}`]))}
            {col("Resources", [["Blog", "/blog"], ["Events & webinars", "/events"], ["Reports", "/reports"], ["Customers", "/customers"], ["Glossary", "/glossary"], ["FAQs", "/faqs"], ["Pricing", "/pricing"]])}
            {col("Company", [["About", "/our-company"], ["Partner Network", "/partners"], ["Careers", "/careers"], ["How we do it", "/research"], ["Governance", "/governance"], ["Contact", "/get-in-touch"]])}
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} OffsetVerity. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link><Link href="/terms-conditions" className="hover:text-white">Terms</Link>
            <Link href="/cookie-policy" className="hover:text-white">Cookies</Link><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
