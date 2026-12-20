import { requireUser } from "@/lib/dash";
import { PageTitle, Empty, fmt } from "@/components/dashboard/ui";
import { KeyManager, RevokeKey } from "@/components/dashboard/clients";
import { MCP_URL } from "@/lib/clients";

export const metadata = { title: "API keys" };
export default async function Page() {
  const { supabase } = await requireUser();
  const { data } = await supabase.from("api_keys").select("id,name,key_prefix,last_used_at,revoked_at,created_at").order("created_at", { ascending: false });
  return (
    <>
      <PageTitle title="API keys" sub="Use a key as the bearer token for the MCP gateway and REST API. Create one per client so you can revoke them independently." />
      <div className="card mb-6 p-5"><div className="text-sm text-muted">Your MCP URL</div><code className="mt-1 block break-all font-mono text-sm">{MCP_URL}</code></div>
      <KeyManager />
      <div className="card mt-6 p-6"><h2 className="font-medium">Keys</h2>
        {data?.length ? <ul className="mt-4 divide-y divide-line">{data.map((k) => (
          <li key={k.id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div><div className="font-medium">{k.name} {k.revoked_at && <span className="text-xs text-red-600">revoked</span>}</div><div className="font-mono text-xs text-muted">{k.key_prefix}… · created {fmt(k.created_at)} · {k.last_used_at ? "last used " + fmt(k.last_used_at) : "never used"}</div></div>{!k.revoked_at && <RevokeKey id={k.id} />}</li>
        ))}</ul> : <div className="mt-4"><Empty>No keys yet.</Empty></div>}</div>
    </>
  );
}
