import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/server";
import { runAction } from "@/lib/runner";

export const dynamic = "force-dynamic";
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const { id } = await ctx.params;
  const { decision } = await req.json().catch(() => ({}));
  if (decision !== "approve" && decision !== "reject") return NextResponse.json({ error: "decision must be approve or reject" }, { status: 400 });
  const db = createAdminClient();
  const { data: ap } = await db.from("approvals").select("*").eq("id", id).eq("user_id", user.id).maybeSingle();
  if (!ap) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (ap.status !== "pending") return NextResponse.json({ error: `Already ${ap.status}` }, { status: 409 });
  const now = new Date().toISOString();
  if (decision === "reject") {
    await db.from("approvals").update({ status: "rejected", decided_at: now }).eq("id", id);
    await db.from("activity_log").insert({ user_id: user.id, source: ap.source, action_slug: ap.action_slug, status: "rejected", input_summary: JSON.stringify(ap.args).slice(0, 300), credits: 0 });
    return NextResponse.json({ status: "rejected" });
  }
  await db.from("approvals").update({ status: "approved", decided_at: now }).eq("id", id);
  const r = await runAction({ userId: user.id, slug: ap.action_slug, args: ap.args, source: ap.source, approved: true });
  await db.from("approvals").update({ status: r.status === "success" ? "executed" : "failed", result: r as unknown as object }).eq("id", id);
  return NextResponse.json(r);
}
