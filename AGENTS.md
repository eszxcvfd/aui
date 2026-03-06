# AGENTS.md — Hướng dẫn cho AI Coding Agents

> Tài liệu này là nguồn **sự thật duy nhất (single source of truth)** về quy tắc, patterns, và quy trình làm việc cho tất cả AI coding agents trên dự án **aui**.
> **Mọi agent PHẢI đọc toàn bộ file này trước khi bắt đầu bất kỳ task nào.**

---

## RULE 0 - THE FUNDAMENTAL OVERRIDE PREROGATIVE

If I tell you to do something, even if it goes against what follows below, YOU MUST LISTEN TO ME. I AM IN CHARGE, NOT YOU.

---

## RULE NUMBER 1: NO FILE DELETION

**YOU ARE NEVER ALLOWED TO DELETE A FILE WITHOUT EXPRESS PERMISSION.** Even a new file that you yourself created, such as a test code file. You have a horrible track record of deleting critically important files or otherwise throwing away tons of expensive work. As a result, you have permanently lost any and all rights to determine that a file or folder should be deleted.

**YOU MUST ALWAYS ASK AND RECEIVE CLEAR, WRITTEN PERMISSION BEFORE EVER DELETING A FILE OR FOLDER OF ANY KIND.**

---

## Mục lục

