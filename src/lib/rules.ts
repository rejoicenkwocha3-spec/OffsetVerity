// Deterministic rule sets (v1). Summaries for planning, not legal advice. Each result records the rule version.
export const RULES_VERSION = "ov-rules-1.0";
export type Mech = { id: string; name: string; unit: string; uplift: number; reqs: { id: string; text: string; action: string; effort: "Low" | "Medium" | "High" }[] };
export const MECHANISMS: Mech[] = [
  { id: "cbam", name: "CBAM (embedded emissions reporting)", unit: "EUR/t", uplift: 18, reqs: [
    { id: "r1", text: "Direct and indirect emissions are monitored per installation", action: "Install metering and a monitoring plan", effort: "Medium" },
    { id: "r2", text: "Emissions data is verified by an accredited verifier", action: "Appoint an accredited verifier", effort: "Medium" },
    { id: "r3", text: "Embedded emissions are calculated per product", action: "Adopt the product-level calculation method", effort: "Low" },
    { id: "r4", text: "Carbon price paid in the origin country is documented", action: "Collect payment evidence", effort: "Low" } ] },
  { id: "eac", name: "EAC (energy attribute certificates)", unit: "EUR/MWh", uplift: 4, reqs: [
    { id: "r1", text: "Generation is metered at the asset", action: "Install revenue-grade metering", effort: "Medium" },
    { id: "r2", text: "Certificates are issued by a recognised registry", action: "Register the asset", effort: "Low" },
    { id: "r3", text: "Temporal match to consumption is demonstrable", action: "Set up hourly matching data", effort: "High" },
    { id: "r4", text: "Geographic match to consumption is demonstrable", action: "Document the market boundary", effort: "Low" } ] },
  { id: "ets", name: "EU ETS (installation compliance)", unit: "EUR/t", uplift: 9, reqs: [
    { id: "r1", text: "A valid greenhouse gas permit is held", action: "Apply for a permit", effort: "Medium" },
    { id: "r2", text: "An approved monitoring plan is in place", action: "Submit a monitoring plan", effort: "Medium" },
    { id: "r3", text: "Annual emissions reports are verified", action: "Contract a verifier", effort: "Low" },
    { id: "r4", text: "Allowance surrender process is operational", action: "Open a registry account and assign a responsible person", effort: "Low" } ] },
  { id: "lc", name: "Voluntary lower-carbon product scheme", unit: "USD/t", uplift: 25, reqs: [
    { id: "r1", text: "Product carbon intensity is below the scheme threshold", action: "Run an intensity-reduction study", effort: "High" },
    { id: "r2", text: "Chain of custody is documented", action: "Implement mass-balance records", effort: "Medium" },
    { id: "r3", text: "A third-party audit is completed", action: "Commission an audit", effort: "Medium" },
    { id: "r4", text: "Claims language follows the scheme guidance", action: "Review marketing claims", effort: "Low" } ] },
];
export type Status = "pass" | "partial" | "fail";
export function evalEligibility(mech: Mech, answers: Record<string, number>, volume: number, uplift: number) {
  const items = mech.reqs.map((r) => { const v = answers[r.id]; const status: Status = v === 100 ? "pass" : v === 50 ? "partial" : "fail"; return { ...r, status }; });
  const passN = items.filter((i) => i.status === "pass").length; const eligible = passN === items.length;
  const gaps = items.filter((i) => i.status !== "pass");
  const full = volume * uplift;
  return { rules: RULES_VERSION, mechanism: mech.name, items, eligible, passRatio: passN / items.length, gaps, valueToday: eligible ? full : 0, valueIfClosed: full, range: { low: full * 0.6, base: full, high: full * 1.3 } };
}

export const INSTRUMENTS = [
  { id: "removal", name: "Carbon removal credit" }, { id: "avoid", name: "Avoidance / reduction credit" }, { id: "eac", name: "Energy attribute certificate (EAC)" }, { id: "lcc", name: "Lower-carbon commodity (verified)" },
] as const;
export const BOUNDARIES = [{ id: "near", name: "Near-term value-chain target" }, { id: "residual", name: "Net-zero residual emissions" }, { id: "scope2", name: "Scope 2 (market-based)" }, { id: "scope3", name: "Scope 3 (value chain)" }] as const;
// factor: 1 counts, 0.5 partly counts, 0 does not count
const TABLE: Record<string, Record<string, [number, string]>> = {
  removal: { near: [0, "Removals do not substitute for value-chain reductions within the near-term target."], residual: [1, "Removals may neutralise residual emissions at the net-zero point."], scope2: [0, "Not a scope 2 instrument."], scope3: [0, "Does not reduce scope 3 inventory emissions."] },
  avoid: { near: [0, "Avoidance credits do not count toward the target boundary; they can support mitigation beyond the value chain."], residual: [0, "Avoidance credits do not neutralise residual emissions."], scope2: [0, "Not a scope 2 instrument."], scope3: [0, "Does not reduce scope 3 inventory emissions."] },
  eac: { near: [0.5, "EACs count only through the relevant scope 2 or 3 accounting rule, not as a standalone credit."], residual: [0, "EACs do not neutralise residual emissions."], scope2: [1, "Counts under market-based scope 2 when quality criteria (temporal and geographic match) are met."], scope3: [0.5, "May count for purchased electricity in scope 3 when matched to consumption."] },
  lcc: { near: [1, "Verified lower-carbon supply reduces value-chain emissions when facility data and chain of custody are verified."], residual: [0, "Does not neutralise residual emissions."], scope2: [0, "Not a scope 2 instrument unless it is electricity."], scope3: [1, "Counts toward scope 3 when facility-specific data is verified."] },
};
export function classify(instrument: string, boundary: string) { const [factor, reason] = TABLE[instrument]?.[boundary] ?? [0, "Unknown combination."]; return { factor, reason, label: factor === 1 ? "Counts" : factor === 0.5 ? "Partly counts" : "Does not count" }; }
