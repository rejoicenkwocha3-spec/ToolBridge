import type { Plan } from "@/lib/plans";

/** Stripe Payment Link with the user's id attached so the verified webhook can activate the right account. */
export function checkoutUrl(plan: Plan, user: { id: string; email?: string | null } | null) {
  if (!plan.link) return null;
  if (!user) return `/signup?plan=${plan.id}`;
  const u = new URL(plan.link);
  u.searchParams.set("client_reference_id", user.id);
  if (user.email) u.searchParams.set("prefilled_email", user.email);
  return u.toString();
}
