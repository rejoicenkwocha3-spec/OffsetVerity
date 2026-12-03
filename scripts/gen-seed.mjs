// Generates src/lib/seed.json (app fallback) and supabase/seed.sql from one deterministic source.
// ALL DATA IS ILLUSTRATIVE SAMPLE DATA, not real market data.
import { writeFileSync } from "node:fs";
let s = 20260101; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const types = ["Forestry (ARR)", "Forestry (REDD+)", "Improved cookstoves", "Renewable energy", "Biochar", "Landfill methane", "Regenerative agriculture", "Blue carbon"];
const countries = [["BR","Brazil"],["ID","Indonesia"],["KE","Kenya"],["IN","India"],["PE","Peru"],["CO","Colombia"],["GH","Ghana"],["VN","Vietnam"],["MX","Mexico"],["TZ","Tanzania"],["CN","China"],["US","United States"],["ZM","Zambia"],["KH","Cambodia"],["NG","Nigeria"],["CL","Chile"],["PH","Philippines"],["MZ","Mozambique"],["TH","Thailand"],["CR","Costa Rica"],["ET","Ethiopia"],["PG","Papua New Guinea"],["GA","Gabon"],["JP","Japan"]];
const registries = ["Registry A", "Registry B", "Registry C", "Registry D"];
const adj = ["Highland", "Riverbank", "Coastal", "Savanna", "Lowland", "Mountain", "Delta", "Valley", "Northern", "Southern", "Eastern", "Western", "Central", "Island"];
const noun = { "Forestry (ARR)": "Afforestation Programme", "Forestry (REDD+)": "Forest Conservation Project", "Improved cookstoves": "Clean Cookstove Programme", "Renewable energy": "Wind & Solar Portfolio", Biochar: "Biochar Production Project", "Landfill methane": "Landfill Gas Capture Project", "Regenerative agriculture": "Regenerative Cropland Programme", "Blue carbon": "Mangrove Restoration Project" };
const notch = ["AAA","AA","A","BBB","BB","B","CCC","CC","C","D"];
const projects = Array.from({ length: 64 }, (_, i) => {
  const type = types[i % types.length]; const [cc, cn] = countries[(i * 7 + Math.floor(rnd() * 5)) % countries.length];
  const early = rnd() < 0.3; const score = Math.round(30 + rnd() * 62);
  const rating = notch[score >= 92 ? 0 : score >= 84 ? 1 : score >= 76 ? 2 : score >= 68 ? 3 : score >= 58 ? 4 : score >= 48 ? 5 : score >= 38 ? 6 : score >= 28 ? 7 : score >= 18 ? 8 : 9];
  const base = { "Forestry (ARR)": 14, "Forestry (REDD+)": 7, "Improved cookstoves": 5, "Renewable energy": 2.5, Biochar: 140, "Landfill methane": 6, "Regenerative agriculture": 18, "Blue carbon": 22 }[type];
  return { id: i + 1, name: `${pick(adj)} ${noun[type]}, ${cn}`, registry: pick(registries), registry_id: String(1000 + Math.floor(rnd() * 8000)), country_code: cc, country: cn, project_type: type, vintage: 2019 + Math.floor(rnd() * 8), volume_kt: Math.round(40 + rnd() * 2400), status: early ? "early_stage" : "rated", rating, score, price_usd: +(base * (0.6 + score / 100) * (0.9 + rnd() * 0.3)).toFixed(2), summary: `Illustrative sample ${type.toLowerCase()} project in ${cn}.` };
});
const factorsOf = () => ({ regulatory: 1 + Math.floor(rnd() * 10), registry: 1 + Math.floor(rnd() * 10), authorisation: 1 + Math.floor(rnd() * 10), stability: 1 + Math.floor(rnd() * 10), ca_readiness: 1 + Math.floor(rnd() * 10) });
const country_profiles = countries.map(([code, name]) => { const f = factorsOf(); const risk = Math.max(1, Math.min(10, Math.round(Object.values(f).reduce((a, b) => a + b, 0) / 5))); return { code, name, risk_index: risk, factors: f, authorisation: pick(["Authorised", "In progress", "Not yet established"]), ca_ready: rnd() > 0.5 }; });
const tiers = ["High", "Mid", "Low"]; const series = []; const start = new Date(Date.UTC(2024, 0, 1));
for (let m = 0; m < 36; m++) { const d = new Date(start); d.setUTCMonth(start.getUTCMonth() + m); const month = d.toISOString().slice(0, 10);
  for (const t of types.slice(0, 5)) for (const tier of tiers) { const base = { "Forestry (ARR)": 14, "Forestry (REDD+)": 7, "Improved cookstoves": 5, "Renewable energy": 2.5, Biochar: 140 }[t]; const mult = { High: 1.35 + m * 0.006, Mid: 1, Low: 0.7 - m * 0.003 }[tier];
    series.push({ month, project_type: t, tier, price_usd: +(base * mult * (1 + Math.sin(m / 4) * 0.05 + (rnd() - 0.5) * 0.04)).toFixed(2), issuance_kt: Math.round(900 + rnd() * 400 + m * 8), retirements_kt: Math.round(700 + rnd() * 350 + m * 9) }); } }
