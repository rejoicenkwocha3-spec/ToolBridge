"use client";
import { useState } from "react";

export function ContactForm({ topic = "Sales" }: { topic?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) setState("done"); else { setState("error"); setMsg(j.error || "Something went wrong."); }
  }
  if (state === "done") return <div className="card p-8 text-lg">Thanks, your message has been sent. We will reply by email.</div>;
  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="name">Name</label><input id="name" name="name" required className="input" /></div>
        <div><label className="label" htmlFor="email">Work email</label><input id="email" type="email" name="email" required className="input" /></div>
      </div>
      <div><label className="label" htmlFor="topic">Topic</label>
        <select id="topic" name="topic" defaultValue={topic} className="input">{["Sales", "Support", "Security", "Billing", "Other"].map((t) => <option key={t}>{t}</option>)}</select></div>
      <div><label className="label" htmlFor="message">Message</label><textarea id="message" name="message" required minLength={5} rows={5} className="input !h-auto py-3" /></div>
      {state === "error" && <p className="text-sm text-red-600">{msg}</p>}
      <button disabled={state === "sending"} className="btn btn-solid-dark w-full">{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
