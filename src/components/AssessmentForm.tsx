"use client";
import { useActionState } from "react";
import Link from "next/link";
import { createAssessment, type FormState } from "@/app/app/actions";
import { PILLARS, NOTCHES } from "@/lib/rating";
import { Panel } from "./appui";

export function AssessmentForm({ defaults, disabled }: { defaults: Record<string, string>; disabled: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(createAssessment, null);
  return (
    <form action={action} className="space-y-6">
      <Panel title="Project">
        <input type="hidden" name="project_id" defaultValue={defaults.project_id} />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2"><label className="label" htmlFor="project_name">Project name</label><input id="project_name" name="project_name" required defaultValue={defaults.name} className="field" /></div>
          <div><label className="label" htmlFor="project_type">Project type</label><input id="project_type" name="project_type" defaultValue={defaults.type} className="field" placeholder="e.g. Forestry (ARR)" /></div>
          <div><label className="label" htmlFor="country">Country</label><input id="country" name="country" defaultValue={defaults.country} className="field" /></div>
          <div><label className="label" htmlFor="registry">Registry</label><input id="registry" name="registry" defaultValue={defaults.registry} className="field" /></div>
          <div><label className="label" htmlFor="stage">Stage</label><select id="stage" name="stage" defaultValue={defaults.stage || "issued"} className="field"><option value="issued">Issuing credits</option><option value="pre_issuance">Pre-issuance</option></select></div>
        </div>
      </Panel>
      {PILLARS.map((p) => (
        <Panel key={p.id} title={`${p.name} · weight ${p.weight}%`}>
          <p className="-mt-2 mb-4 text-sm text-ink-soft">{p.blurb}</p>
          <div className="space-y-5">{p.questions.map((q) => (
            <fieldset key={q.id}><legend className="mb-2 text-[16px]">{q.text}</legend>
              <div className="flex flex-wrap gap-2">{q.options.map((o) => (
                <label key={o.value} className="cursor-pointer"><input type="radio" name={q.id} value={o.value} required className="peer sr-only" /><span className="inline-block rounded-pill border border-forest/20 px-4 py-2 text-sm transition peer-checked:border-forest peer-checked:bg-forest peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-lime">{o.label}</span></label>))}</div></fieldset>))}</div>
        </Panel>))}
      <p className="text-sm text-ink-mute">Scale: {NOTCHES.map((n) => `${n.r} ≥ ${n.min}`).join(" · ")}. Caps: additionality below 40 caps the rating at BB; permanence below 30 caps it at BB.</p>
      {state?.error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{state.error} {/upgrade|limit/i.test(state.error) && <Link className="underline" href="/app/billing">Open billing</Link>}</p>}
      <button disabled={pending || disabled} className="btn-lime disabled:opacity-50">{pending ? "Scoring…" : disabled ? "Monthly limit reached" : "Calculate rating"}</button>
    </form>
  );
}
