import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
const schema = z.object({ name: z.string().trim().min(2).max(120), email: z.string().trim().email().max(200), company: z.string().trim().max(160).optional(), topic: z.string().trim().max(60), message: z.string().trim().min(10).max(4000) });
export async function POST(req: Request) {
  const p = schema.safeParse(await req.json().catch(() => ({})));
  if (!p.success) return NextResponse.json({ message: "Please complete all required fields (message needs at least 10 characters)." }, { status: 400 });
  const sb = await supabaseServer();
  const { error } = await sb.from("ov_contact_messages").insert(p.data);
  if (error) { console.error("contact", error.message); return NextResponse.json({ message: "We couldn't send your message right now. Please try again later." }, { status: 503 }); }
  return NextResponse.json({ message: "Thanks. Your message has been sent and we'll reply by email." });
}
