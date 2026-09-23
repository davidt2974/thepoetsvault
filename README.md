# The Poet's Vault

This repository is the **site control plane** for [`thepoetsvault.com`](https://thepoetsvault.com)
(see [`AGENTS.md`](./AGENTS.md) and `.cursor/rules/poets-vault.mdc`). Live site work
happens through the Novamira MCP connector — this repo holds operating rules,
content/commerce workflow docs, scripts, and intentional exports.

It also ships a small **local companion web app** — a poem library and reader — so
the environment is runnable, testable, and demoable end to end without touching the
live site.

## Local companion app

A modern single-page app for browsing, reading, and curating poems. Browse the
vault, search by title / author / tag, read a poem in a distraction-free reader,
and add your own verse. Built with [Vite](https://vite.dev),
[React](https://react.dev) 19, and TypeScript.

### Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server at http://localhost:5173
```

### Available scripts

| Script              | Description                                       |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server with hot reload.        |
| `npm run build`     | Type-check (`tsc -b`) and build for production.    |
| `npm run preview`   | Preview the production build locally.             |
| `npm run lint`      | Lint the codebase with oxlint.                    |
| `npm run typecheck` | Run the TypeScript project-reference type-check.  |
| `npm test`          | Run the Vitest unit suite once.                   |

### Project structure

```
src/
  components/     React components (poem card, reader, add form)
  data/           Public-domain seed poems that populate the vault
  lib/            Pure helpers (slugify, filter, validation) + unit tests
  types.ts        Shared domain types
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment: it runs
`npm ci` on setup to install dependencies and launches the dev server
(`npm run dev`) in a persistent terminal so the app is reachable while an agent
works.
