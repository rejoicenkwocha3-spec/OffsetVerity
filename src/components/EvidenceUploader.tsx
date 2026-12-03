"use client";
import { useState } from "react";
import { Paperclip, Trash2 } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";
type F = { id: number; name: string; path: string; size: number | null };
const MAX = 10 * 1024 * 1024; const OK = /\.(pdf|png|jpe?g|docx?|xlsx?|csv|txt)$/i;
export function EvidenceUploader({ assessmentId, userId, initial }: { assessmentId: number; userId: string; initial: F[] }) {
  const [files, setFiles] = useState(initial); const [err, setErr] = useState<string | null>(null); const [busy, setBusy] = useState(false);
  const sb = supabaseBrowser();
  async function up(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; setErr(null);
    if (f.size > MAX) return setErr("File is larger than 10 MB."); if (!OK.test(f.name)) return setErr("Allowed types: PDF, images, Word, Excel, CSV, TXT.");
    setBusy(true);
    const path = `${userId}/${assessmentId}/${Date.now()}-${f.name.replace(/[^\w.\-]+/g, "_")}`;
    const { error } = await sb.storage.from("ov-evidence").upload(path, f, { contentType: f.type || undefined });
    if (error) { setBusy(false); return setErr(/not found|bucket/i.test(error.message) ? "Storage bucket is not installed yet. Run the SQL migration." : error.message); }
    const { data, error: e2 } = await sb.from("ov_evidence_files").insert({ user_id: userId, assessment_id: assessmentId, path, name: f.name, size: f.size }).select("id,name,path,size").single();
    setBusy(false); if (e2) return setErr(e2.message); setFiles([data as F, ...files]);
  }
  async function open(f: F) { const { data } = await sb.storage.from("ov-evidence").createSignedUrl(f.path, 60); if (data?.signedUrl) window.open(data.signedUrl, "_blank", "noopener"); }
  async function del(f: F) { await sb.storage.from("ov-evidence").remove([f.path]); await sb.from("ov_evidence_files").delete().eq("id", f.id); setFiles(files.filter((x) => x.id !== f.id)); }
  return (
    <div>
      <label className="btn-outline cursor-pointer !py-2.5 text-base"><Paperclip size={16} />{busy ? "Uploading…" : "Attach a file"}<input type="file" className="sr-only" onChange={up} disabled={busy} /></label>
      <p className="mt-2 text-xs text-ink-mute">PDF, images, Word, Excel, CSV or TXT · up to 10 MB · private to you.</p>
      {err && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
      <ul className="mt-4 divide-y divide-forest/10">{files.map((f) => <li key={f.id} className="flex items-center justify-between gap-3 py-2.5 text-sm"><button onClick={() => open(f)} className="truncate text-left underline">{f.name}</button><button aria-label={`Delete ${f.name}`} onClick={() => del(f)} className="text-ink-mute hover:text-red-700"><Trash2 size={16} /></button></li>)}</ul>
      {!files.length && <p className="mt-3 text-sm text-ink-soft">No evidence attached yet.</p>}
    </div>
  );
}
