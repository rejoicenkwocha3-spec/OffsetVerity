"use client";
import { useState } from "react";
import { Arrow } from "./ui";
export function Newsletter() {
  const [s, setS] = useState<{ ok: boolean; msg: string } | null>(null);
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setS(null);
    const email = String(new FormData(e.currentTarget).get("email") || "");
    try {
      const r = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const j = await r.json(); setS({ ok: r.ok, msg: j.message });
      if (r.ok) (e.target as HTMLFormElement).reset();
    } catch { setS({ ok: false, msg: "Network error. Please try again." }); }
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row" noValidate>
      <label className="sr-only" htmlFor="nl-email">Email</label>
      <input id="nl-email" name="email" type="email" required placeholder="you@company.com" className="field flex-1 !rounded-pill !px-6 !py-4" />
      <button disabled={busy} className="btn-lime disabled:opacity-60">{busy ? "Joining…" : "Subscribe"}<Arrow /></button>
      {s && <p role="status" className={`basis-full text-sm ${s.ok ? "text-forest" : "text-red-700"}`}>{s.msg}</p>}
    </form>
  );
}
