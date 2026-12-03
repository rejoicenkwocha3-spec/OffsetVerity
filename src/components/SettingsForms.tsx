"use client";
import { useActionState } from "react";
import { updateProfile, changePassword, type FormState } from "@/app/app/actions";
import { Panel } from "./appui";
const Msg = ({ s }: { s: FormState }) => s ? <p role={s.error ? "alert" : "status"} className={`rounded-xl px-4 py-3 text-sm ${s.error ? "bg-red-50 text-red-700" : "bg-lime-100"}`}>{s.error ?? s.ok}</p> : null;
export function SettingsForms({ p, email }: { p: { full_name: string; company: string; role: string }; email: string }) {
  const [a, fa, pa] = useActionState<FormState, FormData>(updateProfile, null); const [b, fb, pb] = useActionState<FormState, FormData>(changePassword, null);
  return (<div className="grid gap-6 lg:grid-cols-2">
    <Panel title="Profile"><form action={fa} className="space-y-4"><div><label className="label">Email</label><input className="field bg-cream-2" value={email} disabled /></div>
      <div><label className="label" htmlFor="full_name">Full name</label><input id="full_name" name="full_name" defaultValue={p.full_name} className="field" /></div>
      <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" defaultValue={p.company} className="field" /></div>
      <div><label className="label" htmlFor="role">Role</label><select id="role" name="role" defaultValue={p.role || "buyer"} className="field"><option value="buyer">Buyer / offtaker</option><option value="investor">Investor</option><option value="developer">Project developer</option><option value="policy">Policy maker / registry</option><option value="producer">Commodity producer</option></select></div>
      <Msg s={a} /><button disabled={pa} className="btn-dark">{pa ? "Saving…" : "Save profile"}</button></form></Panel>
    <Panel title="Change password"><form action={fb} className="space-y-4"><div><label className="label" htmlFor="pw">New password</label><input id="pw" name="password" type="password" minLength={8} autoComplete="new-password" className="field" required /></div>
      <div><label className="label" htmlFor="pw2">Confirm password</label><input id="pw2" name="confirm" type="password" autoComplete="new-password" className="field" required /></div><Msg s={b} /><button disabled={pb} className="btn-dark">{pb ? "Updating…" : "Update password"}</button></form></Panel></div>);
}
