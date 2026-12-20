import { NextResponse } from "next/server";
import { userFromApiKey } from "@/lib/auth";
import { actions, searchActions } from "@/lib/catalog";
import { createAdminClient } from "@/lib/supabase/server";
import { runAction } from "@/lib/runner";

export const dynamic = "force-dynamic";
const rpc = (id: unknown, result: unknown) => NextResponse.json({ jsonrpc: "2.0", id, result });
const rpcErr = (id: unknown, code: number, message: string) => NextResponse.json({ jsonrpc: "2.0", id, error: { code, message } });

const tools = [
  { name: "toolbridge_search_tools", description: "Search the ToolBridge catalog for actions that fit a goal.", inputSchema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] } },
  ...actions.map((a) => ({ name: a.slug, description: `${a.description} (risk: ${a.risk})`, inputSchema: a.jsonSchema })),
];

export async function GET() {
  return NextResponse.json({ name: "ToolBridge MCP Gateway", transport: "streamable-http (JSON responses)", auth: "Authorization: Bearer <api key>" });
}

export async function POST(req: Request) {
  const user = await userFromApiKey(req).catch(() => null);
  const msg = await req.json().catch(() => null);
  if (!msg) return rpcErr(null, -32700, "Parse error");
  if (!user) return NextResponse.json({ jsonrpc: "2.0", id: msg.id ?? null, error: { code: -32001, message: "Unauthorized: provide a valid ToolBridge API key" } }, { status: 401 });
  const { id, method, params } = msg;
  switch (method) {
    case "initialize":
      return rpc(id, { protocolVersion: params?.protocolVersion || "2025-03-26", capabilities: { tools: {}, prompts: {} }, serverInfo: { name: "toolbridge", version: "0.1.0" } });
    case "notifications/initialized": return new NextResponse(null, { status: 202 });
    case "ping": return rpc(id, {});
    case "tools/list": return rpc(id, { tools });
    case "prompts/list": {
      const { data } = await createAdminClient().from("skills").select("id,title,description").eq("user_id", user.id).eq("published", true);
      return rpc(id, { prompts: (data ?? []).map((s) => ({ name: s.id, title: s.title, description: s.description ?? "" })) });
    }
    case "prompts/get": {
      const { data } = await createAdminClient().from("skills").select("title,instructions").eq("user_id", user.id).eq("id", params?.name).maybeSingle();
      if (!data) return rpcErr(id, -32602, "Unknown skill");
      return rpc(id, { description: data.title, messages: [{ role: "user", content: { type: "text", text: data.instructions } }] });
    }
    case "tools/call": {
      const name: string = params?.name;
      const args = params?.arguments ?? {};
      if (name === "toolbridge_search_tools") {
        const found = searchActions(String(args.query ?? "")).map((a) => ({ name: a.slug, description: a.description, risk: a.risk, inputSchema: a.jsonSchema }));
        return rpc(id, { content: [{ type: "text", text: JSON.stringify(found, null, 2) }] });
      }
      const r = await runAction({ userId: user.id, slug: name, args, source: "mcp" });
      const text = r.status === "success" ? JSON.stringify(r.result, null, 2) : r.status === "pending_approval" ? r.message : r.error;
      return rpc(id, { content: [{ type: "text", text }], isError: r.status === "error" || r.status === "blocked" });
    }
    default: return rpcErr(id, -32601, `Method not found: ${method}`);
  }
}
