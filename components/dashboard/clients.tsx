"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { actions, apps, defaultRule } from "@/lib/catalog";
import { StatusBadge } from "./ui";

const post = async (url: string, body: unknown) => {
  const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  return { ok: r.ok, data: await r.json().catch(() => ({})) };
};

export function ConnectForm() {
  const router = useRouter();
  const live = apps.filter((a) => a.live && a.auth !== "none");
  const [appId, setAppId] = useState(live[0].id);
  const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const app = apps.find((a) => a.id === appId)!;
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget);
    const { ok, data } = await post("/api/connections", { appId, label: f.get("label"), secret: f.get("secret") });
    setBusy(false);
    if (!ok) return setErr(data.error || "Could not connect");
    (e.target as HTMLFormElement).reset(); router.refresh();
  }
  return (
    <form onSubmit={submit} className="card space-y-4 p-6">
      <h2 className="font-medium">Connect an account</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">App</label><select className="input" value={appId} onChange={(e) => setAppId(e.target.value)}>{live.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></div>
        <div><label className="label">Label</label><input name="label" className="input" placeholder="Work" /></div>
      </div>
      <div><label className="label">{app.credentialLabel}</label><input name="secret" type="password" required className="input" autoComplete="off" /><p className="mt-1.5 text-xs text-muted">{app.credentialHint} Stored encrypted; never shown again.</p></div>
      {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
      <button disabled={busy} className="btn btn-solid-dark btn-sm">{busy ? "Connecting…" : "Connect"}</button>
    </form>
  );
}

export function DeleteButton({ table, id, label = "Remove" }: { table: string; id: string; label?: string }) {
  const router = useRouter(); const [busy, setBusy] = useState(false);
  return <button disabled={busy} className="text-sm text-red-600 hover:underline" onClick={async () => { if (!confirm("Are you sure?")) return; setBusy(true); await createClient().from(table).delete().eq("id", id); router.refresh(); }}>{label}</button>;
}

export function PermissionRow({ slug, initial }: { slug: string; initial?: string }) {
  const a = actions.find((x) => x.slug === slug)!;
  const [rule, setRule] = useState(initial ?? defaultRule(a.risk));
  const [err, setErr] = useState("");
  async function set(r: string) {
    const prev = rule; setRule(r); setErr("");
    const supabase = createClient();
    const { data } = await supabase.auth.getUser();
    const { error } = await supabase.from("permissions").upsert({ user_id: data.user!.id, action_slug: slug, rule: r, updated_at: new Date().toISOString() });
    if (error) { setRule(prev); setErr(error.message); }
  }
  const col = { allow: "bg-green-600 text-white", ask: "bg-amber-500 text-white", block: "bg-red-600 text-white" } as Record<string, string>;
  return (
    <div className="flex items-center gap-1 rounded-lg bg-panel p-1">
      {(["allow", "ask", "block"] as const).map((r) => <button key={r} onClick={() => set(r)} aria-pressed={rule === r} className={"rounded-md px-3 py-1.5 text-sm capitalize transition " + (rule === r ? col[r] : "text-muted hover:text-ink")}>{r}</button>)}
      {err && <span className="ml-2 text-xs text-red-600">{err}</span>}
    </div>
  );
}

