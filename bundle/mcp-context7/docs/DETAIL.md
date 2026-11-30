![An agent looks up library documentation through an MCP server](preview.svg)

# Context7 documentation MCP

Gives the agent a documentation lookup tool: it asks Context7 for the current API of a
library instead of recalling one from training data.

## What it installs

One row, `mcp-context7`, mounting `@deepseek-ai/dsh-mcp-client` with a stdio transport
that runs `npx -y @upstash/context7-mcp`. No JavaScript entry point, no dependencies and
no install scripts, so installing the bundle runs no third-party code.

## What you get

Tools surface to the agent as `mcp__context7__<tool>`. `failOnStartupError: false` keeps a
session usable when `npx` cannot reach the registry on a cold cache.

## Requirements

- `npx` on the Harness PATH.
- Network access to the npm registry the first time the server starts.
