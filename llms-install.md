# Installing the Zondex MCP server in Cline

Zondex is a hosted remote MCP server. Nothing needs to be built or installed locally.

- Endpoint (Streamable HTTP): `https://zondex.io/mcp/`
- Auth: none for the free tier (15 tool calls per 10 minutes per IP, contacts masked). An API key is optional and goes in the `Authorization` header.

## Steps

1. Open the Cline MCP settings file (`cline_mcp_settings.json`): MCP Servers, Installed, Configure MCP Servers.
2. Add this entry to `mcpServers`:

```json
{
  "mcpServers": {
    "zondex": {
      "type": "streamableHttp",
      "url": "https://zondex.io/mcp/",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

3. With an API key, add a header to the same entry:

```json
"headers": { "Authorization": "Bearer zv_live_YOUR_KEY" }
```

4. Save the file. Cline connects and lists the tools.

## Check

Ask Cline: "What does buffer.com run on, and which mail provider does it use?"

If the client has no remote MCP support, use the local stdio bridge from the README: `npx -y github:blureshot/zondex-mcp` (Node 18+).
