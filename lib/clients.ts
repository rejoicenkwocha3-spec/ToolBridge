import { SITE_URL } from "@/lib/env";

export const MCP_URL = `${SITE_URL.replace(/\/$/, "")}/api/mcp`;
export type ClientDef = { id: string; name: string; mono: string; color: string; action: "install" | "prompt" | "url"; copy?: string; steps: string[] };

const prompt = `Add a remote MCP server to yourself.\nName: toolbridge\nURL: ${MCP_URL}\nHeader: Authorization: Bearer <YOUR_TOOLBRIDGE_API_KEY>\nThen list its tools and confirm they load.`;

export const clients: ClientDef[] = [
  { id: "claude", name: "Claude", mono: "C", color: "#d97757", action: "install", steps: ["Open Settings → Connectors → Add custom connector.", `Paste ${MCP_URL} as the server URL.`, "Add the header Authorization: Bearer <your API key> if your client supports custom headers.", "Start a chat and ask Claude to use ToolBridge."] },
  { id: "chatgpt", name: "ChatGPT", mono: "G", color: "#10a37f", action: "install", steps: ["Enable developer mode in Settings → Connectors.", "Create a connector with the MCP URL.", "Provide your API key as the bearer token.", "Select the connector in a new chat."] },
  { id: "codex", name: "Codex", mono: "Cx", color: "#6366f1", action: "install", steps: ["Open your Codex MCP configuration.", `Add a server named toolbridge with URL ${MCP_URL}.`, "Set the Authorization header to Bearer <your API key>.", "Restart the session."] },
  { id: "cursor", name: "Cursor", mono: "Cu", color: "#111111", action: "install", steps: ["Open Settings → MCP → Add new server.", `Use URL ${MCP_URL}.`, "Add the header Authorization: Bearer <your API key>.", "Enable the server."] },
  { id: "grok", name: "Grok Bot", mono: "Gk", color: "#000000", action: "install", steps: ["Open the bot's tool settings.", "Add a remote MCP server using the ToolBridge URL.", "Supply your API key as a bearer token."] },
  { id: "hermes", name: "Hermes", mono: "H", color: "#7c3aed", action: "prompt", copy: prompt, steps: ["Copy the prompt and paste it into your agent.", "Replace the placeholder with your API key."] },
  { id: "openclaw", name: "OpenClaw", mono: "O", color: "#dc2626", action: "prompt", copy: prompt, steps: ["Copy the prompt and paste it into your agent.", "Replace the placeholder with your API key."] },
  { id: "mcp", name: "Any MCP client", mono: "M", color: "#0000d6", action: "url", copy: MCP_URL, steps: ["Choose streamable HTTP as the transport.", `Use ${MCP_URL} as the endpoint.`, "Send Authorization: Bearer <your API key> with every request."] },
];
