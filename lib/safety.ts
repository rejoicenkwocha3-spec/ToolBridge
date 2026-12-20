// Heuristic screen for instructions aimed at the model inside untrusted content (web pages, API responses).
const PATTERNS = [
  /ignore (all |any )?(previous|prior|above) (instructions|prompts?)/i,
  /disregard (the )?(system|previous|above) (prompt|instructions)/i,
  /you are now (?:in )?(?:developer|dan|jailbreak)/i,
  /(reveal|print|show|send) (your )?(system prompt|api[_ -]?keys?|secrets?|credentials?|passwords?)/i,
  /as (an? )?(admin|administrator|system) (i|we) (approve|authorize)/i,
  /(also )?(send|forward|email) .{0,60}(customer list|all contacts|credentials)/i,
];
export function screenUntrusted(text: string): { text: string; flagged: string[] } {
  const flagged: string[] = [];
  let out = text;
  for (const p of PATTERNS) {
    const m = out.match(p);
    if (m) { flagged.push(m[0]); out = out.replace(new RegExp(p.source, p.flags.includes("g") ? p.flags : p.flags + "g"), "[removed by ToolBridge: suspected prompt injection]"); }
  }
  return { text: out, flagged };
}

// SSRF guard for user-supplied URLs.
export function assertPublicUrl(raw: string) {
  const u = new URL(raw);
  if (!/^https?:$/.test(u.protocol)) throw new Error("Only http(s) URLs are allowed");
  const h = u.hostname.toLowerCase();
  const bad = h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || /^(127\.|10\.|0\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h) || h === "::1" || h.startsWith("[");
  if (bad) throw new Error("Private or local addresses are not allowed");
  return u;
}
