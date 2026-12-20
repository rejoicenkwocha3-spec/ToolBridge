import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { planById } from "@/lib/plans";

export async function requireUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");
  return { supabase, user: data.user };
}
const monthStart = () => { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)).toISOString(); };

export async function planAndUsage() {
  const { supabase, user } = await requireUser();
  const [{ data: sub }, { data: logs }] = await Promise.all([
    supabase.from("subscriptions").select("plan,status,created_at").eq("status", "active").order("created_at", { ascending: false }).limit(1).maybeSingle(),
    supabase.from("activity_log").select("credits").gte("created_at", monthStart()),
  ]);
  const plan = planById(sub?.plan);
  const used = (logs ?? []).reduce((s, r) => s + (r.credits ?? 0), 0);
  return { supabase, user, plan, used, sub };
}
