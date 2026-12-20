import { Header } from "./Header";
import { Footer } from "./Footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Banner() {
  return (
    <div className="relative z-50 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 bg-[#0000d6] px-4 py-4 text-[0.95rem] text-white" data-nav-theme="dark">
      <span className="flex items-center gap-3">
        <span className="rounded-[4px] border border-white/70 px-2 py-0.5 font-mono text-[0.7rem] uppercase tracking-wider">New</span>
        <span><b className="font-semibold">ToolBridge Firewall</b> <span className="text-white/85">· Control what your agents can do.</span></span>
      </span>
      <Link href="/products/permissions" className="mono-label flex items-center gap-2 hover:opacity-80">Explore <ArrowRight size={14} /></Link>
    </div>
  );
}

export function SiteShell({ children, banner = true }: { children: React.ReactNode; banner?: boolean }) {
  return (
    <div>
      {banner && <Banner />}
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
