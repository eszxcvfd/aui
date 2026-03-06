# Story 1.2 AC Reconciliation Audit (bd-3kl.1.1)

Date: 2026-03-06
Story: `docs/implementation-artifacts/1-2-database-schema-initial-migration.md`
Bead: `bd-3kl.1.1`

## Objective
Reconcile Story 1.2 acceptance criteria (`AC1-AC3`) with architecture, requirements inventory, and AGENTS contract to freeze mandatory implementation inputs before schema coding.

## AC Traceability Matrix

| AC | Story Requirement | Reconciled References | Mandatory Output for Next Tasks |
|---|---|---|---|
| AC1 | Full Prisma model set (`User`, `Account`, `Session`, `Post`, `Reply`, `Follow`, `Like`, `Tag`, `PostTag`, `FeedItem`, `Notification`, `Report`, `ModerationLog`, `Appeal`) + soft delete rule | `docs/implementation-artifacts/1-2-database-schema-initial-migration.md` (AC1), `docs/planning-artifacts/epics/requirements-inventory.md` (FR08-FR43, ARCH03, ARCH04), `docs/planning-artifacts/architecture/core-architectural-decisions.md` (Soft Delete, Feed/Notification architecture), `AGENTS.md` Sections 4-7 | Implement exact AC1 model list; enforce `deletedAt` on user-generated entities, with explicit exclusions already stated by story (`Session`, `Account`, `ModerationLog`) |
| AC2 | Generate/apply initial migration and verify structure end-to-end | `docs/implementation-artifacts/1-2-database-schema-initial-migration.md` (AC2 + Task 8), `docs/planning-artifacts/architecture/core-architectural-decisions.md` (Data Architecture + CI/CD migration flow), `AGENTS.md` Sections 5, 6, 8 | Migration pipeline must include validate/format/generate/migrate and structural verification evidence (no manual edits in generated migration artifacts) |
| AC3 | Foundation files for env + Prisma Neon adapter singleton | `docs/implementation-artifacts/1-2-database-schema-initial-migration.md` (AC3 + Task 7), `docs/planning-artifacts/architecture/implementation-patterns-consistency-rules.md` (env + prisma singleton conventions), `AGENTS.md` Sections 5.5, 5.6, 6 | Create `src/lib/env.ts` with Zod fail-fast validation and `src/lib/prisma.ts` as single DB client entrypoint using `@prisma/adapter-neon` |

## Reconciled Mandatory Rules (Frozen Inputs)

1. Prisma schema keeps Prisma 7 style already used in repo: datasource URL is handled by `prisma.config.ts`, not hardcoded in `schema.prisma`.
2. Naming contract is fixed: model `PascalCase`, fields `camelCase`, enum names `PascalCase`, enum values `SCREAMING_SNAKE_CASE`.
3. Soft-delete contract is fixed for Story 1.2: include `deletedAt` on user-generated entities; preserve explicit AC exclusions (`Session`, `Account`, `ModerationLog`).
4. Query safety contract is fixed for downstream implementation: user-generated reads must include `deletedAt: null`.
5. Adapter contract is fixed: auth schema must remain compatible with Auth.js adapter fields and uniqueness expectations.
6. Generated artifacts governance is fixed: do not hand-edit generated migration/client files.

## Gaps / Risks Identified During Reconciliation

1. FR33 (`block user`) exists in requirements inventory but is not explicit in AC1 model list. This is tracked as decision gate `bd-3kl.1.5` and must be resolved before deeper model layering.
2. Story requires both moderation auditability and soft-delete policy; `ModerationLog` non-soft-delete exception is preserved as explicit contract, not an omission.
3. Story 1.2 depends on strict boundary adherence from AGENTS contract; violating env/prisma singleton patterns would invalidate AC3 even if schema compiles.

## Result
`bd-3kl.1.1` reconciliation completed with traceability and frozen guardrails for `T1.2+`.
