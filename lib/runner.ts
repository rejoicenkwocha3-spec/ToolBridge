import { createAdminClient } from "@/lib/supabase/server";
import { decrypt } from "@/lib/crypto";
import { defaultRule, findAction, findApp } from "@/lib/catalog";
import { executors } from "@/lib/executors";
import { planById } from "@/lib/plans";

export type RunResult =
  | { status: "success"; result: unknown; credits: number }
  | { status: "blocked"; error: string }
  | { status: "pending_approval"; approvalId: string; message: string }
  | { status: "error"; error: string };

const monthStart = () => { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString(); };
const clip = (v: unknown, n = 300) => { const s = typeof v === "string" ? v : JSON.stringify(v); return s.length > n ? s.slice(0, n) + "…" : s; };

export async function getPlan(userId: string) {
  const db = createAdminClient();
  const { data } = await db.from("subscriptions").select("plan").eq("user_id", userId).eq("status", "active").order("created_at", { ascending: false }).limit(1).maybeSingle();
  return planById(data?.plan);
}
export async function creditsUsed(userId: string) {
  const db = createAdminClient();
  const { data } = await db.from("activity_log").select("credits").eq("user_id", userId).gte("created_at", monthStart());
  return (data ?? []).reduce((s, r) => s + (r.credits ?? 0), 0);
}
async function log(userId: string, source: string, slug: string, appId: string | undefined, status: string, input: unknown, output: unknown, error: string | null, credits: number) {
  const db = createAdminClient();
  await db.from("activity_log").insert({ user_id: userId, source, action_slug: slug, app_id: appId, status, input_summary: clip(input), output_summary: output === undefined ? null : clip(output), error, credits });
}

export async function runAction(o: { userId: string; slug: string; args: unknown; source: string; approved?: boolean }): Promise<RunResult> {
  const db = createAdminClient();
  const action = findAction(o.slug);
  if (!action) return { status: "error", error: `Unknown action ${o.slug}` };
  const parsed = action.schema.safeParse(o.args ?? {});
  if (!parsed.success) return { status: "error", error: "Invalid arguments: " + parsed.error.issues.map((i) => `${i.path.join(".") || "input"}: ${i.message}`).join("; ") };

  // Policy
  if (!o.approved) {
    const { data: p } = await db.from("permissions").select("rule").eq("user_id", o.userId).eq("action_slug", o.slug).maybeSingle();
    const rule = (p?.rule as "allow" | "ask" | "block" | undefined) ?? defaultRule(action.risk);
    if (rule === "block") {
      await log(o.userId, o.source, o.slug, action.app, "blocked", parsed.data, undefined, "Blocked by your permission rules", 0);
      return { status: "blocked", error: `${action.name} is blocked by your permission rules.` };
    }
    if (rule === "ask") {
      const { data: ap, error } = await db.from("approvals").insert({ user_id: o.userId, action_slug: o.slug, args: parsed.data, source: o.source }).select("id").single();
      if (error || !ap) return { status: "error", error: "Could not create approval request" };
      await db.from("notifications").insert({ user_id: o.userId, title: "Approval needed", body: `${action.name} is waiting for your approval.` });
      await log(o.userId, o.source, o.slug, action.app, "pending_approval", parsed.data, undefined, null, 0);
      return { status: "pending_approval", approvalId: ap.id, message: "This action needs your approval. Open the Approvals page in the ToolBridge dashboard." };
    }
  }

  // Credits
  const [plan, used] = await Promise.all([getPlan(o.userId), creditsUsed(o.userId)]);
  if (used + action.credits > plan.credits) {
    await log(o.userId, o.source, o.slug, action.app, "error", parsed.data, undefined, "Monthly credit limit reached", 0);
    return { status: "error", error: `Monthly credit limit reached (${plan.credits}). Upgrade your plan to continue.` };
  }

  // Credential
  let credential: string | undefined;
  const app = findApp(action.app);
  if (app && app.auth !== "none") {
    const { data: c } = await db.from("connections").select("secret_enc").eq("user_id", o.userId).eq("app_id", app.id).order("created_at").limit(1).maybeSingle();
    if (!c?.secret_enc) {
      await log(o.userId, o.source, o.slug, action.app, "error", parsed.data, undefined, `No ${app.name} account connected`, 0);
      return { status: "error", error: `Connect a ${app.name} account first (Dashboard → Connections).` };
    }
    credential = decrypt(c.secret_enc);
  }

  try {
    const result = await executors[o.slug](parsed.data, { credential });
    await log(o.userId, o.source, o.slug, action.app, "success", parsed.data, result, null, action.credits);
    return { status: "success", result, credits: action.credits };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Execution failed";
    await log(o.userId, o.source, o.slug, action.app, "error", parsed.data, undefined, msg, 0);
    return { status: "error", error: msg };
  }
}
