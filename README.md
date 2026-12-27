# Zondex MCP server

[Zondex](https://zondex.io/?utm_source=github&utm_medium=readme&utm_campaign=zondex-mcp) is a catalog of 37,475,488 live websites with platform, detected technologies, hosting country, mail provider and the SaaS services named in DNS TXT and SPF records. This server lets an AI agent count websites that match a filter and look up one domain.

- **Remote endpoint (Streamable HTTP):** `https://zondex.io/mcp/`
- **Official MCP Registry:** `io.github.blureshot/zondex`
- **API and MCP docs:** https://zondex.io/api/?utm_source=github&utm_medium=readme&utm_campaign=zondex-mcp
- **Pricing:** https://zondex.io/pricing/?utm_source=github&utm_medium=readme&utm_campaign=zondex-mcp
- **Auth:** optional `Authorization: Bearer zv_live_...`. Without a key the tools work with masked contacts.

## Tools

| Tool | What it does | Key needed |
| --- | --- | --- |
| `count_domains` | Exact number of websites for a filter: `platform`, `country`, `mx`, `dns_saas`, `has_email`. Returns the count and export prices | No, free |
| `lookup_domain` | One catalog record for a domain: platform, technologies, hosting country, mail provider and scan date | No. With a key and credits: all 40 fields and full public contacts |

`dns_saas` accepts up to 12 of 51 services, for example `zendesk`, `hubspot`, `salesforce`, `stripe`, `google_workspace_spf` or `microsoft_verified`. A website must have all of them.

## Free and paid

| | Without a key | With a paid key |
| --- | --- | --- |
| Rate limit | 15 tool calls per 10 minutes per IP | 150 per 10 minutes, 450 on Agency |
| `count_domains` | Free | Free |
| `lookup_domain` | Catalog record, contacts masked | All 40 fields, 1 credit per new domain in 24 hours. Repeats and misses are free |

1 credit = 1 website. Monthly plans: Starter $29 for 5,000 credits, Pro $79 for 25,000, Agency $199 for 100,000. One-time packs: $19 for 2,000 credits, $49 for 7,500. Every plan includes the REST API and this MCP server. Full lead lists are built and exported in [Lead Explorer](https://zondex.io/app/explore/?utm_source=github&utm_medium=readme&utm_campaign=zondex-mcp).

## Connect

### Remote (recommended)

Claude Code:

```bash
claude mcp add --transport http zondex https://zondex.io/mcp/
# with a key:
claude mcp add --transport http zondex https://zondex.io/mcp/ --header "Authorization: Bearer $ZONDEX_API_KEY"
```

Cursor (`~/.cursor/mcp.json`) or Claude Code (`.mcp.json`):

```json
{
  "mcpServers": {
    "zondex": {
      "type": "http",
      "url": "https://zondex.io/mcp/",
      "headers": {
        "Authorization": "Bearer zv_live_YOUR_KEY"
      }
    }
  }
}
```

VS Code (`.vscode/mcp.json`):

```json
{
  "servers": {
    "zondex": {
      "type": "http",
      "url": "https://zondex.io/mcp/",
      "headers": {
        "Authorization": "Bearer ${input:zondex-key}"
      }
    }
  },
  "inputs": [
    {
      "id": "zondex-key",
      "type": "promptString",
      "description": "Zondex API key",
      "password": true
    }
  ]
}
```

Codex (`~/.codex/config.toml`):

```toml
[mcp_servers.zondex]
url = "https://zondex.io/mcp/"
bearer_token_env_var = "ZONDEX_API_KEY"
```

OpenCode (`opencode.json`):

```json
{
  "mcp": {
    "zondex": {
      "type": "remote",
      "url": "https://zondex.io/mcp/",
      "headers": {
        "Authorization": "Bearer {env:ZONDEX_API_KEY}"
      }
    }
  }
}
```

Claude (claude.ai, Desktop): Settings, Connectors, Add custom connector, URL `https://zondex.io/mcp/`.

### Cline

Cline can install this server from [llms-install.md](llms-install.md). It adds the remote endpoint to `cline_mcp_settings.json` with `"type": "streamableHttp"`.

### Local stdio (for clients without remote MCP support)

This repository contains a small stdio bridge to the hosted server, built on [mcp-remote](https://github.com/geelen/mcp-remote):

```json
{
  "mcpServers": {
    "zondex": {
      "command": "npx",
      "args": [
        "-y",
        "github:blureshot/zondex-mcp"
      ],
      "env": {
        "ZONDEX_API_KEY": "zv_live_YOUR_KEY"
      }
    }
  }
}
```

`ZONDEX_API_KEY` is optional. `ZONDEX_MCP_URL` overrides the endpoint.

### Gemini CLI

```bash
gemini extensions install https://github.com/blureshot/zondex-mcp
```

The extension manifest `gemini-extension.json` connects Gemini CLI to the remote endpoint.

## Example prompts

- What does buffer.com run on, and which mail provider does it use?
- How many Shopify stores are hosted in the US?
- How many websites have Zendesk in their DNS records and use Google for mail?

## Quick test

```bash
node test/check-remote.mjs
# or with curl:
curl -s -X POST https://zondex.io/mcp/ -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Data and limits

The server is stateless and read only. Data comes from scans of public websites and public DNS records. Emails are business addresses that each website publishes. Zondex does not provide personal contacts, job titles or email verification.

Python SDK: `pip install zondex` ([source](https://github.com/blureshot/zondex-python)).

Support: support@zondex.io

## License

MIT for the code in this repository. The hosted service has its own terms: https://zondex.io/terms/
