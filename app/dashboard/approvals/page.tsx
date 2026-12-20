import { requireUser } from "@/lib/dash";
import { PageTitle, Empty, StatusBadge, fmt } from "@/components/dashboard/ui";
import { ApprovalButtons } from "@/components/dashboard/clients";

export const metadata = { title: "Approvals" };
export default async function Page() {
  const { supabase } = await requireUser();
  const { data } = await supabase.from("approvals").select("*").order("created_at", { ascending: false }).limit(50);
  return (
    <>
      <PageTitle title="Approvals" sub="Actions set to Ask wait here until you approve or reject them." />
      {data?.length ? <div className="space-y-4">{data.map((a) => (
        <div key={a.id} className="card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><span className="font-mono text-sm">{a.action_slug}</span><StatusBadge s={a.status} /><span className="text-xs text-muted">via {a.source} · {fmt(a.created_at)}</span></div>{a.status === "pending" && <ApprovalButtons id={a.id} />}</div>
          <pre className="mt-3 max-h-48 overflow-auto rounded-lg bg-panel p-3 font-mono text-xs">{JSON.stringify(a.args, null, 2)}</pre>
        </div>))}</div> : <Empty>Nothing waiting for approval.</Empty>}
    </>
  );
}
