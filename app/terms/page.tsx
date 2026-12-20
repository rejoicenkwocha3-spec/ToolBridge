import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/Shell";
import { Wrap } from "@/components/marketing/Section";

export const metadata: Metadata = { title: "Terms of service" };
export default function Page() {
  return (
    <SiteShell banner={false}>
      <section data-nav-theme="light" className="bg-white pb-24 pt-[72px]">
        <Wrap className="max-w-3xl pt-24">
          <h1 className="h-display text-5xl">Terms of service</h1>
          <p className="mt-6 rounded-lg bg-panel p-4 text-sm text-muted">Template text. Have your counsel review and replace this before launch.</p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
            <p>This page describes how ToolBridge (terms) applies to your use of the service, including account data, connected-app credentials, usage logs and billing information processed on your behalf.</p>
            <p>Connected-app credentials are encrypted at rest. Activity logs are retained according to your plan. Payments are processed by Stripe and ToolBridge does not store card numbers.</p>
            <p>Contact us through the contact page for questions or requests.</p>
          </div>
        </Wrap>
      </section>
    </SiteShell>
  );
}
