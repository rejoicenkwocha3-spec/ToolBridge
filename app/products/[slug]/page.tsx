import type { Metadata } from "next";
import { GroupPage, groupParams } from "@/components/marketing/GroupPage";
import { findPage } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => groupParams("products");
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = findPage("products", (await params).slug);
  return { title: p?.name, description: p?.intro };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <GroupPage group="products" slug={(await params).slug} />;
}
