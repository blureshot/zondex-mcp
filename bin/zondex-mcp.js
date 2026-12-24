#!/usr/bin/env node
// Stdio bridge to the hosted Zondex MCP server (https://zondex.io/mcp/) for clients that only run local servers.
// Set ZONDEX_API_KEY to send your key; without it contacts are masked and the rate limit is lower.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const url = process.env.ZONDEX_MCP_URL || "https://zondex.io/mcp/";
const args = [url, "--transport", "http-only"];
if (process.env.ZONDEX_API_KEY) args.push("--header", `Authorization: Bearer ${process.env.ZONDEX_API_KEY}`);

const pkgDir = path.dirname(require.resolve("mcp-remote/package.json"));
const bin = require("mcp-remote/package.json").bin;
const entry = path.join(pkgDir, typeof bin === "string" ? bin : bin["mcp-remote"]);
const child = spawn(process.execPath, [entry, ...args], { stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 0));