type Res = { status: string; result?: unknown; error?: string; message?: string; plan?: { slug?: string; reason?: string } };
export function Playground() {
  const router = useRouter();
  const [mode, setMode] = useState<"direct" | "ai">("direct");
  const [slug, setSlug] = useState(actions[4].slug);
  const [args, setArgs] = useState('{\n  "url": "https://example.com"\n}');
  const [prompt, setPrompt] = useState("Read https://example.com and summarize it");
  const [busy, setBusy] = useState(false); const [res, setRes] = useState<Res | null>(null);
  const action = actions.find((a) => a.slug === slug)!;
  const sample = (a: typeof action) => JSON.stringify(Object.fromEntries(Object.entries((a.jsonSchema as { properties: Record<string, { type: string }> }).properties).map(([k, v]) => [k, v.type === "integer" ? 10 : v.type === "object" ? {} : v.type === "array" ? [] : ""])), null, 2);
  async function run() {
    setBusy(true); setRes(null);
    try {
      let body: unknown;
      if (mode === "direct") { let parsed; try { parsed = JSON.parse(args); } catch { setRes({ status: "error", error: "Arguments must be valid JSON" }); setBusy(false); return; } body = { slug, args: parsed }; }
      const { data } = await post(mode === "direct" ? "/api/run" : "/api/agent", mode === "direct" ? body : { prompt });
      setRes(data);
    } catch { setRes({ status: "error", error: "Network error" }); }
    setBusy(false); router.refresh();
  }
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <div className="flex gap-2">{(["direct", "ai"] as const).map((m) => <button key={m} onClick={() => setMode(m)} className={"btn btn-sm " + (mode === m ? "btn-solid-dark" : "btn-outline-dark")}>{m === "direct" ? "Run an action" : "Ask AI"}</button>)}</div>
        {mode === "direct" ? (<>
          <div><label className="label">Action</label><select className="input" value={slug} onChange={(e) => { setSlug(e.target.value); setArgs(sample(actions.find((a) => a.slug === e.target.value)!)); }}>{actions.map((a) => <option key={a.slug} value={a.slug}>{a.slug}</option>)}</select><p className="mt-1.5 text-xs text-muted">{action.description} · {action.credits} credit(s) · risk: {action.risk}</p></div>
          <div><label className="label">Arguments (JSON)</label><textarea className="input !h-48 py-3 font-mono text-sm" value={args} onChange={(e) => setArgs(e.target.value)} spellCheck={false} /></div>
        </>) : (
          <div><label className="label">What should your AI do?</label><textarea className="input !h-40 py-3" value={prompt} onChange={(e) => setPrompt(e.target.value)} /><p className="mt-1.5 text-xs text-muted">Gemini picks one action from the catalog and fills in its arguments. Your permission rules still apply.</p></div>
        )}
        <button onClick={run} disabled={busy} className="btn btn-accent">{busy ? "Running…" : "Run"}</button>
      </div>
      <div className="card p-6">
        <h2 className="font-medium">Result</h2>
        {!res ? <p className="mt-4 text-muted">Output appears here.</p> : (
          <div className="mt-4 space-y-3">
            <StatusBadge s={res.status} />
            {res.plan?.slug && <p className="text-sm text-muted">Chosen action: <span className="font-mono">{res.plan.slug}</span></p>}
            {res.error && <p className="text-sm text-red-700">{res.error}</p>}
            {res.message && <p className="text-sm text-amber-800">{res.message}</p>}
            {res.result !== undefined && <pre className="max-h-96 overflow-auto rounded-lg bg-[#0c0c0c] p-4 font-mono text-xs text-white/90">{JSON.stringify(res.result, null, 2)}</pre>}
          </div>)}
      </div>
    </div>
  );
}

export function ApprovalButtons({ id }: { id: string }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  async function decide(decision: "approve" | "reject") { setBusy(true); const { data } = await post(`/api/approvals/${id}`, { decision }); setBusy(false); if (data.error) setMsg(data.error); router.refresh(); }
  return <div className="flex items-center gap-2"><button disabled={busy} onClick={() => decide("approve")} className="btn btn-accent btn-sm">Approve & run</button><button disabled={busy} onClick={() => decide("reject")} className="btn btn-outline-dark btn-sm">Reject</button>{msg && <span className="text-xs text-red-600">{msg}</span>}</div>;
}

