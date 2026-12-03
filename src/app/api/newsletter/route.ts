import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
export async function POST(req: Request) {
  const p = z.object({ email: z.string().trim().email().max(200) }).safeParse(await req.json().catch(() => ({})));
  if (!p.success) return NextResponse.json({ message: "Enter a valid email address." }, { status: 400 });
  const sb = await supabaseServer();
  const { error } = await sb.from("ov_newsletter_subscribers").insert({ email: p.data.email.toLowerCase() });
  if (error && error.code !== "23505") {
    console.error("newsletter", error.message);
    return NextResponse.json({ message: "We couldn't save your subscription yet. Please try again later." }, { status: 503 });
  }
  return NextResponse.json({ message: "You're subscribed. Thank you!" });
}
