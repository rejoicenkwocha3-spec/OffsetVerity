/**
 * OffsetVerity rating framework v1.0, fully deterministic.
 * Six weighted pillars, each answered with structured questions. Same inputs => same rating.
 */
export const FRAMEWORK_VERSION = "ov-1.0";
export type Option = { label: string; value: number };
export type Question = { id: string; text: string; flag: string; options: Option[] };
export type Pillar = { id: string; name: string; weight: number; blurb: string; questions: Question[] };

const yn = (): Option[] => [{ label: "Yes, evidenced", value: 100 }, { label: "Partly / unverified", value: 50 }, { label: "No / unknown", value: 0 }];

export const PILLARS: Pillar[] = [
  { id: "additionality", name: "Additionality", weight: 25, blurb: "Would the reductions have happened anyway?", questions: [
    { id: "a1", text: "Is the project financially dependent on carbon revenue?", flag: "Project may be viable without credit revenue", options: yn() },
    { id: "a2", text: "Has a barrier or investment analysis been independently reviewed?", flag: "Additionality analysis not independently reviewed", options: yn() },
    { id: "a3", text: "Is the activity exceeding legal requirements and common practice?", flag: "Activity may be common practice or required by law", options: yn() } ] },
  { id: "permanence", name: "Permanence", weight: 20, blurb: "How durable are the reductions or removals?", questions: [
    { id: "p1", text: "Is there a buffer pool or insurance covering reversal risk?", flag: "No adequate buffer or reversal insurance", options: yn() },
    { id: "p2", text: "Is the long-term land or asset tenure secured?", flag: "Long-term tenure not secured", options: yn() },
    { id: "p3", text: "Are disturbance risks (fire, pests, policy change) assessed and monitored?", flag: "Disturbance risk not assessed", options: yn() } ] },
  { id: "baseline", name: "Baseline robustness", weight: 15, blurb: "Is the counterfactual credible and conservative?", questions: [
    { id: "b1", text: "Is the baseline built from current, locally relevant data?", flag: "Baseline uses dated or non-local data", options: yn() },
    { id: "b2", text: "Are baseline assumptions conservative and documented?", flag: "Baseline assumptions not conservative", options: yn() } ] },
  { id: "leakage", name: "Leakage & safeguards", weight: 15, blurb: "Are displaced emissions and social risks managed?", questions: [
    { id: "l1", text: "Is leakage quantified and deducted?", flag: "Leakage not quantified", options: yn() },
    { id: "l2", text: "Is free, prior and informed consent documented where communities are affected?", flag: "Community consent not documented", options: yn() },
    { id: "l3", text: "Is a grievance mechanism in place?", flag: "No grievance mechanism", options: yn() } ] },
  { id: "mrv", name: "MRV quality", weight: 15, blurb: "How reliable is measurement and verification?", questions: [
    { id: "m1", text: "Is monitoring data independently verified each period?", flag: "Monitoring not independently verified", options: yn() },
    { id: "m2", text: "Are quantification methods and uncertainty disclosed?", flag: "Quantification uncertainty not disclosed", options: yn() },
    { id: "m3", text: "Is there a double-counting safeguard (single registry, serialised units)?", flag: "Double-counting safeguards unclear", options: yn() } ] },
  { id: "cobenefits", name: "Co-benefits", weight: 10, blurb: "Does the project deliver measurable wider benefits?", questions: [
    { id: "c1", text: "Are biodiversity or ecosystem benefits measured?", flag: "Co-benefits not measured", options: yn() },
    { id: "c2", text: "Are community or livelihood benefits measured?", flag: "Community benefits not measured", options: yn() } ] },
];

export const NOTCHES = [
  { r: "AAA", min: 92 }, { r: "AA", min: 84 }, { r: "A", min: 76 }, { r: "BBB", min: 68 }, { r: "BB", min: 58 },
  { r: "B", min: 48 }, { r: "CCC", min: 38 }, { r: "CC", min: 28 }, { r: "C", min: 18 }, { r: "D", min: 0 },
];
export const ratingFor = (score: number) => NOTCHES.find((n) => score >= n.min)!.r;
export const ratingRank = (r: string) => NOTCHES.length - NOTCHES.findIndex((n) => n.r === r);

export type Answers = Record<string, number>;
export type Result = { score: number; rating: string; pillarScores: Record<string, number>; flags: string[]; capped: string | null };

export function computeRating(answers: Answers): Result {
  const pillarScores: Record<string, number> = {}; const flags: string[] = []; let total = 0;
  for (const p of PILLARS) {
    const vals = p.questions.map((q) => {
      const v = answers[q.id];
      if (![0, 50, 100].includes(v)) throw new Error(`Missing or invalid answer for ${q.id}`);
      if (v < 100) flags.push(`${p.name}: ${q.flag}${v === 50 ? " (unverified)" : ""}`);
      return v;
    });
    const ps = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
    pillarScores[p.id] = ps; total += (ps * p.weight) / 100;
  }
  let score = Math.round(total); let capped: string | null = null;
  // Cap rules: a weak foundation limits the headline rating regardless of other strengths.
  if (pillarScores.additionality < 40 && score > 67) { score = 67; capped = "Capped at BB: additionality below 40"; }
  if (pillarScores.permanence < 30 && score > 67) { score = 67; capped = "Capped at BB: permanence below 30"; }
  return { score, rating: ratingFor(score), pillarScores, flags, capped };
}

export function templateRationale(name: string, r: Result): string {
  const sorted = PILLARS.map((p) => ({ n: p.name, s: r.pillarScores[p.id] })).sort((a, b) => b.s - a.s);
  const best = sorted[0], worst = sorted[sorted.length - 1];
  const tier = r.score >= 76 ? "high quality" : r.score >= 58 ? "moderate quality with identifiable gaps" : "material quality concerns";
  return `${name} scores ${r.score}/100 (${r.rating}), indicating ${tier}. The strongest pillar is ${best.n} (${best.s}); the weakest is ${worst.n} (${worst.s}). ` +
    (r.capped ? `${r.capped}. ` : "") + (r.flags.length ? `${r.flags.length} evidence flag${r.flags.length > 1 ? "s" : ""} remain open; resolving the ${worst.n.toLowerCase()} items would move the rating most.` : "No open evidence flags.");
}
