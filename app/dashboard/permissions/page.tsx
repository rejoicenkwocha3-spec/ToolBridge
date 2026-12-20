import { planAndUsage } from "@/lib/dash";
import { PageTitle } from "@/components/dashboard/ui";
import { PermissionRow } from "@/components/dashboard/clients";
import { actions } from "@/lib/catalog";

export const metadata = { title: "Permissions" };
export default async function Page() {
  const { supabase } = await planAndUsage();
  const { data } = await supabase.from("permissions").select("action_slug,rule");
  const map = new Map((data ?? []).map((r) => [r.action_slug, r.rule]));
  return (
    <>
      <PageTitle title="Permissions" sub="Allow runs immediately. Ask pauses for your approval. Block refuses. Rules apply to the dashboard, MCP and the API." />
      <div className="card divide-y divide-line">
        {actions.map((a) => (
          <div key={a.slug} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div><div className="font-medium">{a.name} <span className="font-mono text-xs text-muted">{a.slug}</span></div><div className="text-sm text-muted">{a.description} · risk: {a.risk}</div></div>
            <PermissionRow slug={a.slug} initial={map.get(a.slug)} />
          </div>
        ))}
      </div>
    </>
  );
}
