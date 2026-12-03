export type Solution = {
  slug: string; audience: string; group: "Carbon Markets" | "Commodities"; name: string; nav: string;
  hero: { title: string; sub: string };
  problems: { t: string; b: string }[];
  outcomes: { t: string; b: string }[];
  uses: string[]; products: string[];
};
export const solutions: Solution[] = [
  { slug: "secure-project-finance", audience: "Developers", group: "Carbon Markets", name: "Secure Project Finance", nav: "Design, price and sell quality credits",
    hero: { title: "Turn project quality into bankable evidence", sub: "Show lenders and offtakers how your project is assessed, where it can improve and what a credible price looks like." },
    problems: [{ t: "Quality is hard to prove", b: "Financiers want a neutral read on risk, not a pitch deck." }, { t: "Pricing is opaque", b: "Without benchmarks it is hard to defend a price." }, { t: "Evidence is scattered", b: "Documents live in email threads and shared drives." }],
    outcomes: [{ t: "A rating on file", b: "A scored assessment you can share with counterparties." }, { t: "A pricing reference", b: "See how comparable projects are priced by rating tier." }, { t: "One evidence record", b: "Attach documents to the assessment so diligence is faster." }],
    uses: ["Pre-issuance rating before first sale", "Benchmark price against rated peers", "Share an assessment link with a financier"], products: ["ratings", "carbon-market-intelligence", "market-gateway"] },
  { slug: "maximize-investment", audience: "Investors", group: "Carbon Markets", name: "Maximise Investment Returns", nav: "Value portfolios and identify opportunities",
    hero: { title: "Value the portfolio. Find the next position.", sub: "Combine ratings, pricing and country risk to see what you own, what it is worth and where the opportunities are." },
    problems: [{ t: "Valuation drifts", b: "Marks lag a fast-moving market." }, { t: "Risk is concentrated", b: "Country and project-type exposure is rarely visible in one place." }, { t: "Screening is manual", b: "Spreadsheets do not scale to thousands of projects." }],
    outcomes: [{ t: "Portfolio view", b: "Holdings with rating, price and country risk side by side." }, { t: "Exposure analytics", b: "Concentration by type, vintage and geography." }, { t: "Opportunity screens", b: "Filters that surface under-priced quality." }],
    uses: ["Track a watchlist of rated projects", "Compare price against rating tier", "Stress exposure to a country downgrade"], products: ["ratings", "carbon-market-intelligence", "article-6-corsia-hub"] },
  { slug: "procure-carbon-credits", audience: "Buyers & Offtakers", group: "Carbon Markets", name: "Source Credits Confidently", nav: "Find quality credits at the right price",
    hero: { title: "Buy credits you can stand behind", sub: "Set your quality floor, compare offers on the attributes that matter and keep a record of why you chose each one." },
    problems: [{ t: "Too many options", b: "Thousands of projects, little consistent information." }, { t: "Reputational risk", b: "A weak credit becomes a public problem." }, { t: "No audit trail", b: "Decisions are hard to reconstruct later." }],
    outcomes: [{ t: "Criteria-led search", b: "Rating floor, vintage, volume and price applied up front." }, { t: "Side-by-side offers", b: "Pass/fail against your criteria." }, { t: "A decision record", b: "Each shortlist stores its criteria and result." }],
    uses: ["Procure to a minimum rating", "Compare supplier offers", "Document procurement decisions"], products: ["market-gateway", "ratings", "carbon-market-intelligence"] },
  { slug: "build-market-infrastructure", audience: "Governments, Standards & Registries", group: "Carbon Markets", name: "Build Market Infrastructure", nav: "Participate in carbon markets with integrity",
    hero: { title: "Evidence for better market design", sub: "Use independent, transparent data to design policy, set eligibility rules and monitor the integrity of the market you oversee." },
    problems: [{ t: "Limited visibility", b: "Hard to see quality across a national portfolio." }, { t: "Rule design needs data", b: "Eligibility criteria should reflect how credits actually perform." }, { t: "Public trust", b: "Credibility depends on transparent methodology." }],
    outcomes: [{ t: "National portfolio view", b: "Quality distribution across projects in your jurisdiction." }, { t: "Methodology transparency", b: "Open scoring framework to reference in rulemaking." }, { t: "Monitoring", b: "Track changes over time." }],
    uses: ["Assess the national project pipeline", "Benchmark against other jurisdictions", "Reference an open rating framework"], products: ["article-6-corsia-hub", "ratings", "carbon-market-intelligence"] },
  { slug: "prove-carbon-differentiation", audience: "Producers", group: "Commodities", name: "Prove Your Carbon Advantage", nav: "Unlock premium markets with verified intensity data",
    hero: { title: "Make lower carbon intensity count", sub: "Show buyers verified intensity data and the eligibility you hold so that lower-carbon product earns its premium." },
    problems: [{ t: "Premium is unproven", b: "Buyers discount what they cannot verify." }, { t: "Mechanism complexity", b: "Each scheme has its own rules." }, { t: "Evidence gaps", b: "Missing documents block certification." }],
    outcomes: [{ t: "Eligibility results", b: "Know which mechanisms you qualify for." }, { t: "Gap plan", b: "A prioritised list to close what is missing." }, { t: "Value estimate", b: "Indicative uplift for the improvement." }],
    uses: ["Screen a facility against a mechanism", "Plan the path to eligibility", "Benchmark intensity against peers"], products: ["mechanism-eligibility-assessments-and-pre-certification-checks", "commodity-insights", "eac-assurance-and-market-intelligence"] },
  { slug: "decarbonize-supply-chain", audience: "Offtakers", group: "Commodities", name: "Source Lower-Carbon Supply", nav: "Compare facilities and reduce offset spend",
    hero: { title: "Cut scope 3 at the source", sub: "Compare facilities and certificates by credibility and price so more of your reduction comes from supply, and less from offsets." },
    problems: [{ t: "Offsets carry the load", b: "Spend rises as supply-side options go unexplored." }, { t: "Claims need support", b: "Scope 3 claims face growing scrutiny." }, { t: "Supplier data varies", b: "Facilities report differently." }],
    outcomes: [{ t: "Facility comparison", b: "Intensity and eligibility side by side." }, { t: "Certificate assurance", b: "Credibility checks before purchase." }, { t: "Plan modelling", b: "See how a mix of instruments meets the target." }],
    uses: ["Compare facility intensity", "Check certificate credibility", "Model a scope 3 plan"], products: ["eac-assurance-and-market-intelligence", "decarbonization-toolkit", "commodity-insights"] },
];
export const solutionBySlug = (s: string) => solutions.find((x) => x.slug === s);
