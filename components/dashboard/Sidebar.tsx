"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Plug, Wrench, Lock, FlaskConical, CheckSquare, ScrollText, BookOpen, KeyRound, BarChart3, CreditCard, Users, Bell, Settings, LogOut, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/connections", label: "Connections", icon: Plug },
  { href: "/dashboard/tools", label: "Tools", icon: Wrench },
  { href: "/dashboard/permissions", label: "Permissions", icon: Lock },
  { href: "/dashboard/playground", label: "Playground", icon: FlaskConical },
  { href: "/dashboard/approvals", label: "Approvals", icon: CheckSquare },
  { href: "/dashboard/activity", label: "Activity", icon: ScrollText },
  { href: "/dashboard/skills", label: "Skills", icon: BookOpen },
  { href: "/dashboard/keys", label: "API keys", icon: KeyRound },
  { href: "/dashboard/usage", label: "Usage", icon: BarChart3 },
  { href: "/dashboard/team", label: "Team", icon: Users },
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
];

export function Sidebar({ email, unread, pending }: { email: string; unread: number; pending: number }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const item = (href: string, label: string, Icon: typeof Bell, badge?: number) => {
    const active = href === "/dashboard" ? path === href : path.startsWith(href);
    return (
      <Link key={href} href={href} onClick={() => setOpen(false)} className={"flex items-center gap-3 rounded-lg px-3 py-2.5 text-[0.95rem] transition " + (active ? "bg-ink text-white" : "text-[#3f3f46] hover:bg-panel")}>
        <Icon size={18} /><span className="flex-1">{label}</span>
        {!!badge && <span className={"rounded-full px-2 text-xs " + (active ? "bg-white text-ink" : "bg-accent text-white")}>{badge}</span>}
      </Link>
    );
  };
  const content = (
    <div className="flex h-full flex-col">
      <div className="px-4 py-5"><Logo size={32} /></div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">
        {nav.map((n) => item(n.href, n.label, n.icon, n.label === "Approvals" ? pending : undefined))}
        <div className="my-3 border-t border-line" />
        {item("/dashboard/notifications", "Notifications", Bell, unread)}
        {item("/dashboard/settings", "Settings", Settings)}
      </nav>
      <div className="border-t border-line p-4">
        <div className="truncate text-sm text-muted">{email}</div>
        <form action="/auth/signout" method="post"><button className="mt-2 flex items-center gap-2 text-sm text-[#3f3f46] hover:text-ink"><LogOut size={16} /> Sign out</button></form>
      </div>
    </div>
  );
  return (
    <>
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-white px-4 py-3 lg:hidden"><Logo size={30} /><button onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button></div>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-line bg-white lg:block">{content}</aside>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)}><div className="h-full w-72 bg-white" onClick={(e) => e.stopPropagation()}><button className="absolute right-3 top-4" onClick={() => setOpen(false)}><X /></button>{content}</div></div>}
    </>
  );
}
