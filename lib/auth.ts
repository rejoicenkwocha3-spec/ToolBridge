import { createClient, createAdminClient } from "@/lib/supabase/server";
import { sha256 } from "@/lib/crypto";

export async function getSessionUser() {
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    return data.user;
  } catch { return null; }
}

export async function userFromApiKey(req: Request) {
  const h = req.headers.get("authorization") || "";
  const key = h.toLowerCase().startsWith("bearer ") ? h.slice(7).trim() : req.headers.get("x-api-key");
  if (!key) return null;
  const db = createAdminClient();
  const { data } = await db.from("api_keys").select("id,user_id,revoked_at").eq("key_hash", sha256(key)).maybeSingle();
  if (!data || data.revoked_at) return null;
  await db.from("api_keys").update({ last_used_at: new Date().toISOString() }).eq("id", data.id);
  return { id: data.user_id as string, keyId: data.id as string };
}
