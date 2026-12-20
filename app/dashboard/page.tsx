import Link from "next/link";
import { ArrowRight, Check, Circle } from "lucide-react";
import { planAndUsage } from "@/lib/dash";
import { PageTitle, StatusBadge, fmt, Empty } from "@/components/dashboard/ui";

export default async function Overview() {
  const { supabase, user, plan, used } = await planAndUsage();
  const [{ count: conns }, { count: keys }, { count: pending }, { data: recent }, { count: runs }] = await Promise.all([
    supabase.from("connections").select("id", { count: "exact", head: true }),
    supabase.from("api_keys").select("id", { count: "exact", head: true }).is("revoked_at", null),
    supabase.from("approvals").select("id", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("activity_log").select("id,action_slug,status,source,created_at").order("created_at", { ascending: false }).limit(6),
    supabase.from("activity_log").select("id", { count: "exact", head: true }).eq("status", "success"),
  ]);
  const pct = Math.min(100, Math.round((used / plan.credits) * 100));
  const steps = [
    { done: (conns ?? 0) > 0, t: "Connect an app", href: "/dashboard/connections" },
    { done: (runs ?? 0) > 0, t: "Run your first action in the Playground", href: "/dashboard/playground" },
    { done: (keys ?? 0) > 0, t: "Create an API key", href: "/dashboard/keys" },
    { done: false, t: "Add the MCP URL to your AI client", href: "/docs" },
  ];
  return (
    <>
      <PageTitle title={`Welcome${user.user_metadata?.full_name ? ", " + String(user.user_metadata.full_name).split(" ")[0] : ""}`} sub="Here’s what your AI has been up to." />
      <div className="grid gap-4 md:grid-cols-4">
        {[["Plan", plan.name], ["Credits used", `${used.toLocaleString()} / ${plan.credits.toLocaleString()}`], ["Connected apps", String(conns ?? 0)], ["Awaiting approval", String(pending ?? 0)]].map(([k, v]) => (
          <div key={k} className="card p-5"><div className="text-sm text-muted">{k}</div><div className="mt-1 text-2xl font-medium">{v}</div></div>
        ))}
      </div>
      <div className="card mt-4 p-5"><div className="flex justify-between text-sm"><span className="text-muted">Monthly credits</span><span>{pct}%</span></div><div className="mt-2 h-2 rounded-full bg-panel"><div className="h-2 rounded-full bg-accent" style={{ width: pct + "%" }} /></div></div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="card p-6"><h2 className="font-medium">Get started</h2>
          <ul className="mt-4 space-y-3">{steps.map((s) => (
            <li key={s.t}><Link href={s.href} className="flex items-center gap-3 text-[0.95rem] hover:text-accent">{s.done ? <Check size={18} className="text-green-600" /> : <Circle size={18} className="text-muted" />}<span className={s.done ? "text-muted line-through" : ""}>{s.t}</span></Link></li>
          ))}</ul></div>
        <div className="card p-6"><div className="flex items-center justify-between"><h2 className="font-medium">Recent activity</h2><Link href="/dashboard/activity" className="flex items-center gap-1 text-sm text-accent">All <ArrowRight size={14} /></Link></div>
          {recent?.length ? <ul className="mt-4 divide-y divide-line">{recent.map((r) => (
            <li key={r.id} className="flex items-center justify-between gap-3 py-3 text-sm"><span className="font-mono text-[0.8rem]">{r.action_slug}</span><span className="flex items-center gap-3 text-muted"><StatusBadge s={r.status} />{fmt(r.created_at)}</span></li>
          ))}</ul> : <div className="mt-4"><Empty>No activity yet. Try the Playground.</Empty></div>}</div>
      </div>
    </>
  );
}
