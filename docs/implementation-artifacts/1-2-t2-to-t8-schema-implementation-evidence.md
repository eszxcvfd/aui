# Story 1.2 Schema Implementation Evidence (T2-T8)

Date: 2026-03-06
Story: `docs/implementation-artifacts/1-2-database-schema-initial-migration.md`

## Scope Covered
This evidence packet supports closure for:
- `bd-3kl.2` and `bd-3kl.2.1` -> `bd-3kl.2.6`
- `bd-3kl.3` and `bd-3kl.3.1` -> `bd-3kl.3.6`
- `bd-3kl.4` and `bd-3kl.4.1` -> `bd-3kl.4.3`
- `bd-3kl.5` and `bd-3kl.5.1` -> `bd-3kl.5.4`
- `bd-3kl.6` and `bd-3kl.6.1` -> `bd-3kl.6.6`
- `bd-3kl.7` and `bd-3kl.7.1` -> `bd-3kl.7.4`
- `bd-3kl.8` and `bd-3kl.8.1` -> `bd-3kl.8.4`

## Source-of-Truth Changes
- `prisma/schema.prisma`
- `src/lib/env.ts`
- `src/lib/prisma.ts`

## 1) Auth & Identity Layer (`T2`)
Implemented models: `User`, `Account`, `Session`, plus FR33-compatible `Block` relation model.

### Adapter and relation integrity checks
- `Account` keeps adapter-critical unique pair: `@@unique([provider, providerAccountId])`.
- `Session` keeps `sessionToken @unique` and expiry index.
- Auth-owned relations use `onDelete: Cascade` from `User` to `Account`/`Session`.

### Naming/style compliance (`T2.5`)
- Models use PascalCase.
- Fields use camelCase.
- Enums use PascalCase names + SCREAMING_SNAKE_CASE values.

### Privacy minimization review (`T2.6`)
- Required identity fields kept minimal: `email`, `username`, `displayName`.
- Optional profile fields: `bio`, `avatarUrl`, `linkUrl`.
- Sensitive/extra PII intentionally excluded from schema at this stage (no phone/address/government identifiers/date-of-birth).
- `passwordHash` is optional and scoped to credential flow.
- Soft-delete on `User` supports account deletion pipeline and portability flow readiness.

## 2) Content & Social Graph Layer (`T3`)
Implemented models: `Post`, `Reply`, `Follow`, `Like`, `Tag`, `PostTag`.

### Integrity highlights
- Duplicate graph edges prevented by composite uniqueness:
  - `Follow`: `@@unique([followerId, followingId])`
  - `PostTag`: `@@unique([postId, tagId])`
  - `Like`: `@@unique([userId, postId])` and `@@unique([userId, replyId])`
- Reply threading supports nested tree via `parentId` self-relation.
- Soft-delete fields are present across user-generated entities per contract.

## 3) Feed & Notification Layer (`T4`)
Implemented models: `FeedItem`, `Notification`.

### Query-path readiness
- `FeedItem` supports chronological read path with `@@index([userId, createdAt])`.
- `Notification` supports unread/history access with:
  - `@@index([userId, createdAt])`
  - `@@index([userId, readAt])`
- Event metadata path supports actor + optional post/reply targets.

## 4) Moderation & Appeal Layer (`T5`)
Implemented models: `Report`, `ModerationLog`, `Appeal`.

### Safety and governance checks
- `ModerationLog` remains immutable and intentionally has no `deletedAt`.
- `Report` includes reason/status workflow and optional resolver linkage.
- `Appeal` includes pending/approved/rejected lifecycle with reviewer linkage.
- Moderation relation graph includes report -> moderation log and report -> appeal pathways.

## 5) Constraints, Indexes, Referential Actions (`T6`)

### Global index/unique matrix (`T6.1`, `T6.2`, `T6.6`)
- Identity uniqueness: `User.email`, `User.username`.
- Feed performance: `FeedItem(userId, createdAt)`.
- Notification performance: `Notification(userId, createdAt)`, `Notification(userId, readAt)`.
- Composite anti-duplication: `Follow`, `Like`, `PostTag`, `Block`.
- Soft-delete-aware indexing added across soft-delete models via `@@index([deletedAt])`.

### Referential action matrix (`T6.3`)
- Hard ownership relations use `Cascade` (e.g., authored content, sessions, accounts, feed rows).
- Cross-entity safety/audit targets use `SetNull` (notifications/report/moderation/appeal targets).

### NFR cross-check (`T6.4`)
- Read-path indexes are aligned with key latency-sensitive flows:
  - Following feed read
  - Notification unread/history queries
  - Edge existence checks for social graph actions

### Artifact governance (`T6.5`)
- No manual edits to generated Prisma client artifacts.
- Schema updates are applied only through `prisma/schema.prisma` source-of-truth.

## 6) Env + Prisma Foundation (`T7`)
- `src/lib/env.ts`: Zod fail-fast env parsing with required `DATABASE_URL` and optional typed variables.
- `src/lib/prisma.ts`: singleton export using `@prisma/adapter-neon` and generated client import path `@/generated/prisma/client`.
- Guard check (`T7.4`): codebase contains no stray `new PrismaClient()` outside `src/lib/prisma.ts`.

## 7) Prisma Integration Validation (`T8`)
Executed successfully after schema implementation:
- `npx prisma format`
- `npx prisma validate`
- `npx prisma generate`

Schema rationale is documented inline at ambiguity points (`Block`, `Like`, `ModerationLog`) using Prisma doc comments.

## 8) Quality Gates Snapshot
Executed successfully in current session:
- `npm run lint`
- `npx tsc --noEmit`

## 9) Outstanding Items
Migration execution and post-migration verification (`T9.*`) remain pending and are intentionally not claimed as complete in this packet.