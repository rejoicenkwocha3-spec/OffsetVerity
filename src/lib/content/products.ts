export type Visual = "badges" | "chart" | "map" | "bars" | "cards" | "gateway" | "toolkit" | "pipeline";
export type Product = {
  slug: string; name: string; group: "Carbon Markets" | "Commodities" | "Across both markets";
  nav: string; card: string; visual: Visual; appHref: string;
  hero: { title: string; sub: string };
  stats: { v: string; l: string }[];
  features: { title: string; body: string; bullets: string[] }[];
  steps: { t: string; b: string }[];
  faq: { q: string; a: string }[];
};

export const products: Product[] = [
  {
    slug: "ratings", name: "Ratings", group: "Carbon Markets", visual: "badges", appHref: "/app/ratings",
    nav: "A transparent view of credit quality", card: "Independent assessments of carbon credit quality across the full project lifecycle, from pre-issuance to issuance and beyond.",
    hero: { title: "Know the quality of a credit before you commit capital", sub: "OffsetVerity Ratings score projects on a published framework, from AAA to D, so every buyer, investor and developer reads quality the same way." },
    stats: [{ v: "AAA–D", l: "Ten-notch rating scale" }, { v: "6", l: "Weighted quality pillars" }, { v: "100%", l: "Deterministic, reproducible scoring" }, { v: "PDF", l: "Exportable assessment record" }],
    features: [
      { title: "A framework you can read end to end", body: "Every rating is the sum of six weighted pillars: additionality, permanence, baseline robustness, leakage and safeguards, MRV quality and co-benefits. Weights and thresholds are public, so a score is never a black box.", bullets: ["Pillar scores shown next to the headline rating", "Evidence flags that explain each deduction", "Same inputs always return the same rating"] },
      { title: "Rate any project in minutes", body: "Open the rating workspace, describe the project, answer the pillar questions and receive a stored assessment with a written rationale. Attach evidence files so the record stays auditable.", bullets: ["Guided pillar questionnaire", "Evidence uploads kept per assessment", "Assessment history per project"] },
      { title: "Pre-issuance to post-issuance", body: "Early-stage projects carry a pre-issuance marker and are re-assessed as monitoring reports, verification statements and issuances arrive, so you can watch quality move over time.", bullets: ["Pre-issuance (P) badge on early-stage ratings", "Re-rate when new evidence arrives", "Rating change notifications"] },
    ],
    steps: [{ t: "Describe the project", b: "Registry, project type, country, vintage and expected volume." }, { t: "Answer the pillar questions", b: "Structured inputs for each quality pillar, with guidance on the evidence that supports each answer." }, { t: "Get a scored assessment", b: "A rating, pillar breakdown, red flags and a rationale are generated and stored." }, { t: "Monitor and re-rate", b: "Update inputs as new documents land and keep a dated history of every change." }],
    faq: [{ q: "How are ratings calculated?", a: "A weighted sum of six pillar scores (0–100) is mapped to ten rating notches. The calculation is fully deterministic; AI is used only to draft the written rationale, never to set the score." }, { q: "Can I rate a project that is not in the catalog?", a: "Yes. Create the project from the rating workspace and it is saved to your private portfolio." }, { q: "Is a rating investment advice?", a: "No. Ratings are an analytical input to your own due diligence." }],
  },
  {
    slug: "carbon-market-intelligence", name: "Market Intelligence", group: "Carbon Markets", visual: "chart", appHref: "/app/intelligence",
    nav: "Supply, demand and pricing signals", card: "Forward-looking data on supply, demand, pricing and compliance signals across voluntary and regulated markets.",
    hero: { title: "Move early on supply, demand and pricing signals", sub: "Track issuance, retirements and price by project type and vintage, then compare the spread between quality tiers." },
    stats: [{ v: "5", l: "Project-type price curves" }, { v: "36 mo", l: "Rolling history window" }, { v: "Live", l: "Filters on type, vintage, rating" }, { v: "CSV", l: "One-click data export" }],
    features: [
      { title: "Price discovery by quality tier", body: "See how the price of a credit changes with its rating, project type and vintage, and where the premium for quality is widening or collapsing.", bullets: ["Price by project type", "Premium for higher-rated credits", "Vintage curve comparison"] },
      { title: "Supply and demand in one view", body: "Pair issuance and retirements on a single chart to see when the market is long or short, and which categories are tightening.", bullets: ["Issuance vs retirements", "Retirement rate by category", "Category share over time"] },
      { title: "Commentary that connects the dots", body: "Short, sourced notes on registry moves, policy changes and market events, written to explain what changed and why it matters for your book.", bullets: ["Tagged by region and topic", "Archive searchable by keyword", "In-app notification for tags you follow"] },
    ],
    steps: [{ t: "Pick a market", b: "Voluntary, compliance or both." }, { t: "Filter the view", b: "Project type, vintage and rating tier." }, { t: "Read the signal", b: "Charts with the underlying table beside them." }, { t: "Export", b: "Download the filtered series as CSV." }],
    faq: [{ q: "Where does the price data come from?", a: "The dataset shipped with the app is an illustrative sample so every workflow can be explored. Connect your own licensed feed to replace it; see the README." }, { q: "Can I export the data?", a: "Yes, every chart has a CSV export of the exact series on screen." }],
  },
  {
    slug: "article-6-corsia-hub", name: "Article 6 & CORSIA Hub", group: "Carbon Markets", visual: "map", appHref: "/app/countries",
    nav: "CORSIA supply, demand and compliance risk", card: "Assess CORSIA supply, demand and compliance risk in one place.",
    hero: { title: "Compliance risk, country by country", sub: "Understand host-country readiness, authorisation status and CORSIA eligibility before you buy a unit that has to hold up under audit." },
    stats: [{ v: "1–10", l: "Country risk index" }, { v: "5", l: "Risk factors per country" }, { v: "3", l: "Authorisation states tracked" }, { v: "Always", l: "Methodology disclosed" }],
    features: [
      { title: "Country risk profiles", body: "Each country gets a composite risk index built from regulatory clarity, registry capacity, authorisation track record, political stability and corresponding-adjustment readiness.", bullets: ["1–10 composite index", "Factor-level breakdown", "Sortable country league table"] },
      { title: "Authorisation and corresponding adjustments", body: "Know whether a letter of authorisation exists, whether a corresponding adjustment is expected, and what that means for the unit you intend to hold.", bullets: ["Authorisation status chips", "CA readiness indicator", "Project-level exposure view"] },
      { title: "CORSIA eligibility checks", body: "Screen a project or a portfolio against Phase 1 eligibility criteria and see exactly which requirement a unit fails.", bullets: ["Criterion-by-criterion result", "Portfolio roll-up", "Saved to your watchlist"] },
    ],
    steps: [{ t: "Choose countries", b: "Search or browse the league table." }, { t: "Read the factors", b: "See which factor drives the score." }, { t: "Check your exposure", b: "Overlay your portfolio on country risk." }, { t: "Follow changes", b: "Get notified when a country moves a band." }],
    faq: [{ q: "Does the index replace legal advice?", a: "No. It is a screening tool; confirm authorisation status with the host authority before transacting." }],
  },
  {
    slug: "market-gateway", name: "Market Gateway", group: "Across both markets", visual: "gateway", appHref: "/app/catalog",
    nav: "Distribute and access credit and commodity inventory", card: "Distribute and access large pools of available inventory across thousands of projects.",
    hero: { title: "Compare offers on what actually matters", sub: "Line up supplier offers by rating, vintage, delivery, price and volume, and shortlist the ones that meet your criteria." },
    stats: [{ v: "7", l: "Comparison attributes" }, { v: "Side-by-side", l: "Offer comparison" }, { v: "Saved", l: "Shortlists per workspace" }, { v: "Fast", l: "From search to shortlist" }],
    features: [
      { title: "One catalog, every filter", body: "Search by registry, country, project type, vintage and rating, then save the filter as a view you can return to.", bullets: ["Faceted search", "Saved views", "Rating and pre-issuance markers"] },
      { title: "Offer comparison", body: "Place offers next to each other and see which ones clear your rating floor, delivery window and price ceiling.", bullets: ["Rating, vintage, delivery, price, volume", "Pass/fail against your criteria", "Shareable shortlist"] },
      { title: "Supplier-ready listings", body: "Developers can publish a project profile with its rating and evidence so buyers find it with the context they need.", bullets: ["Developer profile pages", "Evidence attached to the listing", "Interest tracking"] },
    ],
    steps: [{ t: "Set criteria", b: "Rating floor, volume, vintage, price ceiling." }, { t: "Search the catalog", b: "Filter thousands of projects instantly." }, { t: "Compare offers", b: "See attributes side by side." }, { t: "Shortlist", b: "Save and share with your team." }],
    faq: [{ q: "Is OffsetVerity a broker?", a: "No. The gateway is a discovery and comparison tool; transactions happen directly between counterparties." }],
  },
  {
    slug: "mechanism-eligibility-assessments-and-pre-certification-checks", name: "Mechanism Eligibility & Value", group: "Commodities", visual: "pipeline", appHref: "/app/ratings",
    nav: "Eligibility, gap and value assessments", card: "Independent eligibility and value assessments across CBAM, EACs, EU ETS and more.",
    hero: { title: "Find out if you qualify, and what it is worth", sub: "Check a facility or product against a mechanism’s rules, see the gaps, and estimate the value of closing them." },
    stats: [{ v: "4", l: "Mechanisms covered" }, { v: "Gap", l: "Requirement-level analysis" }, { v: "€/t", l: "Indicative value range" }, { v: "Saved", l: "Assessments per facility" }],
    features: [
      { title: "Eligibility screening", body: "Answer a short facility questionnaire and see a pass, partial or fail result for each requirement of the chosen mechanism.", bullets: ["CBAM, EAC, EU ETS and voluntary schemes", "Requirement-level pass/partial/fail", "Evidence checklist"] },
      { title: "Gap analysis", body: "Turn every failed requirement into an action, with an owner and an estimated effort, so the path to eligibility is explicit.", bullets: ["Prioritised action list", "Effort estimate", "Progress tracking"] },
      { title: "Value assessment", body: "Estimate the indicative uplift from becoming eligible, using transparent assumptions you can change.", bullets: ["Editable assumptions", "Low/base/high range", "Export to CSV"] },
    ],
    steps: [{ t: "Pick a mechanism", b: "Choose the scheme you want to qualify for." }, { t: "Describe the facility", b: "Capacity, location, feedstock, intensity." }, { t: "Review gaps", b: "See which rules are not yet met." }, { t: "Estimate value", b: "Model the indicative uplift." }],
    faq: [{ q: "Are the mechanism rules updated?", a: "Rule sets are versioned in the application so each assessment records the version it used." }],
  },
  {
    slug: "eac-assurance-and-market-intelligence", name: "EAC Assurance & Intelligence", group: "Commodities", visual: "bars", appHref: "/app/ratings",
    nav: "Transact in the EAC market with confidence", card: "See if an EAC is eligible, how credible it is and where the risk sits, with live market signals and pricing.",
    hero: { title: "Assurance for energy attribute certificates", sub: "Judge the credibility of an EAC, see where its risk sits and compare it against market pricing and offtake data." },
    stats: [{ v: "5", l: "Credibility checks" }, { v: "Risk", l: "Located by attribute" }, { v: "Price", l: "Benchmarked by region" }, { v: "Trace", l: "Evidence trail" }],
    features: [
      { title: "Credibility checks", body: "Review temporal match, geographic match, additionality, double-counting safeguards and issuer standing for any certificate.", bullets: ["Five-point credibility score", "Flags with plain-language reasons", "Per-certificate evidence trail"] },
      { title: "Where the risk sits", body: "See whether risk is concentrated in a registry, a region or a vintage and how that compares to the wider market.", bullets: ["Registry and region breakdown", "Vintage concentration", "Peer comparison"] },
      { title: "Signals and pricing", body: "Place a certificate in context with regional price benchmarks and recent offtake activity.", bullets: ["Regional benchmarks", "Offtake activity feed", "CSV export"] },
    ],
    steps: [{ t: "Add the certificate", b: "Registry, region, vintage, volume." }, { t: "Run the checks", b: "Five credibility checks, scored." }, { t: "Compare to market", b: "Price and offtake context." }, { t: "Decide", b: "Keep a record of the decision." }],
    faq: [{ q: "Which certificate types are supported?", a: "The checks are certificate-agnostic; registry-specific rules can be added per workspace." }],
  },
  {
    slug: "commodity-insights", name: "Commodity Insights", group: "Commodities", visual: "bars", appHref: "/app/intelligence",
    nav: "Projects, production capacity and offtakes", card: "See the full picture of your market: track competitive capacity, monitor offtake activity and understand where demand is emerging.",
    hero: { title: "See the whole market, not just your corner of it", sub: "Track announced projects, production capacity and offtake agreements to understand where demand is forming." },
    stats: [{ v: "Capacity", l: "By region and feedstock" }, { v: "Offtakes", l: "Volume and counterparty type" }, { v: "Trend", l: "Quarter-on-quarter" }, { v: "CSV", l: "Export any view" }],
    features: [
      { title: "Capacity tracker", body: "Compare announced and operating capacity across regions and feedstocks, and see how fast the pipeline is converting to production.", bullets: ["Announced vs operating", "Region and feedstock cuts", "Conversion rate"] },
      { title: "Offtake monitor", body: "Follow who is committing to buy, how much and for how long, and spot where demand is outrunning supply.", bullets: ["Volume and tenor", "Buyer segment", "Demand vs supply gap"] },
      { title: "Competitive position", body: "Benchmark your own capacity and carbon intensity against the field.", bullets: ["Peer benchmarking", "Carbon intensity ranking", "Saved comparisons"] },
    ],
    steps: [{ t: "Choose a commodity", b: "Fuels, power, materials." }, { t: "Filter", b: "Region, feedstock, status." }, { t: "Compare", b: "Capacity against offtake." }, { t: "Export", b: "Take it into your model." }],
    faq: [{ q: "How current is the data?", a: "The sample dataset is static. Connect a licensed feed to keep it live." }],
  },
  {
    slug: "decarbonization-toolkit", name: "Decarbonization Toolkit", group: "Across both markets", visual: "toolkit", appHref: "/app",
    nav: "See how credits and lower-carbon commodities count", card: "A free tool that shows how carbon credits, EACs and lower-carbon commodities count under science-based target rules.",
    hero: { title: "See what counts, before you claim it", sub: "A free tool to test how different instruments contribute to a decarbonisation target, using a transparent set of rules." },
    stats: [{ v: "Free", l: "No payment required" }, { v: "3", l: "Instrument classes" }, { v: "Rule-based", l: "Every result explained" }, { v: "1 min", l: "To a first answer" }],
    features: [
      { title: "Instrument classification", body: "Select the instrument (removal credit, avoidance credit, EAC, lower-carbon commodity) and see how it is treated against a target boundary.", bullets: ["Counts / partly counts / does not count", "Reason shown with each result", "Rule version recorded"] },
      { title: "Scenario planner", body: "Combine instruments into a plan and see the contribution of each to your target year.", bullets: ["Multi-instrument plan", "Target-year view", "Save and compare plans"] },
    ],
    steps: [{ t: "Select instrument", b: "Choose what you are considering." }, { t: "Set the boundary", b: "Scope and target year." }, { t: "Read the result", b: "With the rule that applies." }],
    faq: [{ q: "Is the toolkit authoritative?", a: "It is a planning aid that summarises published rules; check the primary source before making public claims." }],
  },
];
export const productBySlug = (s: string) => products.find((p) => p.slug === s);
