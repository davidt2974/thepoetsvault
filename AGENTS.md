# Agent Guide — The Poet's Vault

## What this project is

A Cursor workspace for operating **The Poet's Vault** (`thepoetsvault.com`) via Novamira MCP.

Use this repo for:

- Site-specific rules and operating notes
- Content / commerce workflow documentation
- Scripts and intentional exports
- Project-scoped MCP configuration

Do **not** assume a full WordPress theme/plugin tree lives here unless it is explicitly added later.

## Primary connector

Project MCP server: `novamira-thepoetsvault-co`  
Endpoint: `https://thepoetsvault.com/wp-json/mcp/novamira-oauth`

Useful ability groups typically include:

- `novamira/memory-*` for durable project memory
- WordPress / WooCommerce content and product abilities
- Elementor content abilities (mind the v4 `e-flexbox` wrapper requirement)

## Start here

1. Read `docs/operations.md`
2. Skim `docs/content-guidelines.md` before writing public copy
3. Check NovaMira project memories for current trackers (especially the weekly pre-order vinyl blog tracker)

## Safety

- Confirm the MCP target is The Poet's Vault before writes.
- Prefer draft creation over direct publish for marketing content.
- Treat memory records as potentially stale until verified live.
