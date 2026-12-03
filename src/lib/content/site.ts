export const plans = [
  { id: "free", name: "Free", price: "$0", cadence: "Free access", blurb: "Explore the catalog and run your first assessments.", cta: "Get free access", href: "/signup", featured: false,
    credits: 3, features: ["3 rating assessments", "Project catalog search", "Country risk profiles", "Market commentary", "Decarbonization Toolkit"] },
  { id: "starter", name: "Starter", price: "$47", cadence: "Secure checkout via Selar", blurb: "For individuals who rate and screen regularly.", cta: "Choose Starter", href: process.env.NEXT_PUBLIC_SELAR_STARTER_URL || "https://selar.com/47plan?currency=USD", featured: false,
    credits: 15, features: ["15 rating assessments", "Everything in Free", "Evidence uploads", "Saved views & watchlist", "CSV exports"] },
  { id: "pro", name: "Professional", price: "$57", cadence: "Secure checkout via Selar", blurb: "For analysts who need the full intelligence suite.", cta: "Choose Professional", href: process.env.NEXT_PUBLIC_SELAR_PRO_URL || "https://selar.com/57plan?currency=USD", featured: true,
    credits: 50, features: ["50 rating assessments", "Everything in Starter", "Market Intelligence charts", "Offer comparison", "AI rating rationale", "Priority support"] },
  { id: "team", name: "Team", price: "$97", cadence: "Secure checkout via Selar", blurb: "For teams that share portfolios and decisions.", cta: "Choose Team", href: process.env.NEXT_PUBLIC_SELAR_TEAM_URL || "https://selar.com/97plan?currency=USD", featured: false,
    credits: 200, features: ["200 rating assessments", "Everything in Professional", "Shared workspace portfolios", "Mechanism eligibility assessments", "Team usage reporting", "Dedicated onboarding"] },
] as const;
export type PlanId = (typeof plans)[number]["id"];
export const creditsFor = (id: string) => plans.find((p) => p.id === id)?.credits ?? 3;

export const comparison: { row: string; vals: (string | boolean)[] }[] = [
  { row: "Rating assessments / period", vals: ["3", "15", "50", "200"] },
  { row: "Project catalog", vals: [true, true, true, true] },
  { row: "Country risk profiles", vals: [true, true, true, true] },
  { row: "Evidence uploads", vals: [false, true, true, true] },
  { row: "Saved views & watchlist", vals: [false, true, true, true] },
  { row: "Market Intelligence charts", vals: [false, false, true, true] },
  { row: "Offer comparison", vals: [false, false, true, true] },
  { row: "AI rating rationale", vals: [false, false, true, true] },
  { row: "Shared workspace portfolios", vals: [false, false, false, true] },
  { row: "Mechanism eligibility assessments", vals: [false, false, false, true] },
  { row: "CSV export", vals: [false, true, true, true] },
];

export const faqs = [
  { q: "What is OffsetVerity?", a: "OffsetVerity is a carbon intelligence platform. It combines a transparent rating framework for carbon credits with pricing data, country risk profiles and eligibility tools for lower-carbon commodities." },
  { q: "Who is it for?", a: "Buyers and offtakers, investors, project developers, commodity producers, and the policy makers and registries who oversee the market." },
  { q: "How are ratings produced?", a: "Each project is scored on six weighted pillars and the total is mapped to a ten-notch AAA–D scale. The calculation is deterministic and the weights are published, so the same inputs always yield the same rating." },
  { q: "Does AI set the rating?", a: "No. AI is used only to draft the plain-language rationale next to a rating. The score is always computed by fixed rules." },
  { q: "Is the data in the app live market data?", a: "The shipped catalog, price series and country profiles are an illustrative sample so every workflow can be explored. Connect a licensed feed to replace them; the README explains how." },
  { q: "How does billing work?", a: "Paid plans are purchased through secure Selar checkout. Your plan is activated once payment is confirmed by Selar, not merely because you were redirected back." },
  { q: "Can I try it for free?", a: "Yes. Create a free account and you can search the catalog, read country profiles and run your first assessments." },
  { q: "How do I cancel or change plan?", a: "Manage your plan from Billing inside the app, or contact us and we will help." },
  { q: "How is my data protected?", a: "Accounts are protected by Supabase authentication and every table uses row-level security, so you can only read and write your own workspace data." },
  { q: "Do you offer API access?", a: "Not yet. Tell us what you need via the contact page." },
];

