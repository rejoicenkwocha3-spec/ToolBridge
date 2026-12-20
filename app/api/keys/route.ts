import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/server";
import { newApiKey, sha256 } from "@/lib/crypto";
import { getPlan } from "@/lib/runner";

export const dynamic = "force-dynamic";
const LIMITS: Record<string, number> = { free: 1, starter: 5, growth: 25 };

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const { name } = await req.json().catch(() => ({}));
  const db = createAdminClient();
  const plan = await getPlan(user.id);
  const limit = LIMITS[plan.id];
  if (limit) {
    const { count } = await db.from("api_keys").select("id", { count: "exact", head: true }).eq("user_id", user.id).is("revoked_at", null);
    if ((count ?? 0) >= limit) return NextResponse.json({ error: `Your ${plan.name} plan allows ${limit} active API key(s).` }, { status: 403 });
  }
  const key = newApiKey();
  const { error } = await db.from("api_keys").insert({ user_id: user.id, name: String(name || "My client").slice(0, 60), key_prefix: key.slice(0, 10), key_hash: sha256(key) });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ key }); // shown once
}
