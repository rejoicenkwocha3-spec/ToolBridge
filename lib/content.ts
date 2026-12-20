export type Feature = { title: string; body: string };
export type PageDef = {
  slug: string;
  group: "products" | "solutions" | "resources";
  name: string;
  tagline: string; // nav description
  eyebrow: string;
  headline: string;
  accent: string; // highlighted words in headline
  intro: string;
  features: Feature[];
  steps?: Feature[];
  faq?: { q: string; a: string }[];
};

export const products: PageDef[] = [
  {
    slug: "tools", group: "products", name: "Tools", tagline: "Right action, picked for the task",
    eyebrow: "Products / Tools", headline: "Your AI finds the", accent: "right tool every time",
    intro: "Instead of loading thousands of action definitions into a model's context, ToolBridge searches a typed catalog and hands the AI only the handful of actions that fit the job.",
    features: [
      { title: "Search-first discovery", body: "The model describes what it wants to do; ToolBridge returns the best-matching actions with their schemas, so context stays small and accurate." },
      { title: "Typed inputs and outputs", body: "Every action has a validated schema. Bad arguments are rejected with a clear message before anything touches your apps." },
      { title: "One catalog, many apps", body: "Code hosting, chat, documents, HTTP and more behind a single interface, with a catalog you can extend with your own HTTP actions." },
      { title: "Works in any client", body: "Expose the catalog over MCP or call it through the REST API from your own agent code." },
    ],
    steps: [
      { title: "Ask", body: "Your AI states the goal in plain language." },
      { title: "Match", body: "ToolBridge ranks actions and returns the best fits." },
      { title: "Run", body: "The action executes with your connected account and policy." },
    ],
  },
  {
    slug: "accounts", group: "products", name: "Accounts", tagline: "Connect once, use everywhere",
    eyebrow: "Products / Accounts", headline: "Connect your accounts", accent: "without sharing passwords",
    intro: "Link the apps your AI needs once. Credentials are encrypted at rest on the server and are never returned to the model or the browser.",
    features: [
      { title: "Encrypted credential vault", body: "Tokens are sealed with AES-256-GCM before they reach the database and are decrypted only at execution time." },
      { title: "Several accounts per app", body: "Keep a work and a personal account side by side and pick which one each task may use." },
      { title: "Revoke in one click", body: "Disconnecting an account deletes its stored credential immediately." },
      { title: "Never exposed to the model", body: "Your AI calls an action by name. It never sees a token, key or password." },
    ],
  },
  {
    slug: "permissions", group: "products", name: "Permissions", tagline: "Allow, ask or block per action",
    eyebrow: "Products / Firewall", headline: "Control exactly what", accent: "your agents can do",
    intro: "Every action has a rule. Reading can run freely, sending can wait for your approval and deleting can be blocked outright.",
    features: [
      { title: "Per-action rules", body: "Choose Allow, Ask or Block for each action of each app. Rules apply to every AI client you connect." },
      { title: "Human approval queue", body: "Actions set to Ask pause and appear in your approvals inbox. Nothing runs until you say so." },
      { title: "Untrusted content stays untrusted", body: "Text returned from apps and web pages is screened for instructions aimed at the model before it is passed back." },
      { title: "Safe defaults", body: "Read actions default to Allow, write actions to Ask and destructive actions to Block." },
    ],
  },
  {
    slug: "skills", group: "products", name: "Skills", tagline: "Proven steps your AI can follow",
    eyebrow: "Products / Skills", headline: "Teach your AI jobs that", accent: "work the first time",
    intro: "A skill is a saved procedure: what to check, which actions to use, and what to avoid. Write it once and every teammate's AI follows it.",
    features: [
      { title: "Reusable playbooks", body: "Capture meeting prep, support triage or weekly reporting as step-by-step instructions." },
      { title: "Shared across the team", body: "Publish a skill to your workspace so everyone's AI gets the same proven approach." },
      { title: "Versioned and editable", body: "Refine a skill as your process changes. The AI always reads the latest published version." },
      { title: "Served over MCP", body: "Skills appear as prompts in compatible clients and through the API." },
    ],
  },
  {
    slug: "instant-tools", group: "products", name: "Instant Tools", tagline: "Pay-per-call tools, ready on demand",
    eyebrow: "Products / Instant Tools", headline: "Tools that are ready", accent: "the moment a task needs them",
    intro: "Some jobs need capabilities that do not belong to any one account, such as fetching a page, summarizing text or transforming data. Instant tools run on demand and count against your credits.",
    features: [
      { title: "No account setup", body: "Call them directly without connecting anything first." },
      { title: "Metered per call", body: "Each call uses credits, visible in your usage dashboard in real time." },
      { title: "Bring your own HTTP", body: "Wrap any REST endpoint as a tool with a typed schema and let your AI call it." },
      { title: "Budgets you control", body: "Plan credit limits stop runaway agents before they become a bill." },
    ],
  },
  {
    slug: "computer", group: "products", name: "Computer", tagline: "A private workspace that runs code",
    eyebrow: "Products / Computer", headline: "Let your AI work in a", accent: "private workspace",
    intro: "Heavy lifting such as parsing, transforming and summarizing happens in an isolated step that returns just the answer, not the raw data, to the conversation.",
    features: [
      { title: "Keep raw data out of context", body: "Large payloads are processed server-side and only the result goes back to the model." },
      { title: "Deterministic calculations", body: "Precision-sensitive steps run as code, not as model guesses." },
      { title: "Isolated execution", body: "Each run is scoped to the requesting user and logged to the audit trail." },
      { title: "Bring your own runtime", body: "Point ToolBridge at your own execution endpoint to run code inside your network." },
    ],
  },
  {
    slug: "mcp-gateway", group: "products", name: "MCP Gateway", tagline: "One endpoint for every AI client",
    eyebrow: "Products / MCP Gateway", headline: "One gateway for", accent: "every AI client",
    intro: "Add a single URL to Claude, ChatGPT, Cursor or any MCP-compatible client and your governed tools appear instantly.",
    features: [
      { title: "Standard MCP over HTTP", body: "Implements tools/list and tools/call with bearer-key authentication." },
      { title: "Per-key scoping", body: "Create separate keys per client or per teammate and revoke any of them independently." },
      { title: "Same rules everywhere", body: "Permissions, approvals and audit apply identically whether a call comes from MCP, REST or the dashboard." },
      { title: "Usage visibility", body: "See which client called which action, when and with what outcome." },
    ],
  },
  {
    slug: "agents-sdk", group: "products", name: "Agent API", tagline: "Build ToolBridge into your own agent",
    eyebrow: "Products / Agent API", headline: "Build ToolBridge into", accent: "your own agent",
    intro: "Shipping an agent to your own customers? Give it the same tools, skills and guardrails, and let your users connect their own accounts.",
    features: [
      { title: "REST endpoints", body: "Search tools, execute actions and fetch results with a simple JSON API." },
      { title: "Per-user connections", body: "Each end user links their own accounts, and calls run against theirs only." },
      { title: "Typed errors", body: "Predictable error shapes for policy blocks, approvals, validation and upstream failures." },
      { title: "Audit built in", body: "Every call is recorded with its caller, inputs summary and outcome." },
    ],
  },
  {
    slug: "enterprise", group: "products", name: "Enterprise", tagline: "Governance for every agent",
    eyebrow: "Products / Enterprise", headline: "Built for", accent: "enterprise deployment",
    intro: "See who each agent acts for, what it can reach and what it is allowed to do, and change it in one place.",
    features: [
      { title: "Identity and policy", body: "Central rules for every user and client, with an Allow, Ask or Block model." },
      { title: "Token custody", body: "Credentials are encrypted and held server-side, never handed to agents." },
      { title: "Execution and audit", body: "Every call is logged with the acting user, scope and result, ready to export." },
      { title: "Custom and internal APIs", body: "Wrap internal services behind typed HTTP actions with the same governance." },
    ],
  },
];

