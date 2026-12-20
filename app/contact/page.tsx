import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/Shell";
import { Accent, Heading, Wrap } from "@/components/marketing/Section";
import { ContactForm } from "@/components/marketing/ContactForm";

export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (
    <SiteShell banner={false}>
      <section data-nav-theme="light" className="bg-white pb-24 pt-[72px]">
        <Wrap className="grid gap-14 pt-24 lg:grid-cols-2">
          <div>
            <Heading as="h1">Talk to <Accent>our team</Accent></Heading>
            <p className="mt-6 max-w-md text-xl text-muted">Questions about plans, security reviews or deploying ToolBridge across your company? Send us a note.</p>
            <ul className="mt-10 space-y-3 text-lg text-muted"><li>• Sales and enterprise pricing</li><li>• Security questionnaires</li><li>• Setup and billing help</li></ul>
          </div>
          <ContactForm />
        </Wrap>
      </section>
    </SiteShell>
  );
}
