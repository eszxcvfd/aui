# Story 1.1 Dependency Audit - Extraneous Packages (bd-yab.8)

Date: 2026-03-05  
Updated: 2026-03-06

## Initial Finding (2026-03-05)

- `npm.cmd ls --depth=0` reported extraneous packages:
  - `@emnapi/core`
  - `@emnapi/runtime`
  - `@emnapi/wasi-threads`
  - `@napi-rs/wasm-runtime`
  - `@tybys/wasm-util`

## Reconciliation Commands (2026-03-06)

1. `npm.cmd install --ignore-scripts`
- Result: restored dependency tree after prior `ELSPROBLEMS` state.

2. `npm.cmd ls --depth=0`
- Result: still showed the same 5 extraneous packages.

3. `npm.cmd ls @emnapi/core @emnapi/runtime @emnapi/wasi-threads @napi-rs/wasm-runtime @tybys/wasm-util --all`
- Result: all 5 packages remained top-level extraneous.

4. Lockfile trace (`package-lock.json`)
- Result: package chain points to optional wasm32 artifacts via:
  - `node_modules/@tailwindcss/oxide-wasm32-wasi` (`bundleDependencies`)
  - `node_modules/@unrs/resolver-binding-wasm32-wasi` (depends on `@napi-rs/wasm-runtime`)

5. `npm.cmd prune --omit=optional --ignore-scripts`
- Result: removed 16 packages.

6. `npm.cmd ls --depth=0`
- Result: clean top-level dependency tree, no extraneous entries.

7. Sanity checks:
- `npm.cmd run lint` -> pass
- `npx.cmd tsc --noEmit` -> pass

## Root Cause Analysis (confirmed)

- Extraneous noise came from optional wasm32 package artifacts being present in `node_modules` during prior recovery/install flow.
- These artifacts are not required for the active local platform path and surfaced as top-level extraneous entries.
- A non-destructive cleanup with `npm prune --omit=optional --ignore-scripts` reconciled the install surface to the expected project dependency set.

## Standard Audit Command (canonical)

```bash
npm ls --depth=0
```

## Remediation Command (when extraneous optional artifacts appear)

```bash
npm prune --omit=optional --ignore-scripts
```

## Resolution Status

- `bd-yab.8` acceptance criteria satisfied:
  1) `npm ls --depth=0` now returns clean output (no unexpected extraneous packages).
  2) Root cause documented and evidenced from lockfile/package chain.
  3) Canonical audit command retained in Story 1.1 completion checklist context.

