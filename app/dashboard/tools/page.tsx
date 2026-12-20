import { PageTitle } from "@/components/dashboard/ui";
import { actions, apps } from "@/lib/catalog";

export const metadata = { title: "Tools" };
export default function Page() {
  return (
    <>
      <PageTitle title="Tools" sub="Every app and action your AI can use. Apps marked Soon are in the catalog but cannot be run yet." />
      <div className="grid gap-5 md:grid-cols-2">
        {apps.map((a) => {
          const list = actions.filter((x) => x.app === a.id);
          return (
            <div key={a.id} className={"card p-6 " + (a.live ? "" : "opacity-60")}>
              <div className="flex items-center justify-between"><h2 className="text-lg font-medium">{a.name}</h2><span className={"mono-label rounded px-2 py-0.5 " + (a.live ? "bg-green-100 text-green-800" : "bg-zinc-100 text-muted")}>{a.live ? "Live" : "Soon"}</span></div>
              <p className="mt-1 text-sm text-muted">{a.blurb}</p>
              {list.length > 0 && <ul className="mt-4 space-y-2">{list.map((x) => <li key={x.slug} className="flex justify-between rounded-lg bg-panel px-3 py-2 text-sm"><span className="font-mono text-[0.8rem]">{x.slug}</span><span className="text-muted">{x.risk} · {x.credits}cr</span></li>)}</ul>}
            </div>
          );
        })}
      </div>
    </>
  );
}