export const posts = [
  { slug: "what-separates-high-quality-carbon-projects", title: "What separates high-quality carbon projects?", tag: "Ratings", mins: 5, date: "2026-11-18",
    excerpt: "An analysis of the six quality pillars and which of them move a rating the most.",
    body: ["When two credits share a project type and vintage, the difference in price is often explained by a handful of attributes. Looking across our scoring pillars, additionality and permanence are the two that most reliably separate the top of the scale from the middle.", "Additionality fails quietly: a baseline that assumes activity that would have happened anyway inflates the credits issued. Permanence fails slowly: a buffer that looks adequate at issuance can be thin when disturbance risk rises.", "MRV quality is the multiplier. A project with a sound design and weak measurement is hard to underwrite, because the quantity of credits itself becomes uncertain. Co-benefits matter, but they rarely rescue a project that is weak elsewhere.", "For buyers the practical lesson is to read pillar scores rather than only the headline rating: two projects with the same notch can have very different risk profiles."] },
  { slug: "reading-a-rating-pillar-by-pillar", title: "Reading a rating, pillar by pillar", tag: "Guide", mins: 6, date: "2026-11-05",
    excerpt: "A practical walkthrough of how to interpret each pillar score and its evidence flags.",
    body: ["A headline rating compresses six numbers into one letter. That is useful for screening and dangerous for decisions, so every OffsetVerity assessment shows the pillar scores and the flags that explain them.", "Start with the lowest pillar. If it is below 50 you should be able to say in one sentence why the project is still acceptable for your purpose.", "Then read the flags. A flag is a specific, checkable statement, such as an unverified baseline or a missing leakage assessment, and each one points at the evidence that would resolve it."] },
  { slug: "corsia-phase-1-what-buyers-should-check", title: "CORSIA Phase 1: what buyers should check", tag: "Compliance", mins: 4, date: "2026-10-22",
    excerpt: "Eligibility, authorisation and corresponding adjustments, in the order you should verify them.",
    body: ["Compliance buyers face a different problem from voluntary buyers: a unit either qualifies or it does not. The checks fall into three groups.", "First, programme and vintage eligibility. Second, host-country authorisation. Third, the corresponding adjustment that prevents double claiming.", "Failing any one of these can strand a purchase. Our country profiles and eligibility screening are designed to make each check explicit before you transact."] },
  { slug: "why-price-premiums-for-quality-are-widening", title: "Why price premiums for quality are widening", tag: "Markets", mins: 5, date: "2026-10-09",
    excerpt: "Higher-rated credits are separating from the pack. What the price curves show.",
    body: ["Across the sample series, the gap between top-tier and mid-tier credits has widened steadily over the last year.", "Two forces explain most of it: buyers tightening their procurement criteria, and a shrinking pool of supply that clears those criteria.", "If the pattern holds, procurement teams that lock in quality supply early will pay less for it than those who wait."] },
  { slug: "an-introduction-to-energy-attribute-certificates", title: "An introduction to energy attribute certificates", tag: "Commodities", mins: 6, date: "2026-09-25",
    excerpt: "What an EAC is, what makes one credible, and where the risk usually sits.",
    body: ["An energy attribute certificate represents the environmental attributes of one unit of energy. Its value depends on what a buyer is allowed to claim with it.", "Credibility rests on matching the certificate to consumption in time and place, on additionality, and on safeguards against double counting.", "Most risk sits in the match: the looser the temporal and geographic match, the weaker the claim."] },
  { slug: "building-a-credible-scope-3-plan", title: "Building a credible scope 3 plan", tag: "Guide", mins: 7, date: "2026-09-12",
    excerpt: "Balancing supplier-side reductions, certificates and credits against a target boundary.",
    body: ["Scope 3 plans fail when offsets are asked to do the work that supplier engagement should do.", "A credible plan starts with the boundary, sorts instruments by how they count, and uses credits for what cannot yet be reduced.", "The Decarbonization Toolkit lets you test a mix of instruments and see each one's contribution."] },
];

