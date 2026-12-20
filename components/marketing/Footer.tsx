import Link from "next/link";
import { Logo } from "@/components/Logo";
import { products, solutions, resources } from "@/lib/content";

export function Footer() {
  const cols = [
    { title: "Products", links: products.map((p) => [p.name, `/products/${p.slug}`]) },
    { title: "Solutions", links: solutions.map((p) => [p.name, `/solutions/${p.slug}`]) },
    { title: "Resources", links: [["Docs", "/docs"], ...resources.map((p) => [p.name, `/resources/${p.slug}`])] },
    { title: "Company", links: [["About", "/about"], ["Pricing", "/pricing"], ["Contact", "/contact"], ["Log in", "/login"], ["Get started", "/signup"]] },
    { title: "Legal", links: [["Privacy policy", "/privacy"], ["Terms of service", "/terms"]] },
  ];
  return (
    <footer className="bg-ink text-white" data-nav-theme="dark">
      <div className="mx-auto max-w-[1500px] px-6 py-16 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_3fr]">
          <div>
            <Logo dark size={38} />
            <p className="mt-5 max-w-xs text-white/60">Give any AI secure, governed access to the apps your work lives in.</p>
            <div className="mt-6 flex gap-3">
              <Link href="/signup" className="btn btn-solid-light btn-sm">Get started</Link>
              <Link href="/login" className="btn btn-outline-light btn-sm">Sign in</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="mono-label text-white/45">{c.title}</div>
                <ul className="mt-4 space-y-2.5 text-[0.95rem]">
                  {c.links.map(([n, h]) => <li key={h}><Link href={h} className="text-white/80 hover:text-white">{n}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mono-label mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-white/40">
          <span>© {new Date().getFullYear()} ToolBridge. All rights reserved.</span>
          <span>All systems operational</span>
        </div>
      </div>
    </footer>
  );
}
