export function PageTitle({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="text-3xl font-medium tracking-tight">{title}</h1>{sub && <p className="mt-1.5 max-w-2xl text-muted">{sub}</p>}</div>{action}
    </div>
  );
}
export function Empty({ children }: { children: React.ReactNode }) {
  return <div className="rounded-xl border border-dashed border-[#d4d4d8] p-10 text-center text-muted">{children}</div>;
}
export function StatusBadge({ s }: { s: string }) {
  const map: Record<string, string> = { success: "bg-green-100 text-green-800", executed: "bg-green-100 text-green-800", error: "bg-red-100 text-red-800", failed: "bg-red-100 text-red-800", blocked: "bg-red-100 text-red-800", rejected: "bg-zinc-200 text-zinc-700", pending_approval: "bg-amber-100 text-amber-800", pending: "bg-amber-100 text-amber-800", approved: "bg-blue-100 text-blue-800" };
  return <span className={"rounded-md px-2 py-0.5 text-xs font-medium " + (map[s] ?? "bg-zinc-100")}>{s.replace("_", " ")}</span>;
}
export const fmt = (d: string) => new Date(d).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