**Rules (đọc trước):**
- [RULE 0 — The Fundamental Override Prerogative](#rule-0---the-fundamental-override-prerogative)
- [RULE 1 — No File Deletion](#rule-number-1-no-file-deletion)

**Hướng dẫn kỹ thuật dự án aui:**
1. [Triết lý dự án](#1-triết-lý-dự-án)
2. [Tech Stack & Phiên bản](#2-tech-stack--phiên-bản)
3. [Cấu trúc thư mục](#3-cấu-trúc-thư-mục)
4. [Naming Conventions](#4-naming-conventions)
5. [Patterns Bắt buộc](#5-patterns-bắt-buộc)
6. [Anti-Patterns Nghiêm cấm](#6-anti-patterns-nghiêm-cấm)
7. [Architectural Boundaries](#7-architectural-boundaries)
8. [Quy trình làm việc theo Story](#8-quy-trình-làm-việc-theo-story)
9. [Tài liệu tham khảo](#9-tài-liệu-tham-khảo)

**Tools & Systems:**
- [MCP Agent Mail — Multi-Agent Coordination](#mcp-agent-mail--multi-agent-coordination)
- [Beads (br) — Dependency-Aware Issue Tracking](#beads-br--dependency-aware-issue-tracking)
- [bv — Graph-Aware Triage Engine](#bv--graph-aware-triage-engine)
- [Beads Workflow Integration](#beads-workflow-integration)
- [Landing the Plane (Session Completion)](#landing-the-plane-session-completion)
- [cass — Cross-Agent Session Search](#cass--cross-agent-session-search)
- [Note on Built-in TODO Functionality](#note-on-built-in-todo-functionality)
- [BMAD Method — AI Agent Orchestration System](#bmad-method--ai-agent-orchestration-system)

---

## 1. Triết lý dự án

**aui** là nền tảng cuộc trò chuyện xã hội với triết lý **"connection over attention"**.

- North Star Metric: **Conversation Graph Density** — không phải DAU hay impression
- Không có recommendation algorithm (ML/AI feed ranking) ở MVP
- Feed Following là chronological — không có "For You" page
- Mô hình kinh doanh không phụ thuộc quảng cáo → product design phục vụ người dùng thật sự

**Mọi quyết định kỹ thuật phải phục vụ triết lý này.**

---

### 1.1 Snapshot hiện trạng (as-of 2026-03-06)

- Phase hiện tại: mới ở nền tảng đầu tiên, Story `1-1-project-initialization-dependency-setup` đang `in-progress`.
- Sprint tracker: `epic-1` là `in-progress`; các stories còn lại chủ yếu `backlog` (tham chiếu `docs/implementation-artifacts/sprint-status.yaml`).
- Beads tracker: `open=0`, `closed=62` cho batch remediation gần nhất; `br ready --json` hiện trả về rỗng.
- Quality gates khả dụng hiện tại: `npm run lint` pass, `npx tsc --noEmit` pass.
- Runtime caveat: xác nhận `npm run dev` vẫn được ghi nhận là có thể bị chặn bởi `spawn EPERM` trong vài môi trường thực thi hạn chế.
- Kết luận vận hành: Sections 2-7 là **contract kiến trúc mục tiêu**; trạng thái code thực tế mới scaffold một phần.

---

## 2. Tech Stack & Phiên bản

| Công nghệ | Phiên bản mục tiêu | Trạng thái thực tế (2026-03-06) |
|---|---|---|
| Next.js | 15 (App Router) | Đã cài (`next@15.5.12`) |
| TypeScript | latest (`strict: true`) | Đã cài (`typescript@^5`, strict mode bật) |
| Prisma | latest | Đã cài (`prisma@7`, `@prisma/client@7`, schema còn scaffold) |
| Neon Postgres | serverless | Đã cài adapter (`@prisma/adapter-neon`, `@neondatabase/serverless`) |
| Upstash Redis | serverless | Đã cài (`@upstash/redis`, `@upstash/ratelimit`) |
| Auth.js | v5 | Đã cài (`next-auth@5 beta`, chưa triển khai flow) |
| shadcn/ui | latest | Đã init (`components.json`, thư mục `src/components/ui/` còn trống) |
| Tailwind CSS | v4 | Đã cài (`tailwindcss@^4`) |
| BullMQ | latest | Đã cài (`bullmq`, `ioredis`) |
| Zustand | latest | Chưa cài (planned) |
| React Hook Form | latest | Chưa cài (planned) |
| Vitest | latest | Chưa cài (planned) |
| Playwright | latest | Chưa cài runner (mới có `e2e/fixtures/`) |
| Sentry | latest | Chưa cài SDK (planned) |

---

## 3. Cấu trúc thư mục

### 3.1 Hiện trạng codebase (đã tồn tại)

```
src/
  app/
    favicon.ico
    globals.css
    layout.tsx
    not-found.tsx
    page.tsx
  actions/            # folder có sẵn, hiện chưa có file
  components/
    ui/               # folder có sẵn, hiện chưa có file
  generated/
    prisma/           # generated client output
  hooks/              # folder có sẵn, hiện chưa có file
  lib/
    utils.ts
  types/              # folder có sẵn, hiện chưa có file
workers/              # folder có sẵn, hiện chưa có file
prisma/
  schema.prisma       # scaffold datasource/generator
e2e/
  fixtures/           # folder có sẵn, hiện chưa có file
scripts/
  scan-secrets.mjs
```

### 3.2 Cấu trúc mục tiêu (contract cho các story kế tiếp)

```
src/
  app/
    (auth)/
    (main)/
    api/
      auth/[...nextauth]/route.ts
      sse/route.ts
    not-found.tsx
    error.tsx
    layout.tsx
    globals.css
  components/
    ui/
    shared/
    feed/
    thread/
    profile/
    moderation/
  lib/
    auth.ts
    prisma.ts
    redis.ts
    queue.ts
    env.ts
    constants.ts
    validations/
    utils/
  hooks/
    useSSE.ts
    useInfiniteScroll.ts
  types/
    index.ts
  actions/
    post.ts
    user.ts
    feed.ts
    notification.ts
    moderation.ts
workers/
  index.ts
  fanout.worker.ts
  notification.worker.ts
  email.worker.ts
  purge.worker.ts
prisma/
  schema.prisma
  migrations/
e2e/
  fixtures/
  auth.spec.ts
  feed.spec.ts
  post.spec.ts
  notifications.spec.ts
```

---

## 4. Naming Conventions

### 4.1 Database (Prisma Schema)

| Đối tượng | Convention | Ví dụ |
|---|---|---|
| Models | `PascalCase`, số ít | `User`, `Post`, `FeedItem` |
| Fields | `camelCase` | `userId`, `createdAt`, `deletedAt` |
| Relation fields | `camelCase` tên model | `author`, `replies`, `followers` |
| Enum names | `PascalCase` | `UserRole`, `PostStatus` |
| Enum values | `SCREAMING_SNAKE_CASE` | `USER`, `MODERATOR`, `ADMIN` |

### 4.2 TypeScript / React

| Đối tượng | Convention | Ví dụ |
|---|---|---|
| Components | `PascalCase.tsx` | `PostCard.tsx`, `FeedItem.tsx` |
| Hooks | `camelCase` prefix `use` | `useFeed.ts`, `useSSE.ts` |
| Server Actions | `camelCase`, động từ đầu | `createPost`, `followUser` |
| Utilities | `camelCase` | `formatDate.ts`, `buildCursor.ts` |
| Types/Interfaces | `PascalCase`, không prefix | `Post`, `User`, `ApiResult<T>` |
| Constants | `SCREAMING_SNAKE_CASE` | `MAX_POST_LENGTH`, `FEED_PAGE_SIZE` |
| Zod schemas | `camelCase` suffix `Schema` | `createPostSchema`, `userProfileSchema` |
| Zustand stores | `camelCase` suffix `Store` | `useNotificationStore`, `useThemeStore` |

### 4.3 BullMQ

| Đối tượng | Convention | Ví dụ |
|---|---|---|
| Queue names | `kebab-case` | `feed-fanout`, `notifications`, `email`, `purge` |
| Job names | `camelCase` | `fanoutPost`, `sendEmailVerification`, `purgeDeletedContent` |

### 4.4 API Endpoints

- Path: `kebab-case`, số nhiều — `/api/posts`, `/api/feed-items`
- Dynamic segments: `[id]` — `/api/posts/[id]/replies`
- Query params: `camelCase` — `?userId=`, `?cursor=`, `?limit=`

---

## 5. Patterns Bắt buộc

### 5.1 Server Action — Result Pattern

**MỌI Server Action PHẢI return `ActionResult<T>`:**

```typescript
// src/types/index.ts
type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string; code: ErrorCode }

type ErrorCode =
  | 'NOT_FOUND'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'VALIDATION_ERROR'
  | 'RATE_LIMITED'
  | 'INTERNAL_ERROR'
```

**Cấu trúc chuẩn của một Server Action:**

```typescript
// src/actions/post.ts
'use server'

import { auth } from '@/lib/auth'           // ✅ Import từ lib/auth
import { prisma } from '@/lib/prisma'       // ✅ Import từ lib/prisma
import { env } from '@/lib/env'             // ✅ Import từ lib/env (nếu cần env var)
import { createPostSchema } from '@/lib/validations/post.schema'
import type { ActionResult } from '@/types'

export async function createPost(rawInput: unknown): Promise<ActionResult<Post>> {
  // 1. Auth check — LUÔN LUÔN ĐẦU TIÊN
  const session = await auth()
  if (!session?.user) {
    return { success: false, error: 'Unauthenticated', code: 'UNAUTHORIZED' }
  }

  // 2. Zod validation — NGAY SAU AUTH CHECK
  const parsed = createPostSchema.safeParse(rawInput)
  if (!parsed.success) {
    return { success: false, error: parsed.error.message, code: 'VALIDATION_ERROR' }
  }

  const { title, body, topicTags } = parsed.data

  // 3. Business logic
  const post = await prisma.post.create({
    data: {
      authorId: session.user.id,
      bodyMarkdown: body,
      // ...
      deletedAt: null,   // ✅ Luôn init deletedAt = null
    }
  })

  // 4. Return success
  return { success: true, data: post }
}
```

### 5.2 Soft Delete — Query Rule

**LUÔN LUÔN filter `deletedAt: null` khi query user-generated content:**

```typescript
// ✅ ĐÚNG
await prisma.post.findMany({
  where: { authorId, deletedAt: null }
})

// ❌ SAI — không có filter deletedAt
await prisma.post.findMany({
  where: { authorId }
})
```

**Tables có soft delete:** `Post`, `Reply`, `Like`, `User`, `Follow`, `Notification`

### 5.3 Pagination — Cursor-based

```typescript
// Request: ?cursor=<post_id>&limit=20
type PaginatedResult<T> = {
  items: T[]
  nextCursor: string | null
  hasMore: boolean
}

// Prisma cursor pagination
const items = await prisma.post.findMany({
  where: { deletedAt: null },
  take: limit + 1,           // lấy thêm 1 để check hasMore
  cursor: cursor ? { id: cursor } : undefined,
  orderBy: { createdAt: 'desc' },
})

const hasMore = items.length > limit
return {
  items: hasMore ? items.slice(0, -1) : items,
  nextCursor: hasMore ? items[items.length - 2].id : null,
  hasMore,
}
```

### 5.4 Date / Time

- Database: Prisma `DateTime` → PostgreSQL `TIMESTAMPTZ`
- API / JSON: **ISO 8601 string** — `"2026-03-04T18:22:01+07:00"` (**KHÔNG** dùng Unix timestamp)
- Display UI: format theo `Asia/Ho_Chi_Minh` timezone, relative time cho feeds ("2 giờ trước")

```typescript
// ✅ ĐÚNG — ISO 8601 string
return { createdAt: post.createdAt.toISOString() }

// ❌ SAI — Unix timestamp
return { createdAt: post.createdAt.getTime() }
```

### 5.5 Environment Variables

```typescript
// ✅ ĐÚNG — import từ lib/env.ts
import { env } from '@/lib/env'
const url = env.DATABASE_URL

// ❌ SAI — process.env trực tiếp
const url = process.env.DATABASE_URL
```

### 5.6 Prisma Client

```typescript
// ✅ ĐÚNG — singleton từ lib/prisma.ts
import { prisma } from '@/lib/prisma'

// ❌ SAI — tạo instance mới
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
```

### 5.7 Auth.js Import

```typescript
// ✅ ĐÚNG
import { auth, signIn, signOut } from '@/lib/auth'

// ❌ SAI — config lại Auth.js ở nơi khác
import NextAuth from 'next-auth'
```

### 5.8 BullMQ Job Payload

```typescript
// LUÔN include version để backward compatibility
type FanoutJobData = {
  postId: string
  authorId: string
  triggeredAt: string   // ISO 8601
  version: 1            // tăng khi thay đổi payload schema
}
```

### 5.9 SSE Event Format

```typescript
type NotificationEvent = {
  type: 'REPLY' | 'FOLLOW' | 'LIKE'
  actorId: string
  targetId: string    // postId hoặc userId tùy type
  createdAt: string   // ISO 8601
  read: false
}
```

### 5.10 Zustand Stores

```typescript
// ✅ ĐÚNG — một store per concern
const useNotificationStore = create<NotificationStore>(...)
const useThemeStore = create<ThemeStore>(...)
const useAuthUIStore = create<AuthUIStore>(...)

// ❌ SAI — một store global chứa tất cả
const useAppStore = create<{ notifications, theme, auth, ... }>(...)
```

### 5.11 Loading States

- Page-level: `loading.tsx` với shadcn `Skeleton` component
- Server Action mutations: `useTransition()` → `isPending` state
- **KHÔNG** tự tạo loading spinner — dùng shadcn `Skeleton`

### 5.12 RBAC — Role Check

```typescript
// Role hierarchy: Guest < User < Moderator < Admin
// Middleware.ts check role ở edge — Server Actions phải re-validate (defense in depth)

const session = await auth()
if (session?.user?.role !== 'MODERATOR' && session?.user?.role !== 'ADMIN') {
  return { success: false, error: 'Forbidden', code: 'FORBIDDEN' }
}
```

---

## 6. Anti-Patterns Nghiêm cấm

| Anti-Pattern | Thay bằng |
|---|---|
| `new PrismaClient()` ở bất kỳ file nào | Import từ `@/lib/prisma` |
| `throw new Error()` trong Server Actions | Return `{ success: false, error, code }` |
| `process.env.XYZ` trực tiếp trong logic | Import từ `@/lib/env` |
| `any` type trong TypeScript | Type cụ thể hoặc `unknown` |
| DB query trực tiếp trong React Client Component | Gọi Server Action |
| DB query không kèm `deletedAt: null` | Thêm `deletedAt: null` vào where clause |
| Unix timestamp trong API response | ISO 8601 string |
| 1 Zustand store global chứa tất cả | Tách store per concern |
| Edit files trong `components/ui/` | Sử dụng shadcn CLI để update |
| `WHERE id = ?` không kèm `deletedAt = null` (user content) | Thêm `deletedAt: null` |
| Direct DB query trong Server Component (logic phức tạp) | Tách vào service function trong `actions/` |
| Chỉnh tay file generated hoặc file tạm/phát sinh | Chỉ cập nhật source-of-truth files; không sửa `src/generated/`, `.next/`, `*.tsbuildinfo`, báo cáo export tạm |

---

## 7. Architectural Boundaries

> **Lưu ý trạng thái:** các boundaries dưới đây là chuẩn kiến trúc mục tiêu phải tuân thủ khi triển khai các stories tiếp theo. Hiện tại codebase mới ở mức scaffold foundation.


### 7.1 API Boundaries

- **Auth handler:** `/api/auth/[...nextauth]` — Auth.js managed (GET + POST)
- **Real-time:** `/api/sse` — SSE stream, auth-gated, Redis pub/sub backed
- **No REST API layer:** Mutations đi qua Server Actions, không qua HTTP custom endpoints
- **External services:** Neon DB, Upstash Redis, Resend — **chỉ** access từ server-side code (không bao giờ từ Client Components)

### 7.2 Component Boundaries

```
components/ui/          → chỉ nhận props đơn giản, không biết business logic
components/shared/      → có thể import từ lib/, KHÔNG import từ actions/
components/[feature]/   → có thể gọi Server Actions trực tiếp (Next.js 15 pattern)
SSEListener.tsx         → Client Component duy nhất giữ SSE connection; push vào Zustand
```

### 7.3 Service Boundaries

```
Next.js app ↔ Workers   → giao tiếp MỘT CHIỀU qua BullMQ/Upstash Redis queue
                           KHÔNG direct function call cross-boundary
Workers ↔ Database      → Workers có Prisma client riêng (cùng Neon connection string)
Workers ↔ Email         → Workers gọi Resend API trực tiếp
Workers ↔ Next.js       → Workers publish tới Redis channel → SSE handler stream tới client
```

### 7.4 Data Boundaries

- Tất cả DB writes trong Next.js context → qua `src/actions/` (Server Actions)
- Tất cả DB reads trong Next.js context → Server Components hoặc `src/actions/`
- **KHÔNG** DB access từ Client Components — chỉ gọi Server Actions
- Workers là consumers của BullMQ jobs, producers của Redis pub/sub notifications

### 7.5 FR Category → Directory Mapping

| FR Group | Module Location |
|---|---|
| User Account & Identity (FR01–07) | `src/app/(auth)/` + `src/actions/user.ts` + `src/components/profile/` |
| Content Creation & Management (FR08–15) | `src/app/(main)/post/` + `src/actions/post.ts` + `src/components/thread/` |
| Feed & Content Discovery (FR16–21) | `src/app/(main)/feed/` + `src/actions/feed.ts` + `src/components/feed/` |
| Social Graph (FR22–26) | `src/actions/user.ts` + `src/components/profile/` |
| Notifications (FR27–31) | `src/app/api/sse/` + `src/actions/notification.ts` + `workers/notification.worker.ts` |
| Content Moderation (FR32–38) | `src/app/(main)/moderation/` + `src/actions/moderation.ts` |
| Administration (FR39–43) | `src/app/(main)/admin/` + `workers/purge.worker.ts` |

---

## 8. Quy trình làm việc theo Story

### 8.1 Nguyên tắc chung

1. **Đọc story spec đầy đủ** trước khi bắt đầu code — `docs/implementation-artifacts/[story-file].md`
2. **Đọc AGENTS.md** (file này) hoàn chỉnh trước mỗi phiên làm việc
3. **Đọc tài liệu liên quan** được liệt kê trong story (architecture, patterns)
4. **Implement từng task** theo thứ tự trong story spec
5. **Chạy tests** sau khi implement mỗi nhóm chức năng
6. **Không implement feature ngoài scope story** — nếu phát hiện cần thiết, ghi note để tạo story mới

### 8.2 Test Strategy

- **Unit tests** (`*.test.tsx` co-located): utilities, hooks, Server Actions utils, Zod schemas
- **E2E tests** (`/e2e/*.spec.ts`): critical user flows — auth, post create, feed, notifications
- **Không** viết snapshot tests trừ khi story yêu cầu rõ ràng

### 8.3 Thứ tự implement trong mỗi feature

```
1. Prisma schema changes (nếu cần) + migration
2. Zod validation schemas (src/lib/validations/)
3. Server Actions (src/actions/)
4. Unit tests cho Server Actions & utils
5. Server Components / Page components
6. Client Components (nếu cần interactivity)
7. loading.tsx (Skeleton)
8. E2E test (nếu story yêu cầu)
```

### 8.4 Performance Targets

Agent PHẢI đảm bảo code không vi phạm các targets sau:

| Metric | Target |
|---|---|
| Following feed p95 | < 400ms |
| Write acknowledgment p95 | < 500ms |
| Post delivery (eventual) | ≤ 30s |
| SSR TTFB | < 600ms |
| FCP | < 1.5s (4G VN mobile) |
| LCP | < 2.5s (Core Web Vitals Green) |
| Search response | < 1s |

### 8.5 Security Checklist mỗi feature

- [ ] Auth check đầu tiên trong mọi Server Action
- [ ] Zod validation trước khi xử lý input
- [ ] Rate limiting cho user-facing endpoints
- [ ] HTML sanitization trước khi render user content (DOMPurify)
- [ ] RBAC role check với proper role hierarchy
- [ ] `deletedAt: null` filter trong mọi user content query
- [ ] Không expose sensitive data trong API response (password hash, session tokens, etc.)

### 8.6 Accessibility Checklist

- [ ] Semantic HTML (button là `<button>`, không phải `<div>`)
- [ ] ARIA labels cho interactive elements không có text label
- [ ] Keyboard navigation — mọi interactive element reachable bằng Tab
- [ ] Focus management sau khi submit/navigate
- [ ] Color contrast đủ WCAG 2.1 AA
- [ ] Alt text cho images
- [ ] Vietnamese Unicode support — test với dấu tiếng Việt đầy đủ


### 8.7 Quy tắc khi cập nhật trạng thái & tài liệu

- Chỉ cập nhật các file nguồn chuẩn (ví dụ: `AGENTS.md`, artifacts trong `docs/implementation-artifacts/`, tài liệu kiến trúc/planning liên quan).
- Không chỉnh sửa file tạm hoặc generated (`.next/`, `src/generated/`, `tsconfig.tsbuildinfo`, report export trung gian) trừ khi task yêu cầu rõ ràng.
- Khi có chênh lệch giữa tài liệu và code thực tế, phải ghi rõ trạng thái **as-is** và **target** thay vì ghi đè như đã hoàn thành.

---

## 9. Tài liệu tham khảo

| Tài liệu | Đường dẫn | Dùng khi nào |
|---|---|---|
| PRD | `docs/planning-artifacts/prd/` | Hiểu requirements |
| UX Design Spec | `docs/planning-artifacts/ux-design-specification/` | Build UI components |
| Core Architectural Decisions | `docs/planning-artifacts/architecture/core-architectural-decisions.md` | Hiểu tech decisions |
| Project Structure & Boundaries | `docs/planning-artifacts/architecture/project-structure-boundaries.md` | Xác định nơi đặt file |
| Implementation Patterns | `docs/planning-artifacts/architecture/implementation-patterns-consistency-rules.md` | Coding patterns |
| Epic List | `docs/planning-artifacts/epics/epic-list.md` | Big picture |
| Epic Details | `docs/planning-artifacts/epics/epic-[n]-*.md` | Story context |
| Sprint Artifacts | `docs/implementation-artifacts/` | Story specs, sprint status |
| Implementation Readiness Report | `docs/planning-artifacts/implementation-readiness-report-2026-03-04.md` | Architecture readiness |
| Sprint Status | `docs/implementation-artifacts/sprint-status.yaml` | Trạng thái thực thi story/epic mới nhất |
| Story 1.1 Canonical Status Decision | `docs/implementation-artifacts/1-1-status-decision.md` | Quyết định trạng thái chuẩn cho Story 1.1 |
| Story 1.1 Task Evidence Audit | `docs/implementation-artifacts/1-1-task-evidence-audit.md` | Bằng chứng task-level cho Story 1.1 |
| OAuth Secret Rotation Runbook | `docs/security/oauth-secret-rotation-2026-03-05.md` | Runbook xử lý và xoay vòng secret |
| Local Artifact Governance | `docs/security/local-artifact-governance-2026-03-06.md` | Quy tắc xử lý artifacts local/tạm |

---

## MCP Agent Mail — Multi-Agent Coordination

A mail-like layer that lets coding agents coordinate asynchronously via MCP tools and resources. Provides identities, inbox/outbox, searchable threads, and advisory file reservations with human-auditable artifacts in Git.

### Why It's Useful

- **Prevents conflicts:** Explicit file reservations (leases) for files/globs
- **Token-efficient:** Messages stored in per-project archive, not in context
- **Quick reads:** `resource://inbox/...`, `resource://thread/...`

### Same Repository Workflow

1. **Register identity:**
   ```
   ensure_project(project_key=<abs-path>)
   register_agent(project_key, program, model)
   ```

2. **Reserve files before editing:**
   ```
   file_reservation_paths(project_key, agent_name, ["src/**"], ttl_seconds=3600, exclusive=true)
   ```

3. **Communicate with threads:**
   ```
   send_message(..., thread_id="FEAT-123")
   fetch_inbox(project_key, agent_name)
   acknowledge_message(project_key, agent_name, message_id)
   ```

4. **Quick reads:**
   ```
   resource://inbox/{Agent}?project=<abs-path>&limit=20
   resource://thread/{id}?project=<abs-path>&include_bodies=true
   ```

### Macros vs Granular Tools

- **Prefer macros for speed:** `macro_start_session`, `macro_prepare_thread`, `macro_file_reservation_cycle`, `macro_contact_handshake`
- **Use granular tools for control:** `register_agent`, `file_reservation_paths`, `send_message`, `fetch_inbox`, `acknowledge_message`

### Common Pitfalls

- `"from_agent not registered"`: Always `register_agent` in the correct `project_key` first
- `"FILE_RESERVATION_CONFLICT"`: Adjust patterns, wait for expiry, or use non-exclusive reservation
- **Auth errors:** If JWT+JWKS enabled, include bearer token with matching `kid`

---

## Beads (br) — Dependency-Aware Issue Tracking

Beads provides a lightweight, dependency-aware issue database and CLI (`br` - beads_rust) for selecting "ready work," setting priorities, and tracking status. It complements MCP Agent Mail's messaging and file reservations.

**Important:** `br` is non-invasive—it NEVER runs git commands automatically. You must manually commit changes after `br sync --flush-only`.

### Conventions

- **Single source of truth:** Beads for task status/priority/dependencies; Agent Mail for conversation and audit
- **Shared identifiers:** Use Beads issue ID (e.g., `br-123`) as Mail `thread_id` and prefix subjects with `[br-123]`
- **Reservations:** When starting a task, call `file_reservation_paths()` with the issue ID in `reason`

### Typical Agent Flow

1. **Pick ready work (Beads):**
   ```bash
   br ready --json  # Choose highest priority, no blockers
   ```

2. **Reserve edit surface (Mail):**
   ```
   file_reservation_paths(project_key, agent_name, ["src/**"], ttl_seconds=3600, exclusive=true, reason="br-123")
   ```

3. **Announce start (Mail):**
   ```
   send_message(..., thread_id="br-123", subject="[br-123] Start: <title>", ack_required=true)
   ```

4. **Work and update:** Reply in-thread with progress

5. **Complete and release:**
   ```bash
   br close 123 --reason "Completed"
   br sync --flush-only  # Export to JSONL (no git operations)
   ```
   ```
   release_file_reservations(project_key, agent_name, paths=["src/**"])
   ```
   Final Mail reply: `[br-123] Completed` with summary

### Mapping Cheat Sheet

| Concept | Value |
|---------|-------|
| Mail `thread_id` | `br-###` |
| Mail subject | `[br-###] ...` |
| File reservation `reason` | `br-###` |
| Commit messages | Include `br-###` for traceability |

---

## bv — Graph-Aware Triage Engine

bv is a graph-aware triage engine for Beads projects (`.beads/beads.jsonl`). It computes PageRank, betweenness, critical path, cycles, HITS, eigenvector, and k-core metrics deterministically.

**Scope boundary:** bv handles *what to work on* (triage, priority, planning). For agent-to-agent coordination (messaging, work claiming, file reservations), use MCP Agent Mail.

**CRITICAL: Use ONLY `--robot-*` flags. Bare `bv` launches an interactive TUI that blocks your session.**

### The Workflow: Start With Triage

**`bv --robot-triage` is your single entry point.** It returns:
- `quick_ref`: at-a-glance counts + top 3 picks
- `recommendations`: ranked actionable items with scores, reasons, unblock info
- `quick_wins`: low-effort high-impact items
- `blockers_to_clear`: items that unblock the most downstream work
- `project_health`: status/type/priority distributions, graph metrics
- `commands`: copy-paste shell commands for next steps

```bash
bv --robot-triage        # THE MEGA-COMMAND: start here
bv --robot-next          # Minimal: just the single top pick + claim command
```

### Command Reference

**Planning:**
| Command | Returns |
|---------|---------|
| `--robot-plan` | Parallel execution tracks with `unblocks` lists |
| `--robot-priority` | Priority misalignment detection with confidence |

**Graph Analysis:**
| Command | Returns |
|---------|---------|
| `--robot-insights` | Full metrics: PageRank, betweenness, HITS, eigenvector, critical path, cycles, k-core, articulation points, slack |
| `--robot-label-health` | Per-label health: `health_level`, `velocity_score`, `staleness`, `blocked_count` |
| `--robot-label-flow` | Cross-label dependency: `flow_matrix`, `dependencies`, `bottleneck_labels` |
| `--robot-label-attention [--attention-limit=N]` | Attention-ranked labels |

**History & Change Tracking:**
| Command | Returns |
|---------|---------|
| `--robot-history` | Bead-to-commit correlations |
| `--robot-diff --diff-since <ref>` | Changes since ref: new/closed/modified issues, cycles |

**Other:**
| Command | Returns |
|---------|---------|
| `--robot-burndown <sprint>` | Sprint burndown, scope changes, at-risk items |
| `--robot-forecast <id\|all>` | ETA predictions with dependency-aware scheduling |
| `--robot-alerts` | Stale issues, blocking cascades, priority mismatches |
| `--robot-suggest` | Hygiene: duplicates, missing deps, label suggestions |
| `--robot-graph [--graph-format=json\|dot\|mermaid]` | Dependency graph export |
| `--export-graph <file.html>` | Interactive HTML visualization |

### Scoping & Filtering

```bash
bv --robot-plan --label backend              # Scope to label's subgraph
bv --robot-insights --as-of HEAD~30          # Historical point-in-time
bv --recipe actionable --robot-plan          # Pre-filter: ready to work
bv --recipe high-impact --robot-triage       # Pre-filter: top PageRank
bv --robot-triage --robot-triage-by-track    # Group by parallel work streams
bv --robot-triage --robot-triage-by-label    # Group by domain
```

### Understanding Robot Output

**All robot JSON includes:**
- `data_hash` — Fingerprint of source beads.jsonl
- `status` — Per-metric state: `computed|approx|timeout|skipped` + elapsed ms
- `as_of` / `as_of_commit` — Present when using `--as-of`

**Two-phase analysis:**
- **Phase 1 (instant):** degree, topo sort, density
- **Phase 2 (async, 500ms timeout):** PageRank, betweenness, HITS, eigenvector, cycles

### jq Quick Reference

```bash
bv --robot-triage | jq '.quick_ref'                        # At-a-glance summary
bv --robot-triage | jq '.recommendations[0]'               # Top recommendation
bv --robot-plan | jq '.plan.summary.highest_impact'        # Best unblock target
bv --robot-insights | jq '.status'                         # Check metric readiness
bv --robot-insights | jq '.Cycles'                         # Circular deps (must fix!)
```
## Beads Workflow Integration

This project uses [beads_rust](https://github.com/Dicklesworthstone/beads_rust) (`br`) for issue tracking. Issues are stored in `.beads/` and tracked in git.

**Important:** `br` is non-invasive—it NEVER executes git commands. After `br sync --flush-only`, you must manually run `git add .beads/ && git commit`.

### Essential Commands

```bash
# View issues (launches TUI - avoid in automated sessions)
bv

# CLI commands for agents (use these instead)
br ready              # Show issues ready to work (no blockers)
br list --status=open # All open issues
br show <id>          # Full issue details with dependencies
br create --title="..." --type=task --priority=2
br update <id> --status=in_progress
br close <id> --reason "Completed"
br close <id1> <id2>  # Close multiple issues at once
br sync --flush-only  # Export to JSONL (NO git operations)
```

### Workflow Pattern

1. **Start**: Run `br ready` to find actionable work
2. **Claim**: Use `br update <id> --status=in_progress`
3. **Work**: Implement the task
4. **Complete**: Use `br close <id>`
5. **Sync**: Run `br sync --flush-only` then manually commit

### Key Concepts

- **Dependencies**: Issues can block other issues. `br ready` shows only unblocked work.
- **Priority**: P0=critical, P1=high, P2=medium, P3=low, P4=backlog (use numbers, not words)
- **Types**: task, bug, feature, epic, question, docs
- **Blocking**: `br dep add <issue> <depends-on>` to add dependencies

### Session Protocol

**Before ending any session, run this checklist:**

```bash
git status              # Check what changed
git add <files>         # Stage code changes
br sync --flush-only    # Export beads to JSONL
git add .beads/         # Stage beads changes
git commit -m "..."     # Commit everything together
git push                # Push to remote
```

### Best Practices

- Check `br ready` at session start to find available work
- Update status as you work (in_progress → closed)
- Create new issues with `br create` when you discover tasks
- Use descriptive titles and set appropriate priority/type
- Always `br sync --flush-only && git add .beads/` before ending session

<!-- end-bv-agent-instructions -->

## Landing the Plane (Session Completion)

**When ending a work session**, you MUST complete ALL steps below.

**MANDATORY WORKFLOW:**

1. **File issues for remaining work** - Create issues for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **Sync beads** - `br sync --flush-only` to export to JSONL
5. **Hand off** - Provide context for next session

---

## cass — Cross-Agent Session Search

`cass` indexes prior agent conversations (Claude Code, Codex, Cursor, Gemini, ChatGPT, etc.) so we can reuse solved problems.

**Rules:** Never run bare `cass` (TUI). Always use `--robot` or `--json`.

### Examples

```bash
cass health
cass search "async runtime" --robot --limit 5
cass view /path/to/session.jsonl -n 42 --json
cass expand /path/to/session.jsonl -n 42 -C 3 --json
cass capabilities --json
cass robot-docs guide
```

### Tips

- Use `--fields minimal` for lean output
- Filter by agent with `--agent`
- Use `--days N` to limit to recent history

stdout is data-only, stderr is diagnostics; exit code 0 means success.

Treat cass as a way to avoid re-solving problems other agents already handled.

---

Note for Codex/GPT-5.2:

You constantly bother me and stop working with concerned questions that look similar to this:

```
Unexpected changes (need guidance)

- Working tree still shows edits I did not make in Cargo.toml, Cargo.lock, src/runtime.rs, src/scope.rs. Please advise whether to keep/commit/revert these before any further work. I did not touch them.

Next steps (pick one)

1. Decide how to handle the unrelated modified files above so we can resume cleanly.
```

NEVER EVER DO THAT AGAIN. The answer is literally ALWAYS the same: those are changes created by the potentially dozen of other agents working on the project at the same time. This is not only a common occurence, it happens multiple times PER MINUTE. The way to deal with it is simple: you NEVER, under ANY CIRCUMSTANCE, stash, revert, overwrite, or otherwise disturb in ANY way the work of other agents. Just treat those changes identically to changes that you yourself made. Just fool yourself into thinking YOU made the changes and simply don't recall it for some reason.

## Note on Built-in TODO Functionality

Also, if I ask you to explicitly use your built-in TODO functionality, don't complain about this and say you need to use beads. You can use built-in TODOs if I tell you specifically to do so. Always comply with such orders.

---

## BMAD Method — AI Agent Orchestration System

Dự án aui sử dụng **BMAD Method v6** để tổ chức toàn bộ vòng đời phát triển sản phẩm, từ ideation đến implementation. BMAD cung cấp một hệ thống agents chuyên biệt, workflows có cấu trúc, và artifacts tiêu chuẩn hóa.

**Config module:** `_bmad/bmm/config.yaml`
**Artifacts planning:** `docs/planning-artifacts/`
**Artifacts implementation:** `docs/implementation-artifacts/`
**Communication language:** Vietnamese

---

### Agents (Team)

Mỗi agent có role, personality và specialization riêng. Gọi agent bằng slash command `/agent-name`.

| Slash Command | Agent | Icon | Role & Specialty |
|---|---|---|---|
| `/analyst` | Mary | 📊 | Business Analyst — market research, requirements elicitation, domain expertise |
| `/pm` | John | 📋 | Product Manager — PRD creation, stakeholder alignment, user interviews |
| `/ux-designer` | Sally | 🎨 | UX Designer — user research, interaction design, UI patterns |
| `/architect` | Winston | 🏗️ | Architect — distributed systems, cloud infrastructure, scalable patterns |
| `/dev` | Amelia | 💻 | Developer — story execution, TDD, code implementation |
| `/sm` | Bob | 🏃 | Scrum Master — sprint planning, story preparation, backlog management |
| `/qa` | Quinn | 🧪 | QA Engineer — test automation, API testing, E2E testing |
| `/tech-writer` | Paige | 📚 | Technical Writer — documentation, Mermaid diagrams, standards compliance |
| `/quick-flow-solo-dev` | Barry | 🚀 | Quick Flow Solo Dev — rapid spec + implementation, minimum ceremony |
| `/bmad-master` | BMad Master | 🧙 | Master orchestrator — workflow execution, knowledge custodian |

---

### BMM Module — 4-Phase Development Lifecycle

BMAD BMM module chia quá trình phát triển thành 4 phases tuần tự:

```
Phase 1: Analysis → Phase 2: Planning → Phase 3: Solutioning → Phase 4: Implementation
```

#### Phase 1 — Analysis (1-analysis)

| Slash Command | Agent | Mô tả | Output |
|---|---|---|---|
| `/brainstorming` | Mary 📊 | Ideation sessions với diverse techniques | Brainstorming session doc |
| `/market-research` | Mary 📊 | Market analysis, competitive landscape | Research documents |
| `/domain-research` | Mary 📊 | Industry deep dive, domain expertise | Research documents |
| `/technical-research` | Mary 📊 | Technical feasibility, architecture options | Research documents |
| `/create-product-brief` | Mary 📊 | Guided discovery để nail down product idea | Product brief |

#### Phase 2 — Planning (2-planning)

| Slash Command | Agent | Mô tả | Output |
|---|---|---|---|
| `/create-prd` ⚠️ Required | John 📋 | Expert-led PRD creation | `docs/planning-artifacts/prd/` |
| `/validate-prd` | John 📋 | Validate PRD comprehensiveness & coherence | PRD validation report |
| `/edit-prd` | John 📋 | Improve and enhance existing PRD | Updated PRD |
| `/create-ux-design` | Sally 🎨 | UX planning — recommended nếu UI là core | `docs/planning-artifacts/ux-design-specification/` |

#### Phase 3 — Solutioning (3-solutioning)

| Slash Command | Agent | Mô tả | Output |
|---|---|---|---|
| `/create-architecture` ⚠️ Required | Winston 🏗️ | Document technical decisions | `docs/planning-artifacts/architecture/` |
| `/create-epics-and-stories` ⚠️ Required | John 📋 | Create Epics & Stories listing | `docs/planning-artifacts/epics/` |
| `/check-implementation-readiness` ⚠️ Required | Winston 🏗️ | Validate PRD + UX + Arch + Epics alignment | `docs/planning-artifacts/` readiness report |

#### Phase 4 — Implementation (4-implementation)

> **Dev agents làm việc chủ yếu ở phase này.**

| Slash Command | Agent | Mô tả | Output |
|---|---|---|---|
| `/sprint-planning` ⚠️ Required | Bob 🏃 | Generate sprint plan — kicks off implementation | `docs/implementation-artifacts/` sprint status |
| `/sprint-status` | Bob 🏃 | Summarize sprint status, surface risks | Sprint status report |
| `/create-story` ⚠️ Required | Bob 🏃 | Prepare next story with full context | Story spec file |
| `/dev-story` ⚠️ Required | Amelia 💻 | Execute story implementation | Code + tests |
| `/code-review` | Amelia 💻 | Adversarial code review, find issues | Code review report |
| `/qa-generate-e2e-tests` | Quinn 🧪 | Generate automated API + E2E tests | Test suite |
| `/retrospective` | Bob 🏃 | Post-epic review, lessons learned | Retrospective report |
| `/correct-course` | Bob 🏃 | Navigate significant changes | Change proposal |

---

### Anytime Workflows (bất kỳ phase nào)

| Slash Command | Agent | Mô tả |
|---|---|---|
| `/bmad-help` | — | Get next steps, routing guidance |
| `/quick-spec` | Barry 🚀 | Quick tech spec cho small changes |
| `/quick-dev` | Barry 🚀 | Quick implementation cho small tasks |
| `/document-project` | Mary 📊 | Document brownfield project |
| `/generate-project-context` | Mary 📊 | Generate project-context.md cho AI agents |

**Tech Writer (Paige 📚) — load `/tech-writer` trước, sau đó yêu cầu:**
- **WD** — Write Document: mô tả chi tiết, agent viết theo best practices
- **US** — Update Standards: update `_bmad/_memory/tech-writer-sidecar/documentation-standards.md`
- **MG** — Mermaid Generate: tạo diagram từ mô tả
- **VD** — Validate Document: review document vs documentation standards
- **EC** — Explain Concept: technical explanation với examples và diagrams

---

### Implementation Story Cycle

Thứ tự chuẩn trong **Phase 4** cho mỗi story:

```
/create-story (Bob)
    ↓
/dev-story (Amelia)  ← implement + tests
    ↓
/code-review (Amelia) ← if issues → back to /dev-story
    ↓
Next /create-story hoặc /retrospective (nếu epic xong)
```

**Quan trọng:**
- Mỗi workflow chạy trong **fresh context window** riêng
- Story spec file phải được đọc đầy đủ trước khi implement
- `/code-review` có thể trigger `/dev-story` trở lại nếu tìm thấy issues
- Validation workflows nên dùng **LLM chất lượng cao** nếu có thể

---

### Sprint Artifacts Structure

```
docs/implementation-artifacts/
├── sprint-plan.md              # Generated by /sprint-planning
├── sprint-status.md            # Updated by /sprint-status
└── [epic-id]-[story-id]-[story-name].md   # Story spec files
```

**Story spec file naming pattern:** `[epic-number]-[story-number]-[kebab-case-title].md`
**Ví dụ:** `1-1-project-initialization-dependency-setup.md`

---

### Key File Locations

| Loại | Đường dẫn |
|---|---|
| Module config | `_bmad/bmm/config.yaml` |
| Agent definitions | `_bmad/bmm/agents/` |
| Workflow definitions | `_bmad/bmm/workflows/` |
| Planning artifacts | `docs/planning-artifacts/` |
| Implementation artifacts | `docs/implementation-artifacts/` |
| Project knowledge | `docs/` |
| BMAD help catalog | `_bmad/_config/bmad-help.csv` |
| Agent manifest | `_bmad/_config/agent-manifest.csv` |
| Tech writer memory | `_bmad/_memory/tech-writer-sidecar/` |

---

> **Ghi nhớ:** Mỗi dòng code phải phục vụ người dùng thật — không phải metrics giả tạo.
> *aui — Built with intent, not algorithm.*







<!-- bv-agent-instructions-v1 -->

---

## Beads Workflow Integration

This project uses [beads_viewer](https://github.com/Dicklesworthstone/beads_viewer) for issue tracking. Issues are stored in `.beads/` and tracked in git.

### Essential Commands

```bash
# View issues (launches TUI - avoid in automated sessions)
bv

# CLI commands for agents (use these instead)
bd ready              # Show issues ready to work (no blockers)
bd list --status=open # All open issues
bd show <id>          # Full issue details with dependencies
bd create --title="..." --type=task --priority=2
bd update <id> --status=in_progress
bd close <id> --reason="Completed"
bd close <id1> <id2>  # Close multiple issues at once
bd sync               # Commit and push changes
```

### Workflow Pattern

1. **Start**: Run `bd ready` to find actionable work
2. **Claim**: Use `bd update <id> --status=in_progress`
3. **Work**: Implement the task
4. **Complete**: Use `bd close <id>`
5. **Sync**: Always run `bd sync` at session end

### Key Concepts

- **Dependencies**: Issues can block other issues. `bd ready` shows only unblocked work.
- **Priority**: P0=critical, P1=high, P2=medium, P3=low, P4=backlog (use numbers, not words)
- **Types**: task, bug, feature, epic, question, docs
- **Blocking**: `bd dep add <issue> <depends-on>` to add dependencies

### Session Protocol

**Before ending any session, run this checklist:**

```bash
git status              # Check what changed
git add <files>         # Stage code changes
bd sync                 # Commit beads changes
git commit -m "..."     # Commit code
bd sync                 # Commit any new beads changes
git push                # Push to remote
```

### Best Practices

- Check `bd ready` at session start to find available work
- Update status as you work (in_progress → closed)
- Create new issues with `bd create` when you discover tasks
- Use descriptive titles and set appropriate priority/type
- Always `bd sync` before ending session

<!-- end-bv-agent-instructions -->
