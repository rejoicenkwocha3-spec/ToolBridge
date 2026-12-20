import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** The standard pair of calls to action used across the site. */
export function Cta({ dark = false, center = true, primary = "Get started for free", secondary = "Sign in" }: { dark?: boolean; center?: boolean; primary?: string; secondary?: string }) {
  return (
    <div className={"flex flex-wrap items-center gap-3 " + (center ? "justify-center" : "")}>
      <Link href="/signup" className={"btn " + (dark ? "btn-solid-light" : "btn-solid-dark")}>{primary} <ArrowRight size={16} /></Link>
      <Link href="/login" className={"btn " + (dark ? "btn-outline-light" : "btn-outline-dark")}>{secondary}</Link>
    </div>
  );
}
