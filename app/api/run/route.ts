import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { runAction } from "@/lib/runner";

export const dynamic = "force-dynamic";
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const { slug, args } = await req.json().catch(() => ({}));
  if (typeof slug !== "string") return NextResponse.json({ error: "slug is required" }, { status: 400 });
  try { return NextResponse.json(await runAction({ userId: user.id, slug, args, source: "dashboard" })); }
  catch (e) { return NextResponse.json({ status: "error", error: e instanceof Error ? e.message : "Server error" }, { status: 500 }); }
}