const commentary = [
  ["2026-12-02", ["Brazil", "Registry"], "Registry opens consultation on updated forestry methodology", "A tighter buffer requirement would lower the quantity of credits issued per project."],
  ["2026-11-28", ["Article 6", "Policy"], "Two host countries publish authorisation procedures for 2027", "Clearer procedures reduce authorisation risk for units due in the next compliance window."],
  ["2026-11-24", ["CORSIA", "Cookstove"], "First Phase 1 eligible units retired by an airline", "A milestone for demand visibility; watch the retirement rate by category."],
  ["2026-11-18", ["Pricing", "Biochar"], "Removal credit prices hold as supply additions slow", "Delivery risk, not demand, is now the main driver of the premium."],
  ["2026-11-10", ["Ratings", "Methodology"], "Why a thin buffer pool can sink an otherwise strong forestry project", "Permanence is the pillar most often responsible for a downgrade."],
  ["2026-11-03", ["Commodities", "EAC"], "Temporal matching rules tighten for certificate claims", "Buyers relying on annual matching should model the impact on claims."],
  ["2026-10-27", ["Japan", "Chile"], "Bilateral agreement refresh widens credit pipeline", "Few projects have been listed so far; the pipeline remains the constraint."],
  ["2026-10-19", ["Policy", "Gabon"], "National carbon law update reshapes authorisation", "Watch how benefit-sharing rules affect project economics."],
].map(([date, tags, title, take], i) => ({ id: i + 1, date, tags, title, take }));
writeFileSync("src/lib/seed.json", JSON.stringify({ projects, country_profiles, series, commentary }));
const q = (v) => v === null ? "null" : typeof v === "number" ? v : typeof v === "boolean" ? v : `'${String(v).replace(/'/g, "''")}'`;
const j = (v) => `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
let sql = "-- ILLUSTRATIVE SAMPLE DATA (generated by scripts/gen-seed.mjs). Replace with licensed data for production.\n";
sql += "-- Non-destructive: upserts reference rows; never touches user data (assessments, watchlist...).\n";
sql += "delete from ov_price_series; delete from ov_commentary;\n";
sql += "insert into ov_projects (id,name,registry,registry_id,country_code,country,project_type,vintage,volume_kt,status,rating,score,price_usd,summary) values\n" + projects.map((p) => `(${[p.id, q(p.name), q(p.registry), q(p.registry_id), q(p.country_code), q(p.country), q(p.project_type), p.vintage, p.volume_kt, q(p.status), q(p.rating), p.score, p.price_usd, q(p.summary)].join(",")})`).join(",\n") + "\non conflict (id) do update set name=excluded.name, registry=excluded.registry, registry_id=excluded.registry_id, country_code=excluded.country_code, country=excluded.country, project_type=excluded.project_type, vintage=excluded.vintage, volume_kt=excluded.volume_kt, status=excluded.status, rating=excluded.rating, score=excluded.score, price_usd=excluded.price_usd, summary=excluded.summary;\n";
sql += "select setval(pg_get_serial_sequence('ov_projects','id'), (select max(id) from ov_projects));\n";
sql += "insert into ov_country_profiles (code,name,risk_index,factors,authorisation,ca_ready) values\n" + country_profiles.map((c) => `(${[q(c.code), q(c.name), c.risk_index, j(c.factors), q(c.authorisation), c.ca_ready].join(",")})`).join(",\n") + "\non conflict (code) do update set name=excluded.name, risk_index=excluded.risk_index, factors=excluded.factors, authorisation=excluded.authorisation, ca_ready=excluded.ca_ready;\n";
sql += "insert into ov_price_series (month,project_type,tier,price_usd,issuance_kt,retirements_kt) values\n" + series.map((r) => `(${[q(r.month), q(r.project_type), q(r.tier), r.price_usd, r.issuance_kt, r.retirements_kt].join(",")})`).join(",\n") + ";\n";
sql += "insert into ov_commentary (published_on,tags,title,take) values\n" + commentary.map((c) => `(${[q(c.date), `array[${c.tags.map(q).join(",")}]`, q(c.title), q(c.take)].join(",")})`).join(",\n") + ";\n";
writeFileSync("supabase/seed.sql", sql);
console.log("projects", projects.length, "countries", country_profiles.length, "series", series.length);
