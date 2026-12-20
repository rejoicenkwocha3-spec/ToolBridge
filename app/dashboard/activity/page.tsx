import { requireUser } from "@/lib/dash";
import { PageTitle, Empty, StatusBadge, fmt } from "@/components/dashboard/ui";

export const metadata = { title: "Activity" };
export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { supabase } = await requireUser();
  const { status } = await searchParams;
  let q = supabase.from("activity_log").select("*").order("created_at", { ascending: false }).limit(100);
  if (status) q = q.eq("status", status);
  const { data } = await q;
  return (
    <>
      <PageTitle title="Activity" sub="Every action your AI attempted, with its outcome." />
      <div className="mb-4 flex flex-wrap gap-2 text-sm">{["", "success", "error", "blocked", "pending_approval"].map((s) => <a key={s} href={s ? `?status=${s}` : "?"} className={"rounded-full border px-3 py-1 " + ((status ?? "") === s ? "border-ink bg-ink text-white" : "border-line bg-white")}>{s ? s.replace("_", " ") : "All"}</a>)}</div>
      {data?.length ? <div className="card overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead><tr className="mono-label border-b border-line text-muted"><th className="p-4 font-normal">When</th><th className="font-normal">Action</th><th className="font-normal">Source</th><th className="font-normal">Status</th><th className="font-normal">Credits</th><th className="font-normal">Details</th></tr></thead>
        <tbody>{data.map((r) => <tr key={r.id} className="border-b border-line align-top"><td className="whitespace-nowrap p-4 text-muted">{fmt(r.created_at)}</td><td className="font-mono text-[0.8rem]">{r.action_slug}</td><td>{r.source}</td><td><StatusBadge s={r.status} /></td><td>{r.credits}</td><td className="max-w-xs break-words py-3 pr-4 text-muted">{r.error || r.output_summary || r.input_summary}</td></tr>)}</tbody></table></div> : <Empty>No activity yet.</Empty>}
    </>
  );
}
