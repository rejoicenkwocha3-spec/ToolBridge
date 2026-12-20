# ToolBridge

A full-stack SaaS that gives any AI secure, governed access to your apps: tool catalog, encrypted account vault, Allow/Ask/Block permissions, approvals inbox, audit log, MCP gateway, API keys, credits and Stripe billing.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Supabase (Auth, Postgres, RLS) · Gemini · Stripe Payment Links.

## Run locally
```
cp .env.example .env.local   # fill in values
npm install
npm run dev
```
Apply `supabase/migrations/0001_init.sql` to your Supabase project first.

## What is real (and what is not)
| Area | Status |
|---|---|
| Sign up / login / logout / password reset, protected `/dashboard` | Implemented (Supabase Auth + middleware) |
| Connections (encrypted tokens, AES-256-GCM) | Implemented for GitHub (token) and Slack (webhook) |
| Executable actions | GitHub list repos/issues/create issue, Slack post, HTTP GET/POST, web page reader, AI summarize/extract |
| Allow / Ask / Block + approvals inbox + audit log | Implemented |
| MCP gateway `/api/mcp` (tools, prompts) with API keys | Implemented |
| Playground incl. "Ask AI" (Gemini picks the action) | Implemented; needs `GEMINI_API_KEY` |
| Credits / usage / plan limits | Implemented (enforced per call) |
| Billing | Stripe Payment Links with `client_reference_id`; plan activates only via **signed webhook** (`/api/stripe/webhook`) |
| Skills (CRUD, served over MCP prompts) | Implemented |
| Other catalog apps (Gmail, Notion, HubSpot, …) | Listed as **Soon**; no executor, cannot be connected |
| OAuth connection flows | Not implemented (token/webhook credentials only) |
| Team invites / shared accounts | Not implemented (workspace record + owner only) |
| "Computer" code sandbox, custom HTTP action builder | Marketed as product concepts; not implemented |
| Audit log export, SSO | Not implemented |

See `DEPLOYMENT-HOSTINGER.md` and `CHECKLIST.md`.

## Security notes
- Service-role key and `CREDENTIAL_ENCRYPTION_KEY` are server-only. The anon key is public by design; RLS protects data.
- Clients cannot `select` `connections.secret_enc` or `api_keys.key_hash` (column grants in the migration).
- API keys are stored as SHA-256 hashes and shown once.
- URL-fetching tools block private/local addresses (SSRF guard); untrusted responses are screened for prompt-injection phrases (heuristic, not a guarantee).
- Pricing displays "/ month"; if your Stripe prices are one-time, change `BILLING_PERIOD_LABEL` in `lib/plans.ts`.
