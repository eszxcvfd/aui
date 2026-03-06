# Story 1.1 - README Command Parity Matrix

As-of: 2026-03-05
Source files:
- README.md
- package.json

## Matrix

| README Command | README Line | Current State | Evidence | Notes |
|---|---:|---|---|---|
| `pnpm install` | 142 | Available (package manager command) | Standard pnpm install flow | Not a package script; still valid bootstrap command. |
| `pnpm prisma migrate dev` | 183 | Available (CLI passthrough) | `README.md` + Prisma dependency present | Runs Prisma CLI via pnpm; not listed in `scripts`. |
| `pnpm prisma db seed` | 184 | Available (conditional) | `README.md` + Prisma dependency present | Requires seed implementation to exist. |
| `pnpm dev` | 191 | Available | `package.json` scripts.dev | Maps to `next dev`. |
| `pnpm workers:dev` | 194 | Missing | Not present in `package.json` scripts | Causes command drift for worker local run. |
| `pnpm test` | 205 | Missing | Not present in `package.json` scripts | README promises Vitest command not yet wired. |
| `pnpm test:watch` | 208 | Missing | Not present in `package.json` scripts | README promises watch command not yet wired. |
| `pnpm test:e2e` | 211 | Missing | Not present in `package.json` scripts | README promises Playwright command not yet wired. |
| `pnpm test:e2e:ui` | 214 | Missing | Not present in `package.json` scripts | README promises Playwright UI command not yet wired. |
| `pnpm build:workers` | 230 | Missing | Not present in `package.json` scripts | README deploy section references worker build script not yet wired. |

## Package Script Inventory

Current `package.json` scripts:
- `dev`
- `build`
- `start`
- `lint`
- `scan:secrets`

## Outcome

Parity check complete. README currently mixes:
- runnable commands (`pnpm dev`, Prisma CLI passthrough)
- missing script commands (`workers:dev`, `test*`, `build:workers`)

This artifact feeds decision task `bd-yab.6.2`.
