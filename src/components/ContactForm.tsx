"use client";
import { useState } from "react";
import { Arrow } from "./ui";
export function ContactForm() {
  const [s, setS] = useState<{ ok: boolean; msg: string } | null>(null); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setS(null); const form = e.currentTarget; const body = Object.fromEntries(new FormData(form));
    try { const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json(); setS({ ok: r.ok, msg: j.message }); if (r.ok) form.reset(); }
    catch { setS({ ok: false, msg: "Network error. Please try again." }); } setBusy(false);
  }
  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl2 border border-forest/10 bg-white p-8 shadow-card">
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="c-name">Name</label><input id="c-name" name="name" required className="field" /></div><div><label className="label" htmlFor="c-email">Work email</label><input id="c-email" name="email" type="email" required className="field" /></div></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="c-co">Company</label><input id="c-co" name="company" className="field" /></div>
        <div><label className="label" htmlFor="c-topic">Topic</label><select id="c-topic" name="topic" className="field"><option>General question</option><option>Partnership</option><option>Press &amp; media</option><option>Billing &amp; plans</option><option>Support</option></select></div></div>
      <div><label className="label" htmlFor="c-msg">Message</label><textarea id="c-msg" name="message" required minLength={10} rows={6} className="field" /></div>
      {s && <p role="status" className={`rounded-xl px-4 py-3 text-sm ${s.ok ? "bg-lime-100" : "bg-red-50 text-red-700"}`}>{s.msg}</p>}
      <button disabled={busy} className="btn-lime disabled:opacity-60">{busy ? "Sending…" : "Send message"}<Arrow /></button>
    </form>
  );
}
