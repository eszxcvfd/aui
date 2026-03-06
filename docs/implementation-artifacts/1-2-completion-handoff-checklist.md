# Story 1.2 Completion Criteria & Handoff Checklist (bd-3kl.10.5)

Date: 2026-03-06
Story: `1-2-database-schema-initial-migration`

## Explicit Completion Criteria
Story 1.2 is considered complete when all of the following are true:
1. Prisma schema includes required model surface and enums for Story 1.2 scope.
2. Soft-delete policy is encoded consistently with explicit exclusions (`Account`, `Session`, `ModerationLog`).
3. `src/lib/env.ts` and `src/lib/prisma.ts` exist and match AGENTS foundation constraints.
4. Initial migration is generated and applied successfully.
5. Migration SQL is reviewed for table/index/foreign-key completeness.
6. Structural verification is captured against live database state.
7. Quality gates are run and recorded.
8. Runtime caveats and replay strategy are documented.

## Close-Loop Handoff Checklist
- [x] Contract freeze artifacts written (`T1.1` -> `T1.5`).
- [x] Schema implementation evidence captured for `T2` -> `T8`.
- [x] Migration execution + verification evidence captured for `T9`.
- [x] Lint + TypeScript gates executed and recorded.
- [x] Sprint/story status docs updated to reflect current state.
- [x] Known environment caveats captured (`spawn EPERM` in restricted sandbox for Prisma engine commands).

## Next Session Starting Point
1. Begin with Story 1.3 (`infrastructure-services-configuration`) after confirming no follow-up defects from migration.
2. If schema changes are requested, create a new migration rather than editing the applied init migration.
3. Keep using `prisma/schema.prisma` as single source-of-truth and regenerate clients after each schema change.