# Story 1.2: Database Schema & Initial Migration

Status: done

## Story

As a developer,  
I want Prisma schema với đầy đủ data models được định nghĩa và kết nối Neon Postgres,  
so that tất cả features tiếp theo có thể persist data ngay mà không cần thay đổi schema lớn.

## Acceptance Criteria

**AC1 — Prisma Schema Full Models**
- **Given** Neon project đã tạo và `DATABASE_URL` có trong `.env.local`
- **When** định nghĩa `prisma/schema.prisma` với models:
  `User`, `Account`, `Session`, `Post`, `Reply`, `Follow`, `Like`, `Tag`, `PostTag`, `FeedItem`, `Notification`, `Report`, `ModerationLog`, `Appeal`
- **Then** tất cả models có `deletedAt DateTime?` cho soft delete (trừ `Session`, `Account`, `ModerationLog`)
- **And** `npx prisma generate` chạy thành công

**AC2 — Initial Migration**
- **Given** schema đã định nghĩa xong
- **When** chạy `npx prisma migrate dev --name init`
- **Then** migration file được tạo và apply thành công lên Neon
- **And** `npx prisma studio` hiển thị đúng toàn bộ tables

**AC3 — Prisma + Env Foundation**
- **Given** `src/lib/prisma.ts` được tạo
- **When** import `prisma` client
- **Then** connection dùng `@prisma/adapter-neon` (HTTP/serverless compatible)
- **And** `src/lib/env.ts` Zod-validate env vars để fail-fast khi thiếu biến bắt buộc

## Tasks / Subtasks

