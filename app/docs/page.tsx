import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/marketing/Shell";
import { Wrap } from "@/components/marketing/Section";
import { clients, MCP_URL } from "@/lib/clients";
import { actions } from "@/lib/catalog";

export const metadata: Metadata = { title: "Docs" };
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto rounded-xl bg-[#0c0c0c] p-5 font-mono text-sm leading-relaxed text-white/90">{children}</pre>;

export default function Docs() {
  return (
    <SiteShell banner={false}>
      <section data-nav-theme="light" className="bg-white pb-24 pt-[72px]">
        <Wrap className="grid gap-12 pt-20 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block"><div className="sticky top-28 space-y-2 text-[0.95rem]">
            <div className="mono-label mb-3 text-muted">On this page</div>
            {[["quickstart", "Quickstart"], ["connect", "Connect a client"], ["mcp", "MCP endpoint"], ["actions", "Actions"], ["policy", "Permissions"], ["errors", "Errors"]].map(([id, t]) => <a key={id} href={`#${id}`} className="block py-1 text-muted hover:text-ink">{t}</a>)}
          </div></aside>
          <div className="max-w-3xl space-y-16">
            <div><h1 className="h-display text-5xl sm:text-6xl">Documentation</h1><p className="mt-4 text-xl text-muted">Everything you need to connect an AI client to ToolBridge.</p></div>
            <div id="quickstart"><h2 className="text-3xl font-medium">Quickstart</h2>
              <ol className="mt-5 list-decimal space-y-3 pl-6 text-lg text-muted"><li><Link className="text-accent underline" href="/signup">Create an account</Link>.</li><li>Connect an app under <b>Dashboard → Connections</b> (or use built-in tools that need no account).</li><li>Create an API key under <b>Dashboard → API keys</b>.</li><li>Add the MCP URL and key to your AI client.</li></ol></div>
            <div id="connect"><h2 className="text-3xl font-medium">Connect a client</h2>
              <div className="mt-6 space-y-6">{clients.map((c) => (
                <div key={c.id} id={c.id} className="scroll-mt-28 rounded-xl border border-line p-6"><h3 className="text-xl font-medium">{c.name}</h3>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-muted">{c.steps.map((s) => <li key={s}>{s}</li>)}</ol></div>
              ))}</div></div>
            <div id="mcp"><h2 className="text-3xl font-medium">MCP endpoint</h2>
              <p className="mt-3 text-lg text-muted">Send JSON-RPC 2.0 requests over HTTP POST with a bearer key. Supported methods: <code>initialize</code>, <code>tools/list</code>, <code>tools/call</code>, <code>prompts/list</code>, <code>prompts/get</code>, <code>ping</code>.</p>
              <div className="mt-4"><Code>{`curl ${MCP_URL} \\
  -H "Authorization: Bearer tb_YOUR_KEY" \\
  -H "content-type: application/json" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"HTTP_GET","arguments":{"url":"https://example.com"}}}'`}</Code></div></div>
            <div id="actions"><h2 className="text-3xl font-medium">Actions</h2>
              <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm"><thead><tr className="mono-label border-b border-line text-muted"><th className="py-3 font-normal">Action</th><th className="font-normal">Risk</th><th className="font-normal">Credits</th><th className="font-normal">Description</th></tr></thead>
                <tbody>{actions.map((a) => <tr key={a.slug} className="border-b border-line"><td className="py-3 pr-3 font-mono text-[0.8rem]">{a.slug}</td><td>{a.risk}</td><td>{a.credits}</td><td className="text-muted">{a.description}</td></tr>)}</tbody></table></div></div>
            <div id="policy"><h2 className="text-3xl font-medium">Permissions</h2>
              <p className="mt-3 text-lg text-muted">Each action resolves to <b>Allow</b>, <b>Ask</b> or <b>Block</b>. Defaults: read → allow, write → ask, destructive → block. Calls that need approval return a pending message and appear in <b>Dashboard → Approvals</b>.</p></div>
            <div id="errors"><h2 className="text-3xl font-medium">Errors</h2>
              <p className="mt-3 text-lg text-muted">Tool results set <code>isError</code> when an action is blocked, invalid, over your credit limit or fails upstream. Authentication failures return HTTP 401.</p></div>
          </div>
        </Wrap>
      </section>
    </SiteShell>
  );
}
