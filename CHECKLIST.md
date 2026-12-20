# Implementation checklist

## Reference audit (composio.dev)
- [x] Homepage audited from 7 supplied screenshots (banner, hero, works-with, finish-what-you-ask, any-AI client grid, halfway, team setup, secure access, build-your-own-agent, enterprise)
- [ ] **composio.dev was blocked by the sandbox network**, so product/solutions/resources/pricing/docs subpages were NOT inspected live. Their structure here is inferred from the nav (Products ▾ Solutions ▾ Resources ▾ Docs Pricing) and is original.
- [x] Demo/mockup panels removed per instruction; replaced with feature cards and Get started / Sign in CTAs. No fake customer logos or metrics.

## Public site
- [x] Banner, adaptive floating header with dropdown menus, search, mobile menu, footer
- [x] Home (10 sections), 9 product pages, 6 solution pages, 5 resource pages, pricing, about, contact (persists to Supabase), docs, privacy, terms
## App
- [x] Auth, dashboard (overview, connections, tools, permissions, playground, approvals, activity, skills, API keys, usage, team, billing, notifications, settings)
## Backend
- [x] Schema + RLS, policy engine, executors, MCP, Stripe webhook, Gemini
## Verification
- [x] `next build` passes, TypeScript clean
- [ ] Live Supabase/Stripe/Gemini flows NOT exercised in the build sandbox (hosts blocked) — test after deploy
