import Link from "next/link";
import { ArrowRight, Search, KeyRound, Lock, BookOpen, Zap, Box, ShieldCheck, ScrollText, ShieldAlert, Users, Wand2, Wallet, Server, Fingerprint, Vault, FileSearch, Globe, Code2, HardDrive } from "lucide-react";
import { SiteShell } from "@/components/marketing/Shell";
import { HeroBars } from "@/components/marketing/HeroBars";
import { Cta } from "@/components/marketing/Cta";
import { CopyButton } from "@/components/marketing/CopyButton";
import { Accent, Heading, Sub, Wrap } from "@/components/marketing/Section";
import { clients } from "@/lib/clients";

const layers = [
  { icon: Search, label: "Tools", note: "Picks the action" },
  { icon: KeyRound, label: "Accounts", note: "Connects once" },
  { icon: Lock, label: "Permissions", note: "Per action" },
  { icon: BookOpen, label: "Skills", note: "Proven steps" },
  { icon: Zap, label: "Instant tools", note: "Per call" },
  { icon: Box, label: "Computer", note: "Runs code" },
];

const faqs = [
  ["What is ToolBridge?", "ToolBridge is a gateway between your AI and your apps. It supplies the right tools, holds your connected accounts securely, enforces your permission rules and records every action."],
  ["Which AI clients does it work with?", "Any client that supports MCP over HTTP, including Claude, ChatGPT, Cursor and Codex, plus your own agents through the REST API."],
  ["Does my AI ever see my passwords or tokens?", "No. Credentials are encrypted on the server and used only at the moment an action runs. The model only ever calls actions by name."],
  ["Can I require approval before something is sent or changed?", "Yes. Each action can be set to Allow, Ask or Block. Actions set to Ask wait in your approvals inbox."],
  ["How does pricing work?", "Every plan includes a monthly credit allowance. Each tool call uses a small number of credits. You can start free and upgrade when you need more."],
];

