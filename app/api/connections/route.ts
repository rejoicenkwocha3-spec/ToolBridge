import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/server";
import { encrypt } from "@/lib/crypto";
import { findApp } from "@/lib/catalog";
import { getPlan } from "@/lib/runner";

export const dynamic = "force-dynamic";
const LIMITS: Record<string, number> = { free: 2, starter: 10 };

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const { appId, label, secret } = await req.json().catch(() => ({}));
  const app = findApp(appId);
  if (!app || !app.live || app.auth === "none") return NextResponse.json({ error: "This app cannot be connected yet" }, { status: 400 });
  if (typeof secret !== "string" || secret.length < 8 || secret.length > 2000) return NextResponse.json({ error: "A valid credential is required" }, { status: 400 });
  if (app.id === "slack" && !secret.startsWith("https://hooks.slack.com/")) return NextResponse.json({ error: "Enter a https://hooks.slack.com/… webhook URL" }, { status: 400 });
  const db = createAdminClient();
  const plan = await getPlan(user.id);
  const limit = LIMITS[plan.id];
  if (limit) {
    const { count } = await db.from("connections").select("id", { count: "exact", head: true }).eq("user_id", user.id);
    if ((count ?? 0) >= limit) return NextResponse.json({ error: `Your ${plan.name} plan allows ${limit} connected accounts. Upgrade to add more.` }, { status: 403 });
  }
  const { error } = await db.from("connections").insert({ user_id: user.id, app_id: app.id, label: String(label || "Default").slice(0, 60), secret_enc: encrypt(secret) });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
