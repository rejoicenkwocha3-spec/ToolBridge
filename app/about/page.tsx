import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/Shell";
import { Accent, Heading, Sub, Wrap } from "@/components/marketing/Section";
import { Cta } from "@/components/marketing/Cta";

export const metadata: Metadata = { title: "About" };
const values = [
  ["Access should be governed", "AI that can act needs rules a person can read, change and audit."],
  ["Secrets stay secret", "Credentials live encrypted on the server and never pass through a model."],
  ["Finish the job", "Tools, accounts and process together matter more than any single clever prompt."],
];
export default function About() {
  return (
    <SiteShell banner={false}>
      <section data-nav-theme="light" className="bg-white pb-24 pt-[72px]">
        <Wrap className="pt-24 text-center">
          <Heading as="h1">We help AI <Accent>get work done</Accent></Heading>
          <Sub>ToolBridge exists because AI is only as useful as what it can safely reach. We build the bridge between capable models and the apps where work happens.</Sub>
          <div className="mt-16 grid gap-5 text-left md:grid-cols-3">
            {values.map(([t, d]) => <div key={t} className="card p-8"><h3 className="text-2xl font-medium">{t}</h3><p className="mt-3 text-lg text-muted">{d}</p></div>)}
          </div>
          <div className="mt-14"><Cta /></div>
        </Wrap>
      </section>
    </SiteShell>
  );
}