export default function Home() {
  return (
    <SiteShell>
      {/* 1 — Hero */}
      <section data-nav-theme="dark" className="relative overflow-hidden bg-[#0c0c0c] pb-24 pt-[72px] text-white">
        <HeroBars />
        <Wrap className="relative pt-24 text-center md:pt-32">
          <h1 className="h-display reveal mx-auto max-w-5xl text-[2.8rem] sm:text-7xl lg:text-[5.4rem]">
            Give your AI secure access to every app{" "}
            <span className="whitespace-nowrap bg-accent px-3 sm:px-4">in minutes</span>
          </h1>
          <p className="reveal mx-auto mt-8 max-w-2xl text-lg text-white/65 sm:text-xl" style={{ animationDelay: ".1s" }}>
            One connection gives Claude, ChatGPT, Cursor and your own agents the tools, accounts and guardrails to finish real work.
          </p>
          <div className="reveal mt-12" style={{ animationDelay: ".2s" }}><Cta dark primary="Get started for free" /></div>

          <div className="mono-label mt-28 flex items-center justify-center gap-2 text-white/40">Works with <ArrowRight size={14} /></div>
          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-6">
            {["GitHub", "Slack", "Gemini", "MCP", "REST"].map((n) => <span key={n} className="text-2xl font-medium tracking-tight text-white/90">{n}</span>)}
            {["Gmail", "Notion", "HubSpot", "Linear", "Salesforce", "Stripe"].map((n) => <span key={n} className="text-2xl font-medium tracking-tight text-white/35">{n}</span>)}
          </div>
          <p className="mono-label mt-8 text-white/30">Bright = available now · Dim = coming soon</p>
        </Wrap>
      </section>

      {/* 2 — Finish what you ask */}
      <section data-nav-theme="light" className="bg-white py-28 md:py-36">
        <Wrap className="text-center">
          <Heading>Make your AI <Accent>finish what you ask</Accent></Heading>
          <Sub>ToolBridge gives your AI the right tools, access to your accounts and skills that already work, so it gets the job right the first time.</Sub>
          <div className="mt-10"><Cta /></div>
          <div className="mx-auto mt-20 grid max-w-5xl gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
            {layers.map(({ icon: I, label, note }) => (
              <div key={label} className="card flex items-center gap-4 p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-panel text-accent"><I size={22} /></span>
                <div><div className="mono-label text-ink">{label}</div><div className="mt-1 text-muted">{note}</div></div>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* 3 — Works with any AI */}
      <section data-nav-theme="light" className="border-t border-line bg-white py-24 md:py-32">
        <Wrap className="text-center">
          <Heading>Works with <Accent>any AI</Accent></Heading>
          <Sub>Setup takes less than a minute. <Link href="/docs" className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">See the guide for each</Link></Sub>
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {clients.map((c) => (
              <div key={c.id} className="rounded-2xl border border-line bg-panel p-5">
                <div className="flex items-center justify-center gap-3 py-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full text-[0.8rem] font-semibold text-white" style={{ background: c.color }}>{c.mono}</span>
                  <span className="text-xl">{c.name}</span>
                </div>
                {c.action === "install" ? (
                  <Link href={`/docs#${c.id}`} className="mt-2 flex h-14 items-center justify-center rounded-lg bg-white text-lg shadow-sm ring-1 ring-black/5 transition hover:shadow-md">Install</Link>
                ) : (
                  <CopyButton text={c.copy!} label={c.action === "prompt" ? "Copy prompt" : "Copy MCP URL"} className="mt-2 flex h-14 w-full items-center justify-center gap-6 rounded-lg bg-white text-lg shadow-sm ring-1 ring-black/5 transition hover:shadow-md" />
                )}
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* 4 — Doesn't stop halfway */}
      <section data-nav-theme="light" className="border-t border-line bg-white py-24 md:py-32">
        <Wrap>
          <div className="text-center">
            <Heading>Don’t settle for AI <br className="hidden sm:block" /> that <Accent>stops halfway</Accent></Heading>
            <Sub>Long jobs are where AI stalls. ToolBridge gives it proven steps, a place to do heavy work and tools that are ready when it needs them.</Sub>
          </div>
          <div className="mt-20 grid gap-12 md:grid-cols-3">
            {[
              { icon: BookOpen, t: "Skills", d: "Saved procedures that tell your AI what to check, which actions to use and what to avoid, so it follows your process instead of improvising.", href: "/products/skills", cta: "Explore skills" },
              { icon: Box, t: "Computer", d: "A private workspace that does the heavy lifting and brings back just the answer, keeping raw data out of the conversation.", href: "/products/computer", cta: "Explore computer" },
              { icon: Zap, t: "Instant tools", d: "Capabilities that are ready the moment a task needs them. You pay per call, with no setup and no account to connect.", href: "/products/instant-tools", cta: "Explore instant tools" },
            ].map(({ icon: I, t, d, href, cta }) => (
              <div key={t} className="flex flex-col">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white"><I size={26} /></span>
                <h3 className="mt-6 text-2xl font-medium tracking-tight">{t}</h3>
                <p className="mt-3 flex-1 text-lg leading-relaxed text-muted">{d}</p>
                <Link href={href} className="btn btn-outline-dark mt-8 self-start">{cta} <ArrowRight size={16} /></Link>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* 5 — Whole team */}
      <section data-nav-theme="light" className="border-t border-line bg-white py-24 md:py-32">
        <Wrap className="text-center">
          <Heading>One setup for <Accent>your whole team</Accent></Heading>
          <Sub>Share apps, skills and a budget once. Every teammate’s AI gets them.</Sub>
          <div className="mt-10"><Link href="/signup" className="btn btn-outline-dark">Set up your team <ArrowRight size={16} /></Link></div>
          <div className="mt-16 grid gap-5 text-left md:grid-cols-3">
            {[
              { icon: Users, t: "Shared accounts", s: "Ready for everyone", items: ["Connect an inbox or workspace once", "Choose who may use it", "Revoke access in one click"] },
              { icon: Wand2, t: "Shared skills", s: "For every teammate’s AI", items: ["Write a procedure once", "Publish it to the workspace", "Every AI follows the same steps"] },
              { icon: Wallet, t: "Shared budget", s: "One pool of credits", items: ["One plan for the whole team", "Usage by action and by app", "Limits that stop runaway agents"] },
            ].map(({ icon: I, t, s, items }) => (
              <div key={t} className="card p-8">
                <I className="text-accent" size={26} />
                <h3 className="mt-5 text-2xl font-medium">{t}</h3>
                <p className="mt-1 text-muted">{s}</p>
                <ul className="mt-6 space-y-3">{items.map((i) => <li key={i} className="rounded-lg bg-panel px-4 py-3.5">{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* 6 — Secure access */}
      <section data-nav-theme="light" className="border-t border-line bg-white py-24 md:py-32">
        <Wrap className="text-center">
          <Heading>Secure access, <br /><Accent>always in your control</Accent></Heading>
          <Sub>Decide what your AI can reach and what it can do. ToolBridge keeps the rest out.</Sub>
          <div className="mt-16 grid gap-5 text-left md:grid-cols-3">
            {[
              { icon: ShieldCheck, t: "Your accounts, your rules", d: "Your AI never sees a password. You choose what it can do in each app, from reading freely to needing your sign-off.", chips: ["Allow", "Ask", "Block"] },
              { icon: ShieldAlert, t: "Prompt injections get blocked", d: "Instructions hidden in emails and web pages are screened and stripped before your AI reads them.", chips: ["Screened", "Stripped", "Logged"] },
              { icon: ScrollText, t: "Every action on record", d: "See every action your AI took, in which app, and what needed your OK.", chips: ["Who", "What", "When"] },
            ].map(({ icon: I, t, d, chips }) => (
              <div key={t} className="card flex flex-col overflow-hidden">
                <div className="flex h-44 items-center justify-center bg-[radial-gradient(ellipse_at_30%_20%,#bfdbfe,transparent_60%),radial-gradient(ellipse_at_80%_80%,#c7f9ee,transparent_55%)]">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-accent shadow-lg"><I size={30} /></span>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-medium">{t}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{d}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{chips.map((c) => <span key={c} className="mono-label rounded-md border border-line px-2.5 py-1 text-muted">{c}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12"><Cta /></div>
        </Wrap>
      </section>

      {/* 7 — Build into your own agent */}
      <section data-nav-theme="dark" className="relative overflow-hidden bg-[#0c0c0c] py-28 text-white md:py-36">
        <div className="glow absolute inset-0" />
        <Wrap className="relative text-center">
          <Heading dark>Build ToolBridge <br />into <span className="text-accent-soft">your own agent</span></Heading>
          <Sub dark>If you ship an agent to your own customers, you can give it the same tools, skills and guardrails. Your users connect their own accounts, and ToolBridge runs every call.</Sub>
          <div className="mt-10"><Link href="/products/agents-sdk" className="btn btn-outline-light">Explore the platform <ArrowRight size={16} /></Link></div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-4 text-left sm:grid-cols-3">
            {[
              { icon: Search, t: "Tool search", d: "Find the right action by describing the goal." },
              { icon: Fingerprint, t: "Per-user auth", d: "Each end user connects their own accounts." },
              { icon: Lock, t: "Policy per call", d: "Allow, Ask or Block applied to every request." },
            ].map(({ icon: I, t, d }) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <I className="text-accent-soft" /><div className="mono-label mt-4">{t}</div><p className="mt-2 text-white/60">{d}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* 8 — Enterprise */}
      <section data-nav-theme="light" className="bg-white py-24 md:py-32">
        <Wrap className="text-center">
          <Heading>Built for <Accent>enterprise deployment</Accent></Heading>
          <Sub>For enterprise teams: see who each agent acts for, what it can reach and what it’s allowed to do, and change it in one place.</Sub>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/products/enterprise" className="btn btn-solid-dark">Explore enterprise <ArrowRight size={16} /></Link>
            <Link href="/contact" className="btn btn-outline-dark">Talk to sales</Link>
          </div>
          <div className="mt-16 grid gap-5 text-left lg:grid-cols-3">
            <div className="card p-8">
              <div className="mono-label text-muted">Your AI</div>
              <ul className="mt-5 space-y-4">
                <li className="flex gap-4"><Code2 className="mt-1 shrink-0 text-accent" /><div><div className="text-lg font-medium">Agents you build</div><div className="text-muted">REST API and MCP, in any language.</div></div></li>
                <li className="flex gap-4"><Users className="mt-1 shrink-0 text-accent" /><div><div className="text-lg font-medium">AI your employees use</div><div className="text-muted">One MCP gateway for every client.</div></div></li>
              </ul>
            </div>
            <div className="rounded-[1.25rem] border border-blue-200 bg-gradient-to-b from-blue-50 to-cyan-50 p-8">
              <div className="mono-label text-accent">ToolBridge</div>
              <ul className="mt-5 space-y-4">
                <li className="flex gap-4"><ShieldCheck className="mt-1 shrink-0 text-accent" /><div><div className="text-lg font-medium">Identity and policy</div><div className="text-muted">Allow, Ask or Block for every action.</div></div></li>
                <li className="flex gap-4"><Vault className="mt-1 shrink-0 text-accent" /><div><div className="text-lg font-medium">Token custody</div><div className="text-muted">Encrypted credentials, never shared with agents.</div></div></li>
                <li className="flex gap-4"><FileSearch className="mt-1 shrink-0 text-accent" /><div><div className="text-lg font-medium">Execution and audit</div><div className="text-muted">Every call logged with its outcome.</div></div></li>
              </ul>
            </div>
            <div className="card p-8">
              <div className="mono-label text-muted">Your systems</div>
              <ul className="mt-5 space-y-4">
                <li className="flex gap-4"><Globe className="mt-1 shrink-0 text-accent" /><div><div className="text-lg font-medium">SaaS apps</div><div className="text-muted">A growing catalog of managed connectors.</div></div></li>
                <li className="flex gap-4"><Server className="mt-1 shrink-0 text-accent" /><div><div className="text-lg font-medium">Custom APIs</div><div className="text-muted">Your internal services, as typed HTTP actions.</div></div></li>
                <li className="flex gap-4"><HardDrive className="mt-1 shrink-0 text-accent" /><div><div className="text-lg font-medium">Legacy and on-prem</div><div className="text-muted">Reached through your own gateway endpoint.</div></div></li>
              </ul>
            </div>
          </div>
        </Wrap>
      </section>

      {/* 9 — FAQ */}
      <section data-nav-theme="light" className="border-t border-line bg-white py-24 md:py-32">
        <Wrap className="max-w-4xl">
          <Heading>Questions, <Accent>answered</Accent></Heading>
          <div className="mt-14 divide-y divide-line border-y border-line">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-medium">{q}<span className="text-2xl text-muted transition group-open:rotate-45">+</span></summary>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </Wrap>
      </section>

      {/* 10 — Final CTA */}
      <section data-nav-theme="dark" className="relative overflow-hidden bg-[#0c0c0c] py-28 text-center text-white md:py-36">
        <HeroBars />
        <Wrap className="relative">
          <Heading dark>Ready to put your AI <br />to <span className="bg-accent px-3">work?</span></Heading>
          <Sub dark>Create a free workspace, connect an app and add the MCP URL to your AI client.</Sub>
          <div className="mt-10"><Cta dark /></div>
        </Wrap>
      </section>
    </SiteShell>
  );
}
