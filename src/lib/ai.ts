import "server-only";
import { z } from "zod";
import type { Result } from "./rating";
import { PILLARS } from "./rating";

const out = z.object({ rationale: z.string().min(40).max(1400) });

/** Drafts the narrative next to a rating with Gemini. The score is never produced or changed by AI. Returns null if unavailable. */
export async function aiRationale(name: string, meta: { type?: string; country?: string }, r: Result): Promise<string | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const facts = PILLARS.map((p) => `${p.name}: ${r.pillarScores[p.id]}/100`).join("; ");
  const prompt = `You are a carbon credit analyst. Write a concise, neutral 3-4 sentence rationale for the rating below. Use ONLY the facts given; do not invent data, prices or sources. Do not change or reinterpret the score.\n\nProject: ${name}\nType: ${meta.type ?? "n/a"}\nCountry: ${meta.country ?? "n/a"}\nRating: ${r.rating} (score ${r.score}/100)\nPillars: ${facts}\nCap applied: ${r.capped ?? "none"}\nOpen flags: ${r.flags.join(" | ") || "none"}\n\nReturn JSON: {"rationale": string}`;
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 12000);
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.3, maxOutputTokens: 400 } }),
    });
    clearTimeout(t);
    if (!res.ok) return null;
    const j = await res.json();
    const txt = j?.candidates?.[0]?.content?.parts?.[0]?.text;
    const parsed = out.safeParse(JSON.parse(txt));
    return parsed.success ? parsed.data.rationale : null;
  } catch { return null; }
}
