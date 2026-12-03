import { Eyebrow, LinkButton } from "./ui";
export function PageHero({ eyebrow, title, sub, cta = true, tone = "cream" }: { eyebrow?: string; title: string; sub?: string; cta?: boolean; tone?: "cream" | "forest" }) {
  const dark = tone === "forest";
  return (
    <section className={dark ? "wrap pt-4" : ""}>
      <div className={dark ? "rounded-[28px] bg-forest px-6 py-16 text-white sm:rounded-[40px] sm:px-14 sm:py-24" : "wrap py-16 sm:py-24"}>
        <div className={dark ? "" : ""}>
          {eyebrow && <Eyebrow light={dark}>{eyebrow}</Eyebrow>}
          <h1 className="h-display max-w-[980px]">{title}</h1>
          {sub && <p className={`mt-6 max-w-2xl text-[19px] leading-relaxed ${dark ? "text-white/75" : "text-ink-soft"}`}>{sub}</p>}
          {cta && <div className="mt-9 flex flex-wrap gap-3"><LinkButton href="/signup" className="py-2.5 pl-6 pr-2.5">Get free access</LinkButton><LinkButton href="/login" variant={dark ? "outline-light" : "outline"} arrow={false}>Sign in</LinkButton></div>}
        </div>
      </div>
    </section>
  );
}
