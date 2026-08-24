# The Poets Vault

A small, modern web app for curating and reading a collection of poems. Browse
the vault, search by title, author, or tag, read a poem in a distraction-free
reader, and add your own verse to the collection.

Built with [Vite](https://vite.dev), [React](https://react.dev) 19, and
TypeScript.

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start the dev server at http://localhost:5173
```

## Available scripts

| Script              | Description                                        |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server with hot reload.         |
| `npm run build`     | Type-check (`tsc -b`) and build for production.    |
| `npm run preview`   | Preview the production build locally.              |
| `npm run lint`      | Lint the codebase with oxlint.                     |
| `npm run typecheck` | Run the TypeScript project references type-check.  |
| `npm test`          | Run the Vitest unit suite once.                    |
| `npm run test:watch`| Run Vitest in watch mode.                          |

## Project structure

```
src/
  components/     React components (poem list, reader, add form)
  data/           Seed poems that populate the vault
  lib/            Pure helpers (slugify, filter, validation) + unit tests
  types.ts        Shared domain types
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment: it runs
`npm ci` to install dependencies and launches the dev server (`npm run dev --host`)
in a persistent terminal so the app is reachable while an agent works.
