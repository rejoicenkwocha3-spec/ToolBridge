import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export async function POST() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  await supabase.from("notifications").update({ read: true }).eq("user_id", data.user.id).eq("read", false);
  return NextResponse.json({ ok: true });
}
