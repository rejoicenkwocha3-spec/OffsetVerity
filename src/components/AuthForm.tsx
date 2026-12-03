"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense, type FormEvent } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Arrow } from "./ui";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy: Record<Mode, { title: string; sub: string; cta: string }> = {
  login: { title: "Welcome back", sub: "Sign in to your OffsetVerity workspace.", cta: "Sign in" },
  signup: { title: "Get free access", sub: "Create your account and start rating, screening and tracking carbon credits.", cta: "Create account" },
  forgot: { title: "Reset your password", sub: "Enter your email and we'll send you a secure reset link.", cta: "Send reset link" },
  reset: { title: "Choose a new password", sub: "Use at least 8 characters.", cta: "Update password" },
};

function Form({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") && params.get("next")!.startsWith("/app") ? params.get("next")! : "/app";
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  const c = copy[mode];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null); setOk(null);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") || "").trim();
    const password = String(f.get("password") || "");
    if (mode !== "reset" && !/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address.");
    if ((mode === "signup" || mode === "reset") && password.length < 8) return setErr("Password must be at least 8 characters.");
    if (mode === "reset" && password !== String(f.get("confirm") || "")) return setErr("Passwords do not match.");
    setBusy(true);
    const sb = supabaseBrowser();
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({
          email, password,
          options: {
            data: { full_name: String(f.get("name") || ""), company: String(f.get("company") || ""), role: String(f.get("role") || "") },
            emailRedirectTo: `${location.origin}/auth/callback?next=/app`,
          },
        });
        if (error) throw error;
        if (data.session) { router.replace("/app"); router.refresh(); }
        else setOk("Check your inbox to confirm your email, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setOk("If an account exists for that email, a reset link is on its way.");
      } else {
        const { error } = await sb.auth.updateUser({ password });
        if (error) throw error;
        setOk("Password updated. Redirecting…");
        setTimeout(() => { router.replace("/app"); router.refresh(); }, 900);
      }
    } catch (ex: unknown) {
      setErr(ex instanceof Error ? ex.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4" noValidate>
      {mode === "signup" && (
        <>
          <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" className="field" autoComplete="name" required /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" className="field" autoComplete="organization" /></div>
            <div><label className="label" htmlFor="role">I am a…</label>
              <select id="role" name="role" className="field" defaultValue="buyer">
                <option value="buyer">Buyer / offtaker</option><option value="investor">Investor</option>
                <option value="developer">Project developer</option><option value="policy">Policy maker / registry</option><option value="producer">Commodity producer</option>
              </select></div>
          </div>
        </>
      )}
      {mode !== "reset" && (
        <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" className="field" autoComplete="email" required /></div>
      )}
      {mode !== "forgot" && (
        <div>
          <div className="flex items-center justify-between"><label className="label" htmlFor="password">{mode === "reset" ? "New password" : "Password"}</label>
            {mode === "login" && <Link href="/forgot-password" className="mb-1.5 text-sm underline">Forgot password?</Link>}</div>
          <input id="password" name="password" type="password" className="field" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "login" ? undefined : 8} />
        </div>
      )}
      {mode === "reset" && <div><label className="label" htmlFor="confirm">Confirm password</label><input id="confirm" name="confirm" type="password" className="field" autoComplete="new-password" required /></div>}
      {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{err}</p>}
      {ok && <p role="status" className="rounded-xl bg-lime-100 px-4 py-3 text-sm text-forest">{ok}</p>}
      <button disabled={busy} className="btn-lime w-full disabled:opacity-60" type="submit">{busy ? "Please wait…" : c.cta}{!busy && <Arrow />}</button>
      <p className="pt-2 text-center text-sm text-ink-soft">
        {mode === "login" && <>New to OffsetVerity? <Link className="font-medium text-forest underline" href="/signup">Get free access</Link></>}
        {mode === "signup" && <>Already have an account? <Link className="font-medium text-forest underline" href="/login">Sign in</Link></>}
        {(mode === "forgot" || mode === "reset") && <Link className="font-medium text-forest underline" href="/login">Back to sign in</Link>}
      </p>
    </form>
  );
}

export function AuthCard({ mode }: { mode: Mode }) {
  const c = copy[mode];
  return (
    <div className="w-full max-w-[520px] rounded-xl2 border border-forest/10 bg-white p-8 shadow-card sm:p-10">
      <h1 className="text-[34px] leading-tight tracking-[-0.02em] sm:text-[40px]">{c.title}</h1>
      <p className="mt-2 text-ink-soft">{c.sub}</p>
      <Suspense><Form mode={mode} /></Suspense>
    </div>
  );
}
