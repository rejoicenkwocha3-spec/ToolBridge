import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { SiteShell } from "@/components/marketing/Shell";
import { Accent, Heading, Sub, Wrap } from "@/components/marketing/Section";
import { Cta } from "@/components/marketing/Cta";
import { plans, BILLING_PERIOD_LABEL } from "@/lib/plans";
import { checkoutUrl } from "@/lib/checkout";
import { getSessionUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Pricing", description: "Simple plans with a monthly credit allowance. Start free." };
export const dynamic = "force-dynamic";

const rows: [string, string[]][] = [
  ["Monthly credits", ["200", "5,000", "15,000", "50,000"]],
  ["Connected accounts", ["2", "10", "Unlimited", "Unlimited"]],
  ["API keys", ["1", "5", "25", "Unlimited"]],
  ["Allow / Ask / Block rules", ["✓", "✓", "✓", "✓"]],
  ["Approvals inbox", ["✓", "✓", "✓", "✓"]],
  ["Skills library", ["✓", "✓", "✓", "✓"]],
  ["Activity history", ["7 days", "30 days", "90 days", "1 year"]],
  ["Support", ["Docs", "Email", "Priority", "Priority"]],
];

const faqs = [
  ["What is a credit?", "A credit is the unit of usage. A simple read action uses 1 credit and actions that write or run AI use 2."],
  ["What happens when I run out of credits?", "Calls are refused with a clear message until your allowance resets next month or you upgrade."],
  ["How do I upgrade?", "Choose a plan and complete checkout on Stripe. Your plan activates automatically once Stripe confirms the payment."],
  ["Can I change plans later?", "Yes. Contact support and we will adjust your plan."],
];

export default async function Pricing() {
  const user = await getSessionUser();
  return (
    <SiteShell banner={false}>
      <section data-nav-theme="light" className="bg-white pb-24 pt-[72px]">
        <Wrap className="pt-24 text-center">
          <Heading as="h1">Simple pricing that <Accent>scales with you</Accent></Heading>
          <Sub>Start free. Upgrade when your AI is doing real work.</Sub>
          <div className="mt-16 grid gap-5 text-left md:grid-cols-2 xl:grid-cols-4">
            {plans.map((p) => {
              const href = p.id === "free" ? (user ? "/dashboard" : "/signup") : checkoutUrl(p, user)!;
              return (
                <div key={p.id} className={"relative flex flex-col rounded-2xl border p-8 " + (p.popular ? "border-accent shadow-xl ring-1 ring-accent" : "border-line")}>
                  {p.popular && <span className="mono-label absolute -top-3 left-8 bg-accent px-3 py-1 text-white">Most popular</span>}
                  <h3 className="text-2xl font-medium">{p.name}</h3>
                  <p className="mt-2 min-h-12 text-muted">{p.blurb}</p>
                  <div className="mt-6 flex items-end gap-1"><span className="h-display text-6xl">${p.price}</span>{p.price > 0 && <span className="mb-2 text-muted">{BILLING_PERIOD_LABEL}</span>}</div>
                  <Link href={href} className={"btn mt-7 " + (p.popular ? "btn-accent" : "btn-solid-dark")}>{p.id === "free" ? "Get started free" : `Choose ${p.name}`}</Link>
                  <ul className="mt-8 space-y-3">
                    {p.features.map((f) => <li key={f} className="flex gap-3"><Check size={18} className="mt-0.5 shrink-0 text-accent" /><span>{f}</span></li>)}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-muted">Payments are processed securely by Stripe. Plans activate after Stripe confirms payment.</p>
        </Wrap>
      </section>

      <section data-nav-theme="light" className="border-t border-line bg-white py-24">
        <Wrap>
          <h2 className="h-display text-4xl sm:text-5xl">Compare plans</h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead><tr className="mono-label border-b border-line text-muted"><th className="py-4 pr-4 font-normal"></th>{plans.map((p) => <th key={p.id} className="py-4 font-normal">{p.name}</th>)}</tr></thead>
              <tbody>{rows.map(([label, vals]) => (
                <tr key={label} className="border-b border-line"><td className="py-4 pr-4 font-medium">{label}</td>{vals.map((v, i) => <td key={i} className="py-4 text-muted">{v}</td>)}</tr>
              ))}</tbody>
            </table>
          </div>
        </Wrap>
      </section>

      <section data-nav-theme="light" className="border-t border-line bg-panel py-24">
        <Wrap className="max-w-4xl">
          <h2 className="h-display text-4xl sm:text-5xl">Pricing questions</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-6"><summary className="flex cursor-pointer list-none justify-between text-xl font-medium">{q}<span className="text-2xl text-muted transition group-open:rotate-45">+</span></summary><p className="mt-3 text-lg text-muted">{a}</p></details>
            ))}
          </div>
        </Wrap>
      </section>

      <section data-nav-theme="dark" className="bg-[#0c0c0c] py-24 text-center text-white">
        <Wrap>
          <Heading dark>Need something <span className="text-accent-soft">bigger?</span></Heading>
          <Sub dark>Custom limits and dedicated support for larger teams. Talk to us.</Sub>
          <div className="mt-10 flex flex-wrap justify-center gap-3"><Link href="/contact" className="btn btn-solid-light">Talk to sales</Link><Link href="/signup" className="btn btn-outline-light">Get started</Link></div>
        </Wrap>
      </section>
    </SiteShell>
  );
}
