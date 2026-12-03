import { computeRating, PILLARS, ratingFor } from "../src/lib/rating";
const all = (v: number) => Object.fromEntries(PILLARS.flatMap((p) => p.questions.map((q) => [q.id, v])));
const eq = (a: unknown, b: unknown, m: string) => { if (JSON.stringify(a) !== JSON.stringify(b)) { console.log("FAIL", m, a, b); process.exit(1); } console.log("ok  ", m); };
eq(computeRating(all(100)).rating, "AAA", "all yes -> AAA");  eq(computeRating(all(100)).score, 100, "score 100");
eq(computeRating(all(0)).rating, "D", "all no -> D");        eq(computeRating(all(50)).score, 50, "all partial -> 50 (B)"); eq(computeRating(all(50)).rating, "B", "50 -> B");
eq(computeRating(all(100)), computeRating(all(100)), "deterministic");
const weakAdd = { ...all(100), a1: 0, a2: 0, a3: 0 }; const r = computeRating(weakAdd); eq([r.score, r.rating, !!r.capped], [67, "BB", true], "additionality cap -> BB (67)");
const weakPerm = { ...all(100), p1: 0, p2: 0, p3: 0 }; const r2 = computeRating(weakPerm); eq([r2.score <= 67, r2.rating, !!r2.capped], [true, "BB", true], "permanence cap applies");
eq(computeRating(all(100)).flags.length, 0, "no flags when all evidenced"); eq(computeRating(all(0)).flags.length, 16, "16 flags when none evidenced");
eq([ratingFor(92), ratingFor(91), ratingFor(18), ratingFor(17)], ["AAA", "AA", "C", "D"], "notch boundaries");
try { computeRating({}); console.log("FAIL missing answers accepted"); process.exit(1); } catch { console.log("ok   rejects missing answers"); }
try { computeRating({ ...all(100), a1: 73 }); console.log("FAIL invalid accepted"); process.exit(1); } catch { console.log("ok   rejects invalid values"); }
