import { planAndUsage } from "@/lib/dash";
import { PageTitle, Empty, fmt } from "@/components/dashboard/ui";
import { ConnectForm, DeleteButton } from "@/components/dashboard/clients";
import { apps } from "@/lib/catalog";

export const metadata = { title: "Connections" };
export default async function Page() {
  const { supabase } = await planAndUsage();
  const { data } = await supabase.from("connections").select("id,app_id,label,created_at").order("created_at", { ascending: false });
  return (
    <>
      <PageTitle title="Connections" sub="Link accounts once. Credentials are encrypted on the server and never shown to your AI or returned to the browser." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <ConnectForm />
        <div className="card p-6"><h2 className="font-medium">Connected accounts</h2>
          {data?.length ? <ul className="mt-4 divide-y divide-line">{data.map((c) => (
            <li key={c.id} className="flex items-center justify-between py-3"><div><div className="font-medium">{apps.find((a) => a.id === c.app_id)?.name ?? c.app_id} <span className="text-muted">· {c.label}</span></div><div className="text-xs text-muted">Connected {fmt(c.created_at)}</div></div><DeleteButton table="connections" id={c.id} label="Disconnect" /></li>
          ))}</ul> : <div className="mt-4"><Empty>No accounts connected yet.</Empty></div>}
        </div>
      </div>
    </>
  );
}
