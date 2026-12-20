import { requireUser } from "@/lib/dash";
import { PageTitle, Empty } from "@/components/dashboard/ui";

export const metadata = { title: "Team" };
export default async function Page() {
  const { supabase, user } = await requireUser();
  const { data: ws } = await supabase.from("workspaces").select("id,name,owner_id,created_at").order("created_at").limit(1).maybeSingle();
  const { data: members } = ws ? await supabase.from("workspace_members").select("user_id,role,created_at").eq("workspace_id", ws.id) : { data: [] };
  return (
    <>
      <PageTitle title="Team" sub="Your workspace and its members." />
      {ws ? (
        <div className="card p-6"><div className="text-sm text-muted">Workspace</div><div className="text-2xl font-medium">{ws.name}</div>
          <ul className="mt-6 divide-y divide-line">{members?.map((m) => <li key={m.user_id} className="flex justify-between py-3"><span>{m.user_id === user.id ? `${user.email} (you)` : m.user_id}</span><span className="capitalize text-muted">{m.role}</span></li>)}</ul>
          <p className="mt-6 rounded-lg bg-panel p-4 text-sm text-muted">Inviting teammates and sharing accounts across a workspace is not available yet. Today each user manages their own connections, rules and keys.</p></div>
      ) : <Empty>No workspace found.</Empty>}
    </>
  );
}
