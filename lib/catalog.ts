import { z } from "zod";

export type Risk = "read" | "write" | "destructive";
export type ActionDef = {
  slug: string; // e.g. GITHUB_LIST_REPOS
  app: string;
  name: string;
  description: string;
  risk: Risk;
  schema: z.ZodObject<z.ZodRawShape>;
  jsonSchema: Record<string, unknown>;
  credits: number;
};
export type AppDef = {
  id: string; name: string; category: string; blurb: string;
  auth: "token" | "webhook" | "none";
  credentialLabel?: string; credentialHint?: string;
  live: boolean;
};

export const apps: AppDef[] = [
  { id: "github", name: "GitHub", category: "Engineering", blurb: "Read repositories and open issues.", auth: "token", credentialLabel: "Personal access token", credentialHint: "Create a fine-grained token at github.com/settings/tokens", live: true },
  { id: "slack", name: "Slack", category: "Communication", blurb: "Post messages through an incoming webhook.", auth: "webhook", credentialLabel: "Incoming webhook URL", credentialHint: "https://hooks.slack.com/services/…", live: true },
  { id: "http", name: "HTTP", category: "Developer", blurb: "Call any public REST endpoint.", auth: "none", live: true },
  { id: "web", name: "Web reader", category: "Instant tools", blurb: "Fetch a page and return its readable text.", auth: "none", live: true },
  { id: "ai", name: "AI tools", category: "Instant tools", blurb: "Summarize or extract data with Gemini.", auth: "none", live: true },
  { id: "gmail", name: "Gmail", category: "Communication", blurb: "Read and send email.", auth: "token", live: false },
  { id: "gcal", name: "Google Calendar", category: "Productivity", blurb: "Find and create events.", auth: "token", live: false },
  { id: "notion", name: "Notion", category: "Productivity", blurb: "Search and create pages.", auth: "token", live: false },
  { id: "hubspot", name: "HubSpot", category: "Sales", blurb: "Contacts, companies and deals.", auth: "token", live: false },
  { id: "linear", name: "Linear", category: "Engineering", blurb: "Issues and projects.", auth: "token", live: false },
  { id: "salesforce", name: "Salesforce", category: "Sales", blurb: "Accounts and opportunities.", auth: "token", live: false },
  { id: "stripe", name: "Stripe", category: "Finance", blurb: "Customers and invoices.", auth: "token", live: false },
];

const obj = (properties: Record<string, unknown>, required: string[] = []) => ({ type: "object", properties, required });

export const actions: ActionDef[] = [
  { slug: "GITHUB_LIST_REPOS", app: "github", name: "List repositories", description: "List repositories for the authenticated GitHub user.", risk: "read", credits: 1,
    schema: z.object({ per_page: z.number().int().min(1).max(50).optional() }),
    jsonSchema: obj({ per_page: { type: "integer", minimum: 1, maximum: 50 } }) },
  { slug: "GITHUB_LIST_ISSUES", app: "github", name: "List issues", description: "List open issues in a repository.", risk: "read", credits: 1,
    schema: z.object({ owner: z.string().min(1), repo: z.string().min(1), per_page: z.number().int().min(1).max(50).optional() }),
    jsonSchema: obj({ owner: { type: "string" }, repo: { type: "string" }, per_page: { type: "integer" } }, ["owner", "repo"]) },
  { slug: "GITHUB_CREATE_ISSUE", app: "github", name: "Create issue", description: "Open a new issue in a repository.", risk: "write", credits: 2,
    schema: z.object({ owner: z.string().min(1), repo: z.string().min(1), title: z.string().min(1).max(256), body: z.string().max(20000).optional() }),
    jsonSchema: obj({ owner: { type: "string" }, repo: { type: "string" }, title: { type: "string" }, body: { type: "string" } }, ["owner", "repo", "title"]) },
  { slug: "SLACK_POST_MESSAGE", app: "slack", name: "Post message", description: "Post a message to the channel bound to the connected webhook.", risk: "write", credits: 1,
    schema: z.object({ text: z.string().min(1).max(4000) }),
    jsonSchema: obj({ text: { type: "string" } }, ["text"]) },
  { slug: "HTTP_GET", app: "http", name: "HTTP GET", description: "Send a GET request to a public URL and return the response.", risk: "read", credits: 1,
    schema: z.object({ url: z.string().url() }),
    jsonSchema: obj({ url: { type: "string", format: "uri" } }, ["url"]) },
  { slug: "HTTP_POST_JSON", app: "http", name: "HTTP POST (JSON)", description: "Send a JSON POST request to a public URL.", risk: "write", credits: 2,
    schema: z.object({ url: z.string().url(), json: z.record(z.string(), z.unknown()) }),
    jsonSchema: obj({ url: { type: "string", format: "uri" }, json: { type: "object" } }, ["url", "json"]) },
  { slug: "WEB_READ_PAGE", app: "web", name: "Read web page", description: "Fetch a public web page and return its readable text.", risk: "read", credits: 1,
    schema: z.object({ url: z.string().url() }),
    jsonSchema: obj({ url: { type: "string", format: "uri" } }, ["url"]) },
  { slug: "AI_SUMMARIZE", app: "ai", name: "Summarize text", description: "Summarize text into a short brief.", risk: "read", credits: 2,
    schema: z.object({ text: z.string().min(1).max(50000), style: z.enum(["brief", "bullets", "executive"]).optional() }),
    jsonSchema: obj({ text: { type: "string" }, style: { type: "string", enum: ["brief", "bullets", "executive"] } }, ["text"]) },
  { slug: "AI_EXTRACT", app: "ai", name: "Extract structured data", description: "Extract fields from text as JSON.", risk: "read", credits: 2,
    schema: z.object({ text: z.string().min(1).max(50000), fields: z.array(z.string()).min(1).max(20) }),
    jsonSchema: obj({ text: { type: "string" }, fields: { type: "array", items: { type: "string" } } }, ["text", "fields"]) },
];

export const defaultRule = (risk: Risk): "allow" | "ask" | "block" => (risk === "read" ? "allow" : risk === "write" ? "ask" : "block");
export const findAction = (slug: string) => actions.find((a) => a.slug === slug);
export const findApp = (id: string) => apps.find((a) => a.id === id);

export function searchActions(query: string, limit = 5) {
  const terms = query.toLowerCase().split(/\W+/).filter(Boolean);
  if (!terms.length) return actions.slice(0, limit);
  return actions
    .map((a) => {
      const hay = `${a.slug} ${a.name} ${a.description} ${a.app}`.toLowerCase();
      return { a, score: terms.reduce((s, t) => s + (hay.includes(t) ? 1 : 0), 0) };
    })
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((x) => x.a);
}
