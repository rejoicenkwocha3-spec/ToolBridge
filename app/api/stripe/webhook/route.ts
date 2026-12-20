import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { createAdminClient } from "@/lib/supabase/server";
import { planFromAmount, plans } from "@/lib/plans";

export const dynamic = "force-dynamic";

function verify(payload: string, header: string, secret: string) {
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  if (!parts.t || !parts.v1) return false;
  if (Math.abs(Date.now() / 1000 - Number(parts.t)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${parts.t}.${payload}`).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(parts.v1);
  return a.length === b.length && timingSafeEqual(a, b);
}

// Stripe → Dashboard → Developers → Webhooks → endpoint https://YOUR_DOMAIN/api/stripe/webhook, event: checkout.session.completed
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature") || "", secret)) return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const event = JSON.parse(raw);
  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") return NextResponse.json({ received: true });
  const s = event.data.object;
  if (s.payment_status !== "paid") return NextResponse.json({ received: true });
  const userId: string | undefined = s.client_reference_id;
  const plan = planFromAmount(s.amount_total) ?? plans.find((p) => p.link && s.payment_link && p.link.includes(s.payment_link));
  if (!userId || !plan || plan.id === "free") return NextResponse.json({ received: true, ignored: true });
  const db = createAdminClient();
  const { error } = await db.from("subscriptions").upsert(
    { user_id: userId, plan: plan.id, status: "active", amount_cents: s.amount_total, stripe_session_id: s.id, stripe_customer_id: s.customer },
    { onConflict: "stripe_session_id" },
  );
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await db.from("notifications").insert({ user_id: userId, title: `${plan.name} plan activated`, body: `Your ${plan.credits.toLocaleString()} monthly credits are now available.` });
  return NextResponse.json({ received: true });
}
