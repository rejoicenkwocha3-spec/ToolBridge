import type { Metadata } from "next";
import { GroupPage, groupParams } from "@/components/marketing/GroupPage";
import { findPage } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => groupParams("resources");
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = findPage("resources", (await params).slug);
  return { title: p?.name, description: p?.intro };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <GroupPage group="resources" slug={(await params).slug} />;
}