export function KeyManager() {
  const router = useRouter(); const [name, setName] = useState(""); const [key, setKey] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function create(e: React.FormEvent) { e.preventDefault(); setBusy(true); setErr(""); const { ok, data } = await post("/api/keys", { name }); setBusy(false); if (!ok) return setErr(data.error); setKey(data.key); setName(""); router.refresh(); }
  return (
    <div className="card space-y-4 p-6">
      <form onSubmit={create} className="flex flex-wrap items-end gap-3"><div className="min-w-48 flex-1"><label className="label">Key name</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Cursor on my laptop" required /></div><button disabled={busy} className="btn btn-solid-dark btn-sm">Create key</button></form>
      {err && <p className="text-sm text-red-600">{err}</p>}
      {key && <div className="rounded-lg border border-amber-300 bg-amber-50 p-4"><p className="text-sm font-medium">Copy your key now. It will not be shown again.</p><code className="mt-2 block break-all rounded bg-white p-3 font-mono text-sm">{key}</code></div>}
    </div>
  );
}
export function RevokeKey({ id }: { id: string }) {
  const router = useRouter();
  return <button className="text-sm text-red-600 hover:underline" onClick={async () => { if (!confirm("Revoke this key? Clients using it will stop working.")) return; await createClient().from("api_keys").update({ revoked_at: new Date().toISOString() }).eq("id", id); router.refresh(); }}>Revoke</button>;
}

export function SkillForm({ skill }: { skill?: { id: string; title: string; description: string | null; instructions: string; published: boolean } }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget); const supabase = createClient(); const { data } = await supabase.auth.getUser();
    const row = { title: String(f.get("title")), description: String(f.get("description") || ""), instructions: String(f.get("instructions")), published: f.get("published") === "on", updated_at: new Date().toISOString() };
    const { error } = skill ? await supabase.from("skills").update(row).eq("id", skill.id) : await supabase.from("skills").insert({ ...row, user_id: data.user!.id });
    setBusy(false); if (error) return setErr(error.message);
    if (!skill) (e.target as HTMLFormElement).reset(); router.refresh();
  }
  return (
    <form onSubmit={save} className="card space-y-3 p-6">
      <input name="title" required defaultValue={skill?.title} placeholder="Skill title, e.g. Prep for a meeting" className="input" />
      <input name="description" defaultValue={skill?.description ?? ""} placeholder="Short description" className="input" />
      <textarea name="instructions" required rows={6} defaultValue={skill?.instructions} placeholder="Step-by-step instructions your AI should follow…" className="input !h-auto py-3" />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={skill?.published ?? true} /> Publish (available to your AI over MCP)</label>
      {err && <p className="text-sm text-red-600">{err}</p>}
      <button disabled={busy} className="btn btn-solid-dark btn-sm">{skill ? "Save changes" : "Add skill"}</button>
    </form>
  );
}

export function MarkRead() {
  const router = useRouter();
  return <button className="btn btn-outline-dark btn-sm" onClick={async () => { await fetch("/api/notifications", { method: "POST" }); router.refresh(); }}>Mark all read</button>;
}

export function SettingsForms({ name }: { name: string }) {
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  async function profile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(""); setErr("");
    const supabase = createClient(); const full_name = String(new FormData(e.currentTarget).get("name"));
    const { data } = await supabase.auth.getUser();
    const [a, b] = await Promise.all([supabase.auth.updateUser({ data: { full_name } }), supabase.from("profiles").update({ full_name }).eq("id", data.user!.id)]);
    if (a.error || b.error) setErr((a.error || b.error)!.message); else setMsg("Profile saved.");
  }
  async function password(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(""); setErr("");
    const { error } = await createClient().auth.updateUser({ password: String(new FormData(e.currentTarget).get("password")) });
    if (error) setErr(error.message); else { setMsg("Password updated."); (e.target as HTMLFormElement).reset(); }
  }
  return (
    <div className="max-w-xl space-y-6">
      <form onSubmit={profile} className="card space-y-3 p-6"><h2 className="font-medium">Profile</h2><div><label className="label">Full name</label><input name="name" defaultValue={name} className="input" /></div><button className="btn btn-solid-dark btn-sm">Save</button></form>
      <form onSubmit={password} className="card space-y-3 p-6"><h2 className="font-medium">Change password</h2><div><label className="label">New password</label><input name="password" type="password" minLength={8} required className="input" autoComplete="new-password" /></div><button className="btn btn-solid-dark btn-sm">Update password</button></form>
      {msg && <p className="text-sm text-green-700">{msg}</p>}{err && <p className="text-sm text-red-600">{err}</p>}
    </div>
  );
}
