import { Check } from "lucide-react";
import { planAndUsage } from "@/lib/dash";
import { PageTitle, fmt } from "@/components/dashboard/ui";
import { plans, BILLING_PERIOD_LABEL } from "@/lib/plans";
import { checkoutUrl } from "@/lib/checkout";

export const metadata = { title: "Billing" };
export default async function Page() {
  const { supabase, user, plan, sub } = await planAndUsage();
  const { data: history } = await supabase.from("subscriptions").select("plan,amount_cents,status,created_at").order("created_at", { ascending: false });
  return (
    <>
      <PageTitle title="Billing" sub="Plans are activated automatically when Stripe confirms your payment." />
      <div className="card mb-6 p-6"><div className="text-sm text-muted">Current plan</div><div className="mt-1 text-3xl font-medium">{plan.name}</div><div className="text-muted">{plan.credits.toLocaleString()} credits per month{sub ? ` · since ${fmt(sub.created_at)}` : ""}</div></div>
      <div className="grid gap-4 md:grid-cols-3">
        {plans.filter((p) => p.id !== "free").map((p) => (
          <div key={p.id} className={"card flex flex-col p-6 " + (p.id === plan.id ? "ring-2 ring-accent" : "")}>
            <div className="flex items-center justify-between"><h3 className="text-xl font-medium">{p.name}</h3>{p.id === plan.id && <span className="mono-label text-accent">Current</span>}</div>
            <div className="mt-2 text-3xl font-medium">${p.price}<span className="text-base text-muted"> {BILLING_PERIOD_LABEL}</span></div>
            <ul className="my-5 flex-1 space-y-2 text-sm">{p.features.slice(0, 5).map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent" />{f}</li>)}</ul>
            {p.id !== plan.id && <a href={checkoutUrl(p, { id: user.id, email: user.email })!} className="btn btn-solid-dark btn-sm">Upgrade to {p.name}</a>}
          </div>))}
      </div>
      <div className="card mt-6 p-6"><h2 className="font-medium">Payment history</h2>
        {history?.length ? <ul className="mt-4 divide-y divide-line text-sm">{history.map((h, i) => <li key={i} className="flex justify-between py-3"><span className="capitalize">{h.plan}</span><span className="text-muted">${((h.amount_cents ?? 0) / 100).toFixed(2)} · {h.status} · {fmt(h.created_at)}</span></li>)}</ul> : <p className="mt-3 text-muted">No payments yet.</p>}
        <p className="mt-4 text-xs text-muted">After paying, your plan updates once Stripe’s confirmation reaches ToolBridge (usually within seconds). Refresh this page to see it.</p></div>
    </>
  );
}
