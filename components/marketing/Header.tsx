"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { products, solutions, resources, allPages } from "@/lib/content";

const groups = [
  { label: "Products", items: products, base: "/products" },
  { label: "Solutions", items: solutions, base: "/solutions" },
  { label: "Resources", items: resources, base: "/resources" },
];

export function Header() {
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const els = document.elementsFromPoint(window.innerWidth / 2, 70);
      const host = els.map((e) => e.closest("[data-nav-theme]")).find(Boolean) as HTMLElement | null;
      setDark(host ? host.dataset.navTheme === "dark" : false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = mobile || search ? "hidden" : ""; }, [mobile, search]);

  const enter = (l: string) => { clearTimeout(closeTimer.current); setOpen(l); };
  const leave = () => { closeTimer.current = setTimeout(() => setOpen(null), 120); };

  const results = q.trim() ? allPages.filter((p) => (p.name + " " + p.tagline + " " + p.intro).toLowerCase().includes(q.toLowerCase())).slice(0, 8) : allPages.slice(0, 6);

  const shell = dark ? "bg-[#111]/85 text-white border-white/10" : "bg-white/90 text-ink border-line";
  return (
    <>
      <header className={"sticky top-0 z-50 -mb-[72px] transition-all " + (scrolled ? "px-3 pt-3 md:px-7 md:pt-5" : "px-0 pt-0")}>
        <div className={"relative mx-auto flex h-[72px] max-w-[1900px] items-center justify-between gap-4 border px-5 backdrop-blur-md transition-colors md:px-6 " + shell + (scrolled ? "" : " !border-transparent !bg-transparent")} data-header>
          <Logo dark={dark} size={36} />
          <nav className="mono-label hidden items-center gap-9 lg:flex" onMouseLeave={leave}>
            {groups.map((g) => (
              <div key={g.label} onMouseEnter={() => enter(g.label)} className="relative">
                <button className="flex items-center gap-1.5 py-6 uppercase hover:opacity-70" aria-expanded={open === g.label}>
                  {g.label} <ChevronDown size={14} className={open === g.label ? "rotate-180 transition" : "transition"} />
                </button>
              </div>
            ))}
            <Link href="/docs" className="hover:opacity-70" onMouseEnter={() => setOpen(null)}>Docs</Link>
            <Link href="/pricing" className="hover:opacity-70" onMouseEnter={() => setOpen(null)}>Pricing</Link>
          </nav>
          <div className="hidden items-center gap-2.5 lg:flex">
            <button aria-label="Search" onClick={() => setSearch(true)} className={"flex h-12 w-12 items-center justify-center border " + (dark ? "border-white/25 hover:border-white" : "border-[#c9c9cd] hover:border-ink")}><Search size={18} /></button>
            <Link href="/login" className={"btn " + (dark ? "btn-outline-light" : "btn-outline-dark")}>Log in</Link>
            <Link href="/signup" className={"btn " + (dark ? "btn-solid-light" : "btn-solid-dark")}>Get started – free</Link>
          </div>
          <button className="lg:hidden" aria-label="Menu" onClick={() => setMobile(true)}><Menu /></button>

          {open && (
            <div onMouseEnter={() => enter(open)} onMouseLeave={leave} className="absolute left-0 right-0 top-full border border-line bg-white p-6 text-ink shadow-xl">
              {groups.filter((g) => g.label === open).map((g) => (
                <div key={g.label} className="mx-auto grid max-w-[1100px] grid-cols-3 gap-x-8 gap-y-2">
                  {g.items.map((it) => (
                    <Link key={it.slug} href={`${g.base}/${it.slug}`} onClick={() => setOpen(null)} className="group rounded-lg p-3 hover:bg-panel">
                      <div className="flex items-center gap-2 font-medium">{it.name}<ArrowRight size={14} className="-translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" /></div>
                      <div className="mt-0.5 text-sm text-muted">{it.tagline}</div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      {mobile && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-ink p-5 text-white">
          <div className="flex items-center justify-between"><Logo dark size={34} /><button aria-label="Close" onClick={() => setMobile(false)}><X /></button></div>
          <div className="mt-8 space-y-7">
            {groups.map((g) => (
              <div key={g.label}>
                <div className="mono-label text-white/50">{g.label}</div>
                <div className="mt-3 grid gap-1">
                  {g.items.map((it) => <Link key={it.slug} href={`${g.base}/${it.slug}`} onClick={() => setMobile(false)} className="py-1.5 text-lg">{it.name}</Link>)}
                </div>
              </div>
            ))}
            <div className="grid gap-1 text-lg"><Link href="/docs" onClick={() => setMobile(false)}>Docs</Link><Link href="/pricing" onClick={() => setMobile(false)}>Pricing</Link></div>
            <div className="grid gap-3 pb-10">
              <Link href="/signup" className="btn btn-solid-light">Get started – free</Link>
              <Link href="/login" className="btn btn-outline-light">Log in</Link>
            </div>
          </div>
        </div>
      )}

      {search && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 p-4 pt-24" onClick={() => setSearch(false)}>
          <div className="w-full max-w-xl rounded-xl bg-white p-3 text-ink shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search ToolBridge…" className="input !h-12" />
            <div className="mt-2 max-h-80 overflow-auto">
              {results.map((p) => (
                <Link key={p.group + p.slug} href={`/${p.group}/${p.slug}`} onClick={() => setSearch(false)} className="flex flex-col rounded-lg px-3 py-2 hover:bg-panel">
                  <span className="font-medium">{p.name}</span><span className="text-sm text-muted">{p.tagline}</span>
                </Link>
              ))}
              {!results.length && <div className="p-3 text-sm text-muted">No results.</div>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