export const solutions: PageDef[] = [
  {
    slug: "teams", group: "solutions", name: "For teams", tagline: "One setup, every teammate's AI",
    eyebrow: "Solutions / Teams", headline: "One setup for", accent: "your whole team",
    intro: "Share connected apps, skills and a usage budget once. Every teammate's AI gets them without repeating the setup.",
    features: [
      { title: "Shared accounts", body: "Connect a shared inbox or workspace once and let approved teammates use it." },
      { title: "Shared skills", body: "Publish proven procedures so everyone's AI works the same way." },
      { title: "Shared budget", body: "One plan, one usage pool, with a clear breakdown of where credits go." },
    ],
  },
  {
    slug: "developers", group: "solutions", name: "For developers", tagline: "Ship agents with tools that work",
    eyebrow: "Solutions / Developers", headline: "Ship agents that", accent: "actually finish the job",
    intro: "Skip building and maintaining integrations. Call one API and get typed actions, governed credentials and logs.",
    features: [
      { title: "Typed actions", body: "Schemas you can trust, with validation on every call." },
      { title: "MCP and REST", body: "Use whichever interface your framework prefers." },
      { title: "Observability", body: "A searchable activity log of every call your agent makes." },
    ],
  },
  {
    slug: "sales", group: "solutions", name: "Sales and RevOps", tagline: "Meeting prep and follow-up",
    eyebrow: "Solutions / Sales", headline: "Walk into every call", accent: "already prepared",
    intro: "Have your AI pull the latest account activity and emails, then save a briefing where your team will find it.",
    features: [
      { title: "Account briefings", body: "Assemble recent activity across your connected apps into one summary." },
      { title: "Follow-up drafts", body: "Draft recaps that wait for your approval before anything is sent." },
      { title: "Pipeline hygiene", body: "Let your AI propose updates while you approve the changes." },
    ],
  },
  {
    slug: "support", group: "solutions", name: "Customer support", tagline: "Triage and answer faster",
    eyebrow: "Solutions / Support", headline: "Answer support emails", accent: "in half the time",
    intro: "Let your AI read the queue, find context and draft replies that follow your playbook, with a person approving every send.",
    features: [
      { title: "Queue triage", body: "Classify and prioritize incoming requests by your own rules." },
      { title: "Playbook replies", body: "Skills keep tone and policy consistent." },
      { title: "Approval before send", body: "Outbound messages pause for review by default." },
    ],
  },
  {
    slug: "engineering", group: "solutions", name: "Engineering", tagline: "Issues, repos and release notes",
    eyebrow: "Solutions / Engineering", headline: "Keep engineering work", accent: "moving automatically",
    intro: "Let your AI read repositories, open issues and post status updates to chat, within the limits you set.",
    features: [
      { title: "Issue triage", body: "Summarize and label new issues, then open follow-ups with approval." },
      { title: "Status updates", body: "Post build and release summaries to your team channel." },
      { title: "Scoped repository access", body: "Use fine-grained tokens and per-action rules." },
    ],
  },
  {
    slug: "enterprise-it", group: "solutions", name: "IT and security", tagline: "Governance without blocking AI",
    eyebrow: "Solutions / IT and Security", headline: "Say yes to AI", accent: "without losing control",
    intro: "Give employees the AI they prefer while IT keeps visibility, policy and an audit trail.",
    features: [
      { title: "Central policy", body: "One place to decide what any agent can reach." },
      { title: "Full audit log", body: "Who, what, when and outcome for every action." },
      { title: "Credential custody", body: "Secrets stay on the server, encrypted at rest." },
    ],
  },
];

