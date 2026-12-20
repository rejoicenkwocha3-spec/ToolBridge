import { requireUser } from "@/lib/dash";
import { PageTitle } from "@/components/dashboard/ui";
import { SettingsForms } from "@/components/dashboard/clients";

export const metadata = { title: "Settings" };
export default async function Page() {
  const { user } = await requireUser();
  return (<><PageTitle title="Settings" sub={user.email ?? ""} /><SettingsForms name={String(user.user_metadata?.full_name ?? "")} /></>);
}
