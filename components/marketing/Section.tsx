export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="text-accent">{children}</span>;
}
export function Heading({ children, dark = false, as: Tag = "h2" }: { children: React.ReactNode; dark?: boolean; as?: "h1" | "h2" }) {
  return <Tag className={"h-display text-[2.6rem] sm:text-6xl lg:text-[4.25rem] " + (dark ? "text-white" : "text-ink")}>{children}</Tag>;
}
export function Sub({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={"mx-auto mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl " + (dark ? "text-white/65" : "text-muted")}>{children}</p>;
}
export function Wrap({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={"mx-auto w-full max-w-[1500px] px-5 md:px-10 " + className}>{children}</div>;
}
