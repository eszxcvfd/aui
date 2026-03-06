# Story 1.2 Migration & Verification Evidence (T9)

Date: 2026-03-06
Story: `docs/implementation-artifacts/1-2-database-schema-initial-migration.md`

## Scope Covered
This packet provides execution evidence for:
- `bd-3kl.9.1` migration execution
- `bd-3kl.9.2` migration SQL review
- `bd-3kl.9.3` structural verification
- `bd-3kl.9.4` migration replay sanity strategy
- `bd-3kl.9.5` query-plan smoke checks

## 1) Migration Execution (`T9.1`)
Command executed:
- `npx prisma migrate dev --name init`

Result:
- Migration created and applied: `prisma/migrations/20260306065436_init/migration.sql`
- Database sync confirmed by Prisma CLI.

## 2) Migration SQL Completeness Review (`T9.2`)
Reviewed file:
- `prisma/migrations/20260306065436_init/migration.sql`

Summary checks:
- Enums created: `UserRole`, `NotificationType`, `ReportStatus`, `AppealStatus`, `ReportReason`.
- Tables created: 15 (`User`, `Account`, `Session`, `Post`, `Reply`, `Follow`, `Block`, `Like`, `Tag`, `PostTag`, `FeedItem`, `Notification`, `Report`, `ModerationLog`, `Appeal`).
- Index and unique coverage present for identity, feed, notification, moderation, and soft-delete paths.
- Foreign-key actions match intended policy split:
  - Ownership-heavy paths: `ON DELETE CASCADE`
  - Cross-entity/audit targets: `ON DELETE SET NULL`

## 3) Structural Verification (`T9.3`)
Verification methods executed:
1. `npx prisma db pull --print` (against Neon) to introspect live schema after migration.
2. `npx prisma studio --port 5555 --browser none` startup check.

Observed results:
- Introspected model graph matches expected schema surface (including `Block` and moderation entities).
- Prisma Studio launched successfully at `http://localhost:5555` in headless mode.

## 4) Migration Replay Sanity Strategy (`T9.4`)
Current status check:
- `npx prisma migrate status` -> `Database schema is up to date!`

Replay strategy (clean-environment reproducibility):
1. Use a fresh Neon branch/database (or reset disposable environment).
2. Apply migrations with `npx prisma migrate deploy`.
3. Run `npx prisma migrate status` to confirm sync state.
4. Run `npx prisma db pull --print` and compare structural surface with `prisma/schema.prisma`.

## 5) Query-Plan Smoke Checks (`T9.5`)
Executed `EXPLAIN` checks against Neon for core reads:

- Feed lookup (`FeedItem` by `userId`, ordered by `createdAt`):
  - Planner used bitmap index path (`FeedItem_userId_postId_key`) + sort/limit.
- Notification unread lookup (`Notification` by `userId` and `readAt IS NULL`):
  - Planner used `Notification_userId_readAt_idx` index scan + filter on `deletedAt`.

Interpretation:
- Both checks demonstrate index participation on core read paths.
- Query plans are acceptable as smoke-level verification for current schema stage.

## 6) Runtime Caveats (Environment)
- In restricted sandbox execution, Prisma engine commands can fail with `spawn EPERM`.
- Running critical Prisma DB commands outside sandbox restrictions resolved this for migration and introspection tasks.