- [ ] **Task 1: Chuẩn hóa nền schema Prisma** (AC: #1)
- [ ] Giữ `prisma/schema.prisma` theo Prisma 7 style hiện tại: `generator client { provider = "prisma-client" ... }`
- [ ] Không đưa `url` trực tiếp vào `datasource db` trong schema (tiếp tục dùng `prisma.config.ts`)
- [ ] Thêm enums bắt buộc cho domain: `UserRole`, `NotificationType`, `ReportStatus`, `AppealStatus`, `ReportReason` (có thể thêm enum target/action nếu cần)

- [ ] **Task 2: Định nghĩa Auth + Identity models** (AC: #1, #3)
- [ ] `User`: profile fields + role + auth relations + moderation fields + `deletedAt`
- [ ] `Account`: giữ chuẩn Auth.js Prisma Adapter (`provider`, `providerAccountId`, tokens, `@@unique([provider, providerAccountId])`)
- [ ] `Session`: chuẩn adapter (`sessionToken @unique`, `expires`, relation tới `User`) và index phù hợp cleanup

- [ ] **Task 3: Định nghĩa Content & Social Graph models** (AC: #1)
- [ ] `Post`: markdown content, author relation, visibility/moderation fields, timestamps, `deletedAt`
- [ ] `Reply`: `postId`, `parentId`, `depth` (0..2), author relation, `deletedAt`
- [ ] `Follow`: one-way graph (`followerId`, `followingId`) + soft delete
- [ ] `Like`: hỗ trợ like post hoặc reply (không duplicate cho cùng target/user) + soft delete
- [ ] `Tag`, `PostTag`: tag taxonomy và join model cho FR09 (max 3 tags enforce ở layer validation/action), có `deletedAt`

- [ ] **Task 4: Định nghĩa Feed & Notification models** (AC: #1)
- [ ] `FeedItem`: materialized following feed rows cho fanout-on-write + `deletedAt`
- [ ] `Notification`: actor/target metadata, type, read lifecycle (`readAt`), `deletedAt`

- [ ] **Task 5: Định nghĩa Moderation & Appeal models** (AC: #1)
- [ ] `Report`: reporter, target, reason, status workflow, timestamps, `deletedAt`
- [ ] `ModerationLog`: immutable audit log (không soft delete theo AC)
- [ ] `Appeal`: liên kết moderation target/report, lifecycle pending/approved/rejected, `deletedAt`

- [ ] **Task 6: Constraints, Indexes, Referential Actions để đạt NFR** (AC: #1, #2)
- [ ] Thêm unique/index quan trọng cho lookup và feed performance (`User.username`, `User.email`, feed query path, notification query path)
- [ ] Định nghĩa composite unique ở join/edge models (`PostTag`, `Follow`, `Like` theo target) để tránh duplicate data
- [ ] Quyết định rõ `onDelete` cho từng relation (cascade/restrict/setNull) để tương thích soft delete strategy
- [ ] Không chỉnh tay file trong `prisma/migrations/*` sau khi Prisma generate (tuân thủ AGENTS.md)

- [ ] **Task 7: Tạo `src/lib/env.ts` và `src/lib/prisma.ts`** (AC: #3)
- [ ] `src/lib/env.ts`: parse + validate bằng Zod (ít nhất `DATABASE_URL`), export `env`
- [ ] `src/lib/prisma.ts`: singleton pattern, import client từ đường dẫn generated (`@/generated/prisma/client`), dùng `PrismaNeon` adapter
- [ ] Tuyệt đối không tạo `new PrismaClient()` ở nơi khác ngoài `src/lib/prisma.ts`

- [ ] **Task 8: Generate, migrate, verify end-to-end** (AC: #2, #3)
- [ ] Chạy `npx prisma validate`
- [ ] Chạy `npx prisma format`
- [ ] Chạy `npx prisma generate`
- [ ] Chạy `npx prisma migrate dev --name init`
- [ ] Chạy `npx prisma studio` để verify toàn bộ bảng/relations
- [ ] Chạy `npm run lint` và `npx tsc --noEmit` để đảm bảo story không làm vỡ baseline

## Dev Notes

### 1. Project Purpose & Architecture Intent

- `aui` theo triết lý "connection over attention"; kiến trúc dữ liệu phải ưu tiên conversation depth, social graph thật, và moderation/audit rõ ràng.
- Story 1.2 là story nền tảng cho toàn bộ Epic 2→7; nếu schema lệch, toàn bộ stories sau sẽ tạo migration churn lớn.
- Quyết định thiết kế đã chốt: Neon Postgres + Prisma + soft delete convention + fanout-on-write.

### 2. Code Investigation Snapshot (Current Reality)

- Repository hiện có baseline Story 1.1 và docs planning đầy đủ; Story 1.2 file chưa tồn tại trước khi tạo.
- `prisma/schema.prisma` đang là placeholder tối giản, chưa có models.
- `prisma.config.ts` đã tồn tại và đang đọc `DATABASE_URL` từ env (Prisma 7 style).
- `src/lib/prisma.ts` và `src/lib/env.ts` hiện **chưa có**.
- `src/generated/prisma/` đã tồn tại (generated artifact), không chỉnh tay.
- Story 1.1 vẫn ở trạng thái `in-progress` do check `npm run dev` bị `spawn EPERM` trong môi trường hạn chế; lint/tsc đã pass.

### 3. Technical Requirements (Must Follow)

- Bám đúng model list trong AC1; không bỏ sót model.
- Tất cả model trừ `Session`, `Account`, `ModerationLog` phải có `deletedAt DateTime?`.
- Prisma naming: model `PascalCase`, field `camelCase`, enum value `SCREAMING_SNAKE_CASE`.
- Mọi truy vấn user-generated content ở các story sau phải lọc `deletedAt: null`; story này phải chuẩn bị field để enforce convention.
- Không dùng `process.env` trực tiếp trong business logic; chỉ qua `src/lib/env.ts`.
- Prisma client phải là singleton tại `src/lib/prisma.ts`.
- Không thêm REST API layer cho mutations; schema phục vụ Server Actions + workers boundaries đã định nghĩa.

### 4. Proposed Schema Contract (Implementation Guardrails)

#### 4.1 User / Auth

- `User`: tối thiểu gồm `id`, `email`, `username`, `displayName`, `bio`, `avatarUrl`, `linkUrl`, `passwordHash?`, `role`, `suspendedUntil?`, `emailVerified?`, `createdAt`, `updatedAt`, `deletedAt`.
- `Account`, `Session`: theo chuẩn Auth.js Prisma Adapter để tránh lệch adapter contract.

#### 4.2 Content / Thread

- `Post`: `id`, `authorId`, `bodyMarkdown`, moderation flags (`hiddenAt`, `pinnedInTopic`), timestamps, `deletedAt`.
- `Reply`: `id`, `postId`, `authorId`, `parentId?`, `depth`, timestamps, `deletedAt`.
- Rule: `Reply.depth` chỉ 0..2 (application-level validation ở story 3.4; schema dùng `Int`).

#### 4.3 Graph / Feed / Notification

- `Follow`: cạnh một chiều (`followerId`, `followingId`, `deletedAt`) + unique pair.
- `Like`: hỗ trợ target post/reply; yêu cầu uniqueness để tránh double-like.
- `Tag` + `PostTag`: nhiều-nhiều explicit join; `PostTag` có composite unique.
- `FeedItem`: index theo `userId + createdAt` để phục vụ NFR01.
- `Notification`: index theo `userId + createdAt` và `userId + readAt` để phục vụ unread/history.

#### 4.4 Moderation / Admin

- `Report`: phải hỗ trợ status pipeline pending/resolved/dismissed + tracking actor/target/reason.
- `ModerationLog`: immutable audit trail (không `deletedAt` theo AC).
- `Appeal`: lifecycle pending/approved/rejected, liên kết target/report và actor xử lý.

### 5. Architecture Compliance Checklist

- Dùng Neon + Prisma adapter serverless-compatible cho Next.js runtime.
- Không phá boundary: DB writes/reads vẫn qua Server Actions trong các story kế.
- Chuẩn bị schema cho fanout-on-write (`FeedItem`) và SSE notifications (`Notification`).
- Tuân thủ privacy/right-to-delete bằng soft delete fields + purge-ready data model.
- Đảm bảo scalability NFR17 bằng indexes cho query paths trọng yếu ngay từ migration đầu.

### 6. Library & Framework Requirements (Latest Verified)

- Prisma ORM đang dùng `7.4.x`; schema phải tương thích generator `prisma-client` và output path rõ ràng.
- Prisma 7 khuyến nghị datasource URL cấu hình qua `prisma.config.ts`, không hardcode trong `schema.prisma`.
- Auth.js v5 + Prisma Adapter yêu cầu schema `User/Account/Session` đúng contract adapter để tránh runtime adapter lỗi.
- `@prisma/adapter-neon` là adapter chính cho Neon serverless HTTP flow trong app layer.

### 7. File Structure Requirements

- **Modify:** `prisma/schema.prisma`
- **Create:** `src/lib/env.ts`
- **Create:** `src/lib/prisma.ts`
- **Generated (do not hand-edit):**
  - `prisma/migrations/<timestamp>_init/migration.sql`
  - `src/generated/prisma/*`
- **Do not touch in this story:** `components/ui/*`, worker implementations, feature pages/actions ngoài phạm vi schema foundation.

### 8. Testing Requirements

- Bắt buộc pass:
  - `npx prisma validate`
  - `npx prisma generate`
  - `npx prisma migrate dev --name init`
  - `npm run lint`
  - `npx tsc --noEmit`
- Manual verify:
  - `npx prisma studio` thấy đúng models/relations
  - kiểm tra unique/index chính tồn tại trong migration output
  - rollback sanity: migration có thể re-run clean trên DB trống

### 9. Previous Story Intelligence (From 1.1)

- Nền dependency cho Prisma/Neon/Auth đã cài sẵn, không cần cài thêm package trong story này.
- Baseline đã có `prisma.config.ts`; nên tái sử dụng thay vì quay về schema-url legacy style.
- Story 1.1 để lại rủi ro môi trường local runtime (`spawn EPERM`), nên ưu tiên các checks không phụ thuộc app boot.

### 10. Git Intelligence Summary

- Commit gần nhất tập trung vào docs planning/BMAD/tracking; code app hiện còn rất mỏng.
- Điều này làm Story 1.2 trở thành mốc kỹ thuật quyết định cho cấu trúc dữ liệu toàn dự án.
- Cần giữ phạm vi story chặt: schema + env + prisma client + migration verification, không kéo sang Story 1.3.

### 11. Latest Technical Information (Web-Verified)

- Prisma ORM docs (2026): Prisma 7 yêu cầu `output` path khi dùng `prisma-client` generator; cần import client từ generated path.
- Prisma ORM docs (2026): datasource URL trong `schema.prisma` đã deprecated, dùng `prisma.config.ts`.
- Auth.js docs (v5): Prisma Adapter schema chuẩn cho `Account`/`Session` phải giữ `provider + providerAccountId` unique và quan hệ cascade hợp lệ.
- Auth.js migration docs (v5): `auth()` unified API là chuẩn cho App Router stack (relevant cho các story auth kế tiếp).

### 12. Project Context References

- [Source: docs/planning-artifacts/epics/epic-1-project-foundation-infrastructure.md#Story 1.2: Database Schema & Initial Migration]
- [Source: docs/planning-artifacts/architecture/core-architectural-decisions.md#Data Architecture]
- [Source: docs/planning-artifacts/architecture/implementation-patterns-consistency-rules.md#Naming Patterns]
- [Source: docs/planning-artifacts/architecture/project-structure-boundaries.md#Architectural Boundaries]
- [Source: docs/planning-artifacts/epics/requirements-inventory.md#Additional Requirements]
- [Source: docs/planning-artifacts/prd/non-functional-requirements.md#Scalability]
- [Source: docs/implementation-artifacts/1-1-project-initialization-dependency-setup.md]
- [Prisma ORM docs — Prisma 7 upgrade notes](https://www.prisma.io/docs/orm/more/upgrade-guides/upgrading-versions/upgrading-to-prisma-7)
- [Prisma ORM docs — Driver adapters + Neon](https://www.prisma.io/docs/orm/reference/prisma-client-reference#adapter)
- [Auth.js docs — Prisma Adapter](https://authjs.dev/getting-started/adapters/prisma)
- [Auth.js docs — Migrating to v5](https://authjs.dev/getting-started/migrating-to-v5)

## Story Completion Status

- Story status đã được set: `ready-for-dev`
- Completion note: `Ultimate context engine analysis completed - comprehensive developer guide created`

## Dev Agent Record

### Agent Model Used

codex-cli / gpt-5

### Debug Log References

- Investigation scope: AGENTS.md + README.md + all epic docs + architecture docs + current code tree + recent git commits.

### Completion Notes List

- Story được viết theo hướng guardrails-first để giảm sai lệch khi implement Prisma schema nền tảng.
- Story đã bổ sung context “current code reality” để tránh dev agent giả định sai trạng thái repository.

### File List

- docs/implementation-artifacts/1-2-database-schema-initial-migration.md

## Addendum (2026-03-06) — T1 Contract Freeze

- Evidence files:
  - `docs/implementation-artifacts/1-2-t1-1-ac-reconciliation-audit.md`
  - `docs/implementation-artifacts/1-2-t1-contract-freeze-packet.md`
- Decision gate for FR33 (`bd-3kl.1.5`): include `Block` model in Story 1.2 schema scope (do not defer).
- Downstream consumption requirement:
  - `T2.1` must include user relations needed for directional block edges.
  - `T3.1`/content-query tasks must account for block isolation behavior.
  - `T4.1` feed modeling must remain compatible with block-based exclusion rules.
  - `T5.1+` trust/safety flows should treat block data as first-class safety context.

## Completion Update (2026-03-06)

- Story 1.2 implementation completed through schema design, migration execution, and verification evidence.
- Quality gates executed successfully in-session: 
pm run lint, 
px tsc --noEmit, 
px prisma format, 
px prisma validate, 
px prisma generate.
- Migration 20260306065436_init was created and applied to Neon using prisma migrate dev --name init.
- Structural verification completed via prisma db pull --print and Prisma Studio headless startup check (--browser none).
- Detailed evidence artifacts:
  - docs/implementation-artifacts/1-2-t1-1-ac-reconciliation-audit.md`r
  - docs/implementation-artifacts/1-2-t1-contract-freeze-packet.md`r
  - docs/implementation-artifacts/1-2-t2-to-t8-schema-implementation-evidence.md`r
  - docs/implementation-artifacts/1-2-t9-migration-verification-evidence.md`r