export const resources: PageDef[] = [
  {
    slug: "guides", group: "resources", name: "Guides", tagline: "Set up any client in a minute",
    eyebrow: "Resources / Guides", headline: "Set up in", accent: "under a minute",
    intro: "Step-by-step guides for connecting ToolBridge to the AI clients you already use.",
    features: [
      { title: "Claude", body: "Add ToolBridge as a custom connector using your MCP URL and key." },
      { title: "ChatGPT", body: "Add the MCP URL as a connector in developer mode." },
      { title: "Cursor and Codex", body: "Add an entry to your MCP configuration file with a bearer header." },
      { title: "Any MCP client", body: "Point any client that supports streamable HTTP at the gateway endpoint." },
    ],
  },
  {
    slug: "security", group: "resources", name: "Security", tagline: "How we protect your data",
    eyebrow: "Resources / Security", headline: "Secure access,", accent: "always in your control",
    intro: "Decide what your AI can reach and what it can do. ToolBridge keeps the rest out.",
    features: [
      { title: "Your accounts, your rules", body: "Your AI never sees a password. You choose what it can do in each app." },
      { title: "Prompt injections get blocked", body: "Instructions hidden in emails and pages are screened before your AI reads them." },
      { title: "Every action on record", body: "See every action your AI took, in which app, and what needed your OK." },
      { title: "Encryption and isolation", body: "Credentials are encrypted at rest and every table is protected by row-level security." },
    ],
  },
  {
    slug: "changelog", group: "resources", name: "Changelog", tagline: "What shipped recently",
    eyebrow: "Resources / Changelog", headline: "What's", accent: "new",
    intro: "A running record of improvements to ToolBridge.",
    features: [
      { title: "ToolBridge Firewall", body: "Per-action Allow, Ask and Block rules with an approvals inbox." },
      { title: "MCP Gateway", body: "A single MCP endpoint with per-client API keys." },
      { title: "Usage and credits", body: "Real-time credit tracking and plan limits." },
    ],
  },
  {
    slug: "blog", group: "resources", name: "Blog", tagline: "Ideas on agents and access",
    eyebrow: "Resources / Blog", headline: "Notes on building", accent: "useful agents",
    intro: "Short essays on giving AI safe, reliable access to real work.",
    features: [
      { title: "Why agents stall halfway", body: "Missing tools, missing access and missing process are the usual causes." },
      { title: "Designing permissions for AI", body: "Why Allow, Ask and Block beats all-or-nothing access." },
      { title: "Prompt injection in practice", body: "How hostile text in a page or email tries to steer an agent, and how to contain it." },
    ],
  },
  {
    slug: "support", group: "resources", name: "Support", tagline: "Get help from a person",
    eyebrow: "Resources / Support", headline: "We're here", accent: "to help",
    intro: "Questions about setup, billing or security? Send us a message and we'll respond by email.",
    features: [
      { title: "Email support", body: "Use the contact form and we'll reply to the address you provide." },
      { title: "Docs", body: "Setup guides and API reference live in the documentation." },
    ],
  },
];

export const allPages = [...products, ...solutions, ...resources];
export const findPage = (group: string, slug: string) => allPages.find((p) => p.group === group && p.slug === slug);
