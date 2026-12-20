import { planAndUsage } from "@/lib/dash";
import { PageTitle, Empty } from "@/components/dashboard/ui";

export const metadata = { title: "Usage" };
export default async function Page() {
  const { supabase, plan, used } = await planAndUsage();
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { data } = await supabase.from("activity_log").select("action_slug,app_id,credits,status,created_at").gte("created_at", start.toISOString());
  const byApp = new Map<string, number>(); const byDay = new Map<string, number>();
  (data ?? []).forEach((r) => { byApp.set(r.app_id ?? "other", (byApp.get(r.app_id ?? "other") ?? 0) + r.credits); const d = r.created_at.slice(0, 10); byDay.set(d, (byDay.get(d) ?? 0) + r.credits); });
  const apps = [...byApp.entries()].sort((a, b) => b[1] - a[1]);
  const days = [...byDay.entries()].sort();
  const max = Math.max(1, ...days.map(([, v]) => v));
  const pct = Math.min(100, Math.round((used / plan.credits) * 100));
  return (
    <>
      <PageTitle title="Usage" sub={`Credits reset on the 1st of each month (UTC). You are on the ${plan.name} plan.`} />
      <div className="card p-6"><div className="flex items-end justify-between"><div><div className="text-sm text-muted">Credits used this month</div><div className="text-4xl font-medium">{used.toLocaleString()} <span className="text-lg text-muted">/ {plan.credits.toLocaleString()}</span></div></div><div className="text-2xl">{pct}%</div></div><div className="mt-4 h-3 rounded-full bg-panel"><div className={"h-3 rounded-full " + (pct > 90 ? "bg-red-600" : "bg-accent")} style={{ width: pct + "%" }} /></div></div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="card p-6"><h2 className="font-medium">Credits per day</h2>{days.length ? <div className="mt-6 flex h-40 items-end gap-1.5">{days.map(([d, v]) => <div key={d} title={`${d}: ${v}`} className="flex-1 rounded-t bg-accent" style={{ height: Math.max(4, (v / max) * 100) + "%" }} />)}</div> : <div className="mt-4"><Empty>No usage yet.</Empty></div>}</div>
        <div className="card p-6"><h2 className="font-medium">By app</h2>{apps.length ? <ul className="mt-4 space-y-3">{apps.map(([a, v]) => <li key={a}><div className="flex justify-between text-sm"><span className="capitalize">{a}</span><span className="text-muted">{v}</span></div><div className="mt-1 h-2 rounded-full bg-panel"><div className="h-2 rounded-full bg-accent-soft" style={{ width: (v / Math.max(1, used)) * 100 + "%" }} /></div></li>)}</ul> : <div className="mt-4"><Empty>No usage yet.</Empty></div>}</div>
      </div>
    </>
  );
}
