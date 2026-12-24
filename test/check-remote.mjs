// Checks that the hosted Zondex MCP server answers initialize and lists its tools.
// Run: node test/check-remote.mjs (Node 18+, no dependencies).
const url = process.env.ZONDEX_MCP_URL || "https://zondex.io/mcp/";
const headers = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };
if (process.env.ZONDEX_API_KEY) headers.Authorization = `Bearer ${process.env.ZONDEX_API_KEY}`;

async function rpc(id, method, params) {
  const res = await fetch(url, { method: "POST", headers, body: JSON.stringify({ jsonrpc: "2.0", id, method, params }) });
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status}`);
  const text = await res.text();
  const body = text.startsWith("{") ? text : text.split("\n").filter((l) => l.startsWith("data:")).map((l) => l.slice(5)).join("");
  return JSON.parse(body);
}

const init = await rpc(1, "initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "zondex-mcp-test", version: "1.0.0" } });
if (!init.result?.serverInfo) throw new Error("initialize: no serverInfo");
const list = await rpc(2, "tools/list", {});
const names = (list.result?.tools || []).map((t) => t.name);
for (const need of ["count_domains", "lookup_domain"]) {
  if (!names.includes(need)) throw new Error(`tools/list: missing ${need}`);
}
console.log(`ok: ${init.result.serverInfo.name} ${init.result.serverInfo.version}, tools: ${names.join(", ")}`);
