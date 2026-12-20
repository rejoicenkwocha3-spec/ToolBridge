import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
const schema = z.object({ name: z.string().min(1).max(100), email: z.string().email().max(200), topic: z.string().max(60).optional(), message: z.string().min(5).max(5000) });
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Please complete all fields with a valid email." }, { status: 400 });
  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert(parsed.data);
  if (error) return NextResponse.json({ error: "Could not send your message. Please try again." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
