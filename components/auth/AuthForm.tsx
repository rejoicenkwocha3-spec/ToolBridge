"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy = {
  login: { title: "Sign in to ToolBridge", btn: "Sign in" },
  signup: { title: "Create your free workspace", btn: "Create account" },
  forgot: { title: "Reset your password", btn: "Send reset link" },
  reset: { title: "Choose a new password", btn: "Update password" },
};

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const sp = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [info, setInfo] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(""); setInfo(""); setBusy(true);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") || ""), password = String(f.get("password") || "");
    const supabase = createClient();
    const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(sp.get("next") || "/dashboard"); router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") || "") }, emailRedirectTo: `${origin}/auth/callback?next=/dashboard` } });
        if (error) throw error;
        if (data.session) { router.replace("/dashboard"); router.refresh(); }
        else setInfo("Check your email to confirm your account, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setInfo("If that email has an account, a reset link is on its way.");
      } else {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        router.replace("/dashboard"); router.refresh();
      }
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong"); }
    setBusy(false);
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-between p-6 sm:p-10">
        <Logo size={36} />
        <div className="mx-auto w-full max-w-sm py-12">
          <h1 className="h-display text-4xl">{copy[mode].title}</h1>
          <form onSubmit={submit} className="mt-8 space-y-4">
            {mode === "signup" && <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" className="input" autoComplete="name" /></div>}
            {mode !== "reset" && <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required className="input" autoComplete="email" /></div>}
            {mode !== "forgot" && <div><label className="label" htmlFor="password">{mode === "reset" ? "New password" : "Password"}</label><input id="password" name="password" type="password" required minLength={8} className="input" autoComplete={mode === "login" ? "current-password" : "new-password"} /></div>}
            {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
            {info && <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800">{info}</p>}
            <button disabled={busy} className="btn btn-solid-dark w-full">{busy ? "Please wait…" : copy[mode].btn}</button>
          </form>
          <div className="mt-6 space-y-2 text-sm text-muted">
            {mode === "login" && <><p><Link className="text-accent" href="/forgot-password">Forgot your password?</Link></p><p>New here? <Link className="text-accent" href="/signup">Get started free</Link></p></>}
            {mode === "signup" && <p>Already have an account? <Link className="text-accent" href="/login">Sign in</Link></p>}
            {mode === "forgot" && <p><Link className="text-accent" href="/login">Back to sign in</Link></p>}
          </div>
        </div>
        <p className="text-xs text-muted">By continuing you agree to the <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy policy</Link>.</p>
      </div>
      <div className="relative hidden overflow-hidden bg-[#0c0c0c] text-white lg:flex lg:items-center lg:justify-center">
        <div className="glow absolute inset-0" />
        <div className="relative max-w-md p-10">
          <div className="h-display text-5xl">Give your AI secure access to <span className="bg-accent px-2">every app</span></div>
          <p className="mt-6 text-lg text-white/60">Connect once. Allow, ask or block every action. See everything your AI did.</p>
        </div>
      </div>
    </div>
  );
}
