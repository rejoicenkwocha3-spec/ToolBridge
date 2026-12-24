# Deploying ToolBridge on Hostinger

ToolBridge is a Next.js (Node.js) app, so it needs **Hostinger Node.js hosting** (Business/Cloud web hosting with "Node.js Web App", or a VPS). Plain static/PHP shared hosting will not work. No Vercel-specific config is used.

## 1. Supabase (once)
1. Supabase → SQL Editor → paste `supabase/migrations/0001_init.sql` → Run.
2. Authentication → URL Configuration: **Site URL** = your domain; add `https://your-domain.com/auth/callback` to Redirect URLs.
3. Settings → API: copy the `service_role` key (secret).

## 2. Hostinger hPanel → Websites → Add website → **Node.js Apps**
1. Import from GitHub: `rejoicenkwocha3-spec/ToolBridge`, branch `main` (merge `claude/relaxed-gauss-o5h8k5` first).
2. Framework preset: **Next.js** (or "Other"). Node version: **20 or 22**.
3. Build command: `npm install && npm run build`
4. Start command: `npm start` (runs `node server.js`, which honours Hostinger's `PORT`).
5. Entry file: `server.js`.
6. Environment variables: add everything from `.env.example` (Settings → Environment). `NEXT_PUBLIC_*` values must be set **before** the build.
7. Deploy, then attach your domain and enable the free SSL certificate.

## 3. Stripe webhook (needed for plans to activate)
Stripe → Developers → Webhooks → Add endpoint `https://your-domain.com/api/stripe/webhook`, event `checkout.session.completed`. Put the signing secret in `STRIPE_WEBHOOK_SECRET` and redeploy/restart.
A redirect back from Stripe does **not** activate a plan; only the signed webhook does.

## 4. Verify
Open `https://your-domain.com/api/health` — every flag should be `true` (gemini/stripeWebhook may be `false` if you did not configure them).

## VPS alternative
```
git clone … && cd ToolBridge && npm ci && npm run build
PORT=3000 pm2 start server.js --name toolbridge
```
Put Nginx/Caddy in front for HTTPS.

## Troubleshooting
- **`GLIBC_2.29 not found` / `@next/swc-linux-x64-gnu` in the build log:** Hostinger's build server has an old glibc, so Next falls back to its WASM compiler. This project is pinned to Next 15 (webpack) for that reason; Next 16's Turbopack cannot build with the WASM fallback. Do not upgrade to Next 16 on this host.
- Use Node 20 or 22 in the Hostinger app settings.
