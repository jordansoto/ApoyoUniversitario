# AGENTS.md

## Cursor Cloud specific instructions

### Overview

ApoyoUniversitario is a Next.js 16 web application using TypeScript, Tailwind CSS v4, and the App Router (`src/app/`). Package manager is **pnpm**.

### Common Commands

See `package.json` `scripts` section. Key commands:

| Task | Command |
|------|---------|
| Dev server | `pnpm dev` (port 3000) |
| Lint | `pnpm lint` |
| Build | `pnpm build` |
| Prod server | `pnpm start` |

### Notes

- The dev server runs on port 3000 by default. Use `--port <N>` to change.
- Hot module replacement (HMR) is enabled via Turbopack; file saves auto-refresh the browser.
- No external services (databases, caches, etc.) are required to run the app.
- ESLint config is in `eslint.config.mjs` (flat config format, ESLint 9).
