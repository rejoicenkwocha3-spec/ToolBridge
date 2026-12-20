import { requireUser } from "@/lib/dash";
import { PageTitle, Empty } from "@/components/dashboard/ui";
import { SkillForm, DeleteButton } from "@/components/dashboard/clients";

export const metadata = { title: "Skills" };
export default async function Page() {
  const { supabase } = await requireUser();
  const { data } = await supabase.from("skills").select("*").order("created_at", { ascending: false });
  return (
    <>
      <PageTitle title="Skills" sub="Saved procedures your AI can follow. Published skills are served as prompts over the MCP gateway." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div><h2 className="mb-3 font-medium">New skill</h2><SkillForm /></div>
        <div className="space-y-4"><h2 className="font-medium">Your skills</h2>
          {data?.length ? data.map((s) => (
            <details key={s.id} className="card p-5"><summary className="flex cursor-pointer list-none items-center justify-between"><span className="font-medium">{s.title}{!s.published && <span className="ml-2 text-xs text-muted">(draft)</span>}</span><span className="text-sm text-muted">Edit</span></summary>
              <div className="mt-4 space-y-3"><SkillForm skill={s} /><DeleteButton table="skills" id={s.id} label="Delete skill" /></div></details>
          )) : <Empty>No skills yet.</Empty>}</div>
      </div>
    </>
  );
}
