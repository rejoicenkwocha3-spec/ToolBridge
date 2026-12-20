import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export function GET() {
  return NextResponse.json({
    ok: true,
    supabase: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    serviceRole: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    vault: !!process.env.CREDENTIAL_ENCRYPTION_KEY,
    gemini: !!process.env.GEMINI_API_KEY,
    stripeWebhook: !!process.env.STRIPE_WEBHOOK_SECRET,
  });
}
