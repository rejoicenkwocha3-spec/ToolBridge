import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "./Shell";
import { Cta } from "./Cta";
import { Accent, Heading, Sub, Wrap } from "./Section";
import { findPage, allPages } from "@/lib/content";

export function groupParams(group: string) {
  return allPages.filter((p) => p.group === group).map((p) => ({ slug: p.slug }));
}

export function GroupPage({ group, slug }: { group: string; slug: string }) {
  const page = findPage(group, slug);
  if (!page) notFound();
  const related = allPages.filter((p) => p.group === group && p.slug !== slug).slice(0, 3);
  return (
    <SiteShell banner={false}>
      <section data-nav-theme="dark" className="relative overflow-hidden bg-[#0c0c0c] pb-24 pt-[72px] text-white">
        <div className="glow absolute inset-0" />
        <Wrap className="relative pt-24 text-center md:pt-28">
          <div className="mono-label text-white/50">{page.eyebrow}</div>
          <h1 className="h-display mx-auto mt-6 max-w-4xl text-5xl sm:text-7xl">{page.headline} <span className="bg-accent px-3">{page.accent}</span></h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-white/65 sm:text-xl">{page.intro}</p>
          <div className="mt-10"><Cta dark /></div>
        </Wrap>
      </section>

      <section data-nav-theme="light" className="bg-white py-24 md:py-32">
        <Wrap>
          <div className="text-center"><Heading>What you <Accent>get</Accent></Heading></div>
          <div className={"mt-16 grid gap-5 " + (page.features.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2")}>
            {page.features.map((f, i) => (
              <div key={f.title} className="card p-8 transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="mono-label text-accent">0{i + 1}</div>
                <h3 className="mt-4 text-2xl font-medium tracking-tight">{f.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {page.steps && (
        <section data-nav-theme="light" className="border-t border-line bg-panel py-24">
          <Wrap>
            <div className="text-center"><Heading>How it <Accent>works</Accent></Heading></div>
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {page.steps.map((s, i) => (
                <div key={s.title} className="rounded-2xl border border-line bg-white p-8">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-mono text-white">{i + 1}</span>
                  <h3 className="mt-5 text-xl font-medium">{s.title}</h3><p className="mt-2 text-muted">{s.body}</p>
                </div>
              ))}
            </div>
          </Wrap>
        </section>
      )}

      <section data-nav-theme="light" className="border-t border-line bg-white py-24">
        <Wrap>
          <h2 className="h-display text-4xl sm:text-5xl">Keep exploring</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/${r.group}/${r.slug}`} className="group card p-7 transition hover:shadow-lg">
                <div className="flex items-center justify-between text-xl font-medium">{r.name}<ArrowRight size={18} className="transition group-hover:translate-x-1" /></div>
                <p className="mt-2 text-muted">{r.tagline}</p>
              </Link>
            ))}
          </div>
        </Wrap>
      </section>

      <section data-nav-theme="dark" className="bg-[#0c0c0c] py-24 text-center text-white">
        <Wrap>
          <Heading dark>Try it with <span className="text-accent-soft">your own AI</span></Heading>
          <Sub dark>Create a free workspace in under a minute.</Sub>
          <div className="mt-10"><Cta dark /></div>
        </Wrap>
      </section>
    </SiteShell>
  );
}
