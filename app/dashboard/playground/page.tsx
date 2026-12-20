import { PageTitle } from "@/components/dashboard/ui";
import { Playground } from "@/components/dashboard/clients";
import { requireUser } from "@/lib/dash";

export const metadata = { title: "Playground" };
export default async function Page() {
  await requireUser();
  return (<><PageTitle title="Playground" sub="Run any action directly, or describe a goal and let Gemini choose the action. Everything goes through your permissions and is logged." /><Playground /></>);
}
