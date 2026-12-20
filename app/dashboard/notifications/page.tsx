import { requireUser } from "@/lib/dash";
import { PageTitle, Empty, fmt } from "@/components/dashboard/ui";
import { MarkRead } from "@/components/dashboard/clients";

export const metadata = { title: "Notifications" };
export default async function Page() {
  const { supabase } = await requireUser();
  const { data } = await supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(50);
  return (
    <>
      <PageTitle title="Notifications" action={<MarkRead />} />
      {data?.length ? <ul className="card divide-y divide-line">{data.map((n) => <li key={n.id} className="flex gap-3 p-5">{!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />}<div><div className="font-medium">{n.title}</div><div className="text-sm text-muted">{n.body}</div><div className="mt-1 text-xs text-muted">{fmt(n.created_at)}</div></div></li>)}</ul> : <Empty>You’re all caught up.</Empty>}
    </>
  );
}
