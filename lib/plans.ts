export type Plan = {
  id: "free" | "starter" | "growth" | "scale";
  name: string;
  price: number;
  credits: number; // monthly credits
  blurb: string;
  features: string[];
  link?: string;
  popular?: boolean;
};

// Payment links come from env (public Stripe Payment Links). Defaults are the test links supplied for this project.
export const STRIPE_LINKS = {
  starter: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00",
  growth: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01",
  scale: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02",
};

export const BILLING_PERIOD_LABEL = "/ month"; // adjust if your Stripe prices are one-time

export const plans: Plan[] = [
  { id: "free", name: "Free", price: 0, credits: 200, blurb: "Try ToolBridge with your own AI.", features: ["200 credits per month", "2 connected accounts", "1 API key", "Allow / Ask / Block rules", "Activity log (7 days)"] },
  { id: "starter", name: "Starter", price: 47, credits: 5000, blurb: "For individuals running real workflows.", features: ["5,000 credits per month", "10 connected accounts", "5 API keys", "Approvals inbox", "Activity log (30 days)", "Email support"], link: STRIPE_LINKS.starter },
  { id: "growth", name: "Growth", price: 57, credits: 15000, popular: true, blurb: "For small teams that share skills and accounts.", features: ["15,000 credits per month", "Unlimited connected accounts", "25 API keys", "Skills library", "Activity log (90 days)", "Priority support"], link: STRIPE_LINKS.growth },
  { id: "scale", name: "Scale", price: 97, credits: 50000, blurb: "For teams deploying agents across the company.", features: ["50,000 credits per month", "Unlimited accounts and keys", "Skills library", "Activity log (1 year)", "Priority support"], link: STRIPE_LINKS.scale },
];

export const planById = (id?: string | null) => plans.find((p) => p.id === id) ?? plans[0];

// Map a completed checkout amount (in cents) to a plan when a payment link id is not configured.
export function planFromAmount(cents: number | null | undefined) {
  return plans.find((p) => p.price * 100 === cents);
}