export const events = [
  { title: "Rating framework deep dive: reading pillar scores", date: "2026-12-08", mode: "Online" },
  { title: "Procurement to a quality floor: a working session", date: "2026-12-15", mode: "Online" },
  { title: "Voluntary carbon market outlook 2027", date: "2027-01-20", mode: "In-person" },
  { title: "Eligibility for lower-carbon commodities", date: "2026-11-25", mode: "Online" },
];

export const reports = [
  { title: "Market Outlook 2027", blurb: "Supply, demand and the widening premium for quality across project types.", pages: 48 },
  { title: "Rating Framework Handbook", blurb: "The six pillars, weights and thresholds behind every rating, with worked examples.", pages: 32 },
  { title: "Compliance Markets Primer", blurb: "CORSIA, Article 6 and corresponding adjustments for practitioners.", pages: 26 },
  { title: "Lower-Carbon Commodities Playbook", blurb: "Eligibility, assurance and value across the main mechanisms.", pages: 38 },
];

export const glossary: [string, string][] = [
  ["Additionality", "Whether emission reductions would have happened without the revenue from credits."],
  ["Article 6", "The Paris Agreement provision that governs international cooperation and carbon trading between countries."],
  ["Baseline", "The estimate of emissions that would have occurred without the project."],
  ["Buffer pool", "A reserve of credits set aside to cover reversal risk."],
  ["CORSIA", "The aviation sector's Carbon Offsetting and Reduction Scheme for International Aviation."],
  ["Corresponding adjustment", "An accounting entry by the host country that prevents the same reduction being claimed twice."],
  ["EAC", "Energy attribute certificate: a tradable record of the environmental attributes of a unit of energy."],
  ["Leakage", "Emissions that shift outside the project boundary as a result of the project."],
  ["Letter of authorisation", "A host-country document authorising the transfer of a mitigation outcome."],
  ["MRV", "Monitoring, reporting and verification of project outcomes."],
  ["Permanence", "How long stored carbon remains out of the atmosphere, and how reversals are managed."],
  ["Pre-issuance", "The stage before credits have been issued, when quality is assessed from project design."],
  ["Retirement", "Permanently removing a credit from circulation when it is used."],
  ["Vintage", "The year in which the emission reduction or removal occurred."],
  ["Removal credit", "A credit representing carbon actively taken out of the atmosphere."],
  ["Avoidance credit", "A credit representing emissions that were prevented."],
];

export const careers = [
  { title: "Senior Carbon Analyst", team: "Research", loc: "Remote (EMEA)" },
  { title: "Full-Stack Engineer", team: "Engineering", loc: "Remote" },
  { title: "Data Engineer", team: "Data", loc: "Remote (Americas)" },
  { title: "Customer Success Manager", team: "Customer", loc: "Remote" },
];

