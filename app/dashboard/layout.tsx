import { requireUser } from "@/lib/dash";
import { Sidebar } from "@/components/dashboard/Sidebar";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard" };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { supabase, user } = await requireUser();
  const [{ count: unread }, { count: pending }] = await Promise.all([
    supabase.from("notifications").select("id", { count: "exact", head: true }).eq("read", false),
    supabase.from("approvals").select("id", { count: "exact", head: true }).eq("status", "pending"),
  ]);
  return (
    <div className="min-h-screen bg-[#fafafa] lg:flex">
      <Sidebar email={user.email ?? ""} unread={unread ?? 0} pending={pending ?? 0} />
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10"><div className="mx-auto max-w-6xl">{children}</div></main>
    </div>
  );
}
