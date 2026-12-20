import Link from "next/link";

export function Logo({ dark = false, size = 40 }: { dark?: boolean; size?: number }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="ToolBridge home">
      <span
        className={dark ? "flex items-center justify-center rounded-lg bg-white px-1.5" : "flex items-center justify-center"}
        style={{ height: size, width: size * 1.35 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" style={{ height: size * 0.78 }} />
      </span>
      <span className={"text-[1.65rem] font-medium tracking-tight " + (dark ? "text-white" : "text-ink")}>ToolBridge</span>
    </Link>
  );
}