export const pageCopy: Record<string, { title: string; sub: string; blocks: { h: string; p: string }[] }> = {
  governance: { title: "Governance and independence", sub: "How we keep ratings rigorous, transparent and free of commercial influence.",
    blocks: [{ h: "Independence", p: "Ratings are produced by a fixed scoring framework. Commercial relationships never alter a score, and no project can pay to be rated more favourably." }, { h: "Methodology transparency", p: "The pillar weights, thresholds and notch boundaries are published. Anyone can reproduce a rating from its inputs." }, { h: "Conflicts of interest", p: "Analysts disclose holdings and relationships. Where a conflict exists, the analyst is recused from the assessment." }, { h: "Change control", p: "Framework changes are versioned. Every assessment records the framework version used so that historic ratings stay explainable." }] },
  research: { title: "How we do it", sub: "The science and research behind the OffsetVerity framework.",
    blocks: [{ h: "Six pillars", p: "Additionality, permanence, baseline robustness, leakage and safeguards, MRV quality and co-benefits." }, { h: "Deterministic scoring", p: "Pillar scores are computed from structured inputs with fixed weights. Re-running an assessment on the same inputs returns the same result." }, { h: "Evidence first", p: "Every deduction is tied to a flag and to the evidence that would resolve it." }, { h: "Continuous review", p: "The framework is reviewed regularly against how credits perform in the market." }] },
  partners: { title: "Partner network", sub: "Collaborating to scale credible carbon markets.",
    blocks: [{ h: "Data partners", p: "Registries, satellite and sensor providers and market data vendors that feed the platform." }, { h: "Service partners", p: "Verifiers, advisers and consultancies that use OffsetVerity in their client work." }, { h: "Become a partner", p: "Tell us about your organisation through the contact page and we will be in touch." }] },
  "our-company": { title: "About OffsetVerity", sub: "We build the intelligence layer that lets carbon markets be trusted.",
    blocks: [{ h: "Our mission", p: "Carbon markets only work if buyers can tell good credits from weak ones. We make quality visible, comparable and auditable." }, { h: "What we believe", p: "Transparent methodology beats reputation. Reproducible scoring beats opinion. Evidence beats claims." }, { h: "What we build", p: "Ratings, market intelligence, country risk and eligibility tools in one workspace for buyers, investors, developers and policy makers." }] },
  "privacy-policy": { title: "Privacy policy", sub: "How OffsetVerity handles your personal data.",
    blocks: [{ h: "Data we collect", p: "Account details you provide (name, email, company), the content you create in the workspace, and basic usage data needed to operate the service." }, { h: "How we use it", p: "To provide the service, secure your account, process billing and improve the product. We do not sell personal data." }, { h: "Storage and security", p: "Data is stored in Supabase with row-level security so that workspace data is only accessible to its owner." }, { h: "Your rights", p: "You can access, correct or delete your data. Contact us and we will respond promptly." }, { h: "Template notice", p: "This policy is a starting template. Have it reviewed by counsel before launch." }] },
  "terms-conditions": { title: "Terms of service", sub: "The terms that apply when you use OffsetVerity.",
    blocks: [{ h: "Use of the service", p: "You may use OffsetVerity for lawful business purposes and must keep your credentials secure." }, { h: "Plans and billing", p: "Paid plans are purchased through Selar. A plan is activated once payment is confirmed." }, { h: "No investment advice", p: "Ratings and data are analytical inputs. They are not investment, legal or tax advice." }, { h: "Liability", p: "The service is provided as is to the extent permitted by law." }, { h: "Template notice", p: "These terms are a starting template. Have them reviewed by counsel before launch." }] },
  "cookie-policy": { title: "Cookie policy", sub: "The cookies and storage the site uses.",
    blocks: [{ h: "Essential cookies", p: "Authentication cookies keep you signed in and protect your session." }, { h: "Analytics", p: "No third-party advertising cookies are used." }, { h: "Template notice", p: "This policy is a starting template. Have it reviewed by counsel before launch." }] },
  disclaimer: { title: "Disclaimer", sub: "Important information about the data and ratings on this site.",
    blocks: [{ h: "Illustrative data", p: "Catalog entries, price series and country scores shipped with the application are illustrative samples, not live market data." }, { h: "Not advice", p: "Nothing here is investment, legal, tax or accounting advice." }] },
};
