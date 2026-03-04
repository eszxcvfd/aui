# Implementation Patterns & Consistency Rules

### Critical Conflict Points Identified

7 nhóm conflict tiềm năng nếu không có patterns rõ ràng:

1. Database field naming (`userId` vs `user_id`)
2. File/component naming (`UserCard.tsx` vs `user-card.tsx`)
3. API response format (wrapped vs direct object)
4. Date format (ISO string vs Unix timestamp)
5. Error structure (`{ error }` vs `{ message, code }`)
6. Test file location (co-located vs `__tests__/` folder)
7. BullMQ job naming (`fanout` vs `feed:fanout` vs `FANOUT_JOB`)

### Naming Patterns

#### Database (Prisma Schema)

- Models: `PascalCase` đơn số — `User`, `Post`, `FeedItem`, `FollowRelation`, `Notification`
- Fields: `camelCase` — `userId`, `createdAt`, `deletedAt`, `isVerified`, `bodyMarkdown`
- Relation fields: `camelCase` tên model — `author`, `replies`, `feedItems`, `followers`
- Index: Prisma tự generate tên từ `@@index([field])` — không đặt tên thủ công
- Enum names: `PascalCase` — `UserRole`, `PostStatus`, `NotificationType`
- Enum values: `SCREAMING_SNAKE_CASE` — `GUEST`, `USER`, `MODERATOR`, `ADMIN`

#### API Endpoints (Route Handlers)

- Path: `kebab-case`, số nhiều: `/api/posts`, `/api/feed-items`, `/api/notifications`
- Dynamic segments: `[id]` (Next.js convention): `/api/posts/[id]/replies`
- Query params: `camelCase`: `?userId=`, `?cursor=`, `?limit=`, `?topicSlug=`
- SSE: `/api/sse` (duy nhất, không thêm sub-paths)

#### TypeScript Code

- Components: `PascalCase` + `.tsx` — `PostCard.tsx`, `ThreadNode.tsx`, `FeedItem.tsx`
- Hooks: `camelCase` prefix `use` — `useFeed.ts`, `useNotifications.ts`
- Server Actions: `camelCase` động từ đầu — `createPost`, `deletePost`, `followUser`, `reportContent`
- Utilities: `camelCase` — `formatDate.ts`, `sanitizeHtml.ts`, `buildCursor.ts`
- Types/Interfaces: `PascalCase` không prefix — `Post`, `User`, `FeedItem`, `ApiResult<T>`
- Constants: `SCREAMING_SNAKE_CASE` — `MAX_POST_LENGTH = 5000`, `FEED_PAGE_SIZE = 20`
- Zod schemas: `camelCase` suffix `Schema` — `createPostSchema`, `userProfileSchema`
- Environment: `src/lib/env.ts` — Zod-validated env object, import `env.DATABASE_URL` (không dùng `process.env` trực tiếp)

#### BullMQ Jobs

- Queue names: `kebab-case` — `feed-fanout`, `notifications`, `email`, `purge`
- Job names: `camelCase` — `fanoutPost`, `sendEmailVerification`, `purgeDeletedContent`, `batchNotifications`

### Structure Patterns

#### Project Organization

```
src/
  app/
    (auth)/            # Route group: login, register, verify-email
    (main)/            # Route group: feed, profile, post, topic, settings
    api/
      sse/             # GET — SSE real-time notifications
      [feature]/       # Route Handlers theo feature
    not-found.tsx
    error.tsx
    layout.tsx
  components/
    ui/                # shadcn/ui components — KHÔNG EDIT trực tiếp
    shared/            # Shared: Avatar, PostCard, ThreadNode, Skeleton...
    [feature]/         # Feature-scoped: feed/, thread/, profile/, moderation/
  lib/
    auth.ts            # Auth.js config — export { handlers, auth, signIn, signOut }
    prisma.ts          # Prisma client singleton
    redis.ts           # Upstash Redis client singleton
    queue.ts           # BullMQ Queue definitions
    env.ts             # Zod-validated environment variables
    validations/       # Zod schemas dùng chung client + server
    utils/             # Pure utility functions (không side effects)
    constants.ts       # App-wide constants
  hooks/               # React custom hooks
  types/               # Global TypeScript types (augmentations, shared types)
  actions/             # Server Actions theo feature
    post.ts
    user.ts
    feed.ts
    notification.ts
    moderation.ts
workers/               # BullMQ workers — NGOÀI src/, chạy trên Render.com
  fanout.worker.ts
  notification.worker.ts
  email.worker.ts
  purge.worker.ts
prisma/
  schema.prisma
  migrations/
e2e/                   # Playwright E2E tests
```

#### Test File Location

- Unit/component tests: Co-located cạnh file — `PostCard.tsx` → `PostCard.test.tsx`
- E2E tests: `/e2e/` folder ở root — `e2e/feed.spec.ts`, `e2e/auth.spec.ts`
- Test utilities/fixtures: `/e2e/fixtures/` và `src/__tests__/helpers/`

### Format Patterns

#### Server Action Response (Result Pattern)

```typescript
// Type definition — src/types/index.ts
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

// Usage — mọi Server Action phải return type này
export async function createPost(input: unknown): Promise<ActionResult<Post>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Unauthorized', code: 'UNAUTHORIZED' }
  // ...
  return { success: true, data: post }
}
```

#### Pagination (Cursor-based)

```typescript
// Request query: ?cursor=<post_id>&limit=20
// Response type
type PaginatedResult<T> = {
  items: T[]
  nextCursor: string | null
  hasMore: boolean
}
```

#### Date/Time Format

- Database: Prisma `DateTime` → PostgreSQL `TIMESTAMPTZ` (luôn có timezone)
- API/JSON truyền: ISO 8601 string — `"2026-03-04T18:22:01+07:00"` (KHÔNG dùng Unix timestamp)
- Display UI: format theo `Asia/Ho_Chi_Minh` timezone, relative time cho feeds ("2 giờ trước")

#### JSON Field Naming

`camelCase` xuyên suốt — TypeScript convention, Prisma mặc định.
Không dùng `snake_case` trong JSON API response.

### Communication Patterns

#### BullMQ Job Payload

```typescript
// Luôn bao gồm: version để backward compatibility
type FanoutJobData = {
  postId: string
  authorId: string
  triggeredAt: string  // ISO 8601
  version: 1
}
```

#### SSE Event Format

```typescript
// event: notification
// data: JSON string của NotificationEvent
type NotificationEvent = {
  type: 'REPLY' | 'FOLLOW' | 'LIKE'
  actorId: string
  targetId: string    // postId hoặc userId tùy type
  createdAt: string   // ISO 8601
  read: false
}
```

#### Zustand Stores

Mỗi concern = 1 store riêng biệt:
- `useNotificationStore` — badge count, notification list
- `useAuthUIStore` — modal open states, auth flow UI
- `useThemeStore` — light/dark preference

Không dùng 1 global store chứa tất cả.

### Process Patterns

#### Auth Check (mọi Server Action)

```typescript
// Bắt buộc ở đầu mọi Server Action cần auth
const session = await auth()
if (!session?.user) {
  return { success: false, error: 'Unauthenticated', code: 'UNAUTHORIZED' }
}
```

#### Zod Validation (mọi Server Action)

```typescript
// Validate TRƯỚC khi xử lý logic
const parsed = createPostSchema.safeParse(rawInput)
if (!parsed.success) {
  return { success: false, error: parsed.error.message, code: 'VALIDATION_ERROR' }
}
const { title, body } = parsed.data
```

#### Soft Delete Query Rule

```typescript
// ✅ ĐÚNG — luôn filter deletedAt
await prisma.post.findMany({ where: { authorId, deletedAt: null } })

// ❌ SAI — thiếu filter deletedAt
await prisma.post.findMany({ where: { authorId } })
```

#### Loading States

- Page-level: `loading.tsx` với Skeleton UI (Next.js Suspense)
- Server Action mutations: `useTransition` → `isPending` state
- Component: shadcn `Skeleton` component — không tự tạo loading spinner mới

### Enforcement Guidelines

**All AI Agents MUST:**

- Import Prisma client từ `@/lib/prisma` — KHÔNG `new PrismaClient()`
- Import auth từ `@/lib/auth` — KHÔNG config lại Auth.js
- Import env vars từ `@/lib/env` — KHÔNG dùng `process.env` trực tiếp trong logic
- Return `ActionResult<T>` từ mọi Server Action
- Filter `deletedAt: null` trong mọi query user-generated content
- Validate Zod schema ở đầu mọi Server Action (sau auth check)
- Date truyền qua API: ISO 8601 string
- Pagination: cursor-based với `{ items, nextCursor, hasMore }` shape

**Anti-Patterns — NGHIÊM CẤM:**

- ❌ `new PrismaClient()` trong bất kỳ file nào ngoài `lib/prisma.ts`
- ❌ `throw new Error()` trong Server Actions (dùng Result pattern)
- ❌ `process.env.DATABASE_URL` dùng trực tiếp (import từ `env.ts`)
- ❌ `any` type trong TypeScript strict mode
- ❌ Direct DB query trong React Server Component (phải tách vào service function)
- ❌ `WHERE id = ?` mà không kèm `deletedAt = null` cho user content
- ❌ Unix timestamp trong API response (dùng ISO string)
- ❌ Single Zustand store cho tất cả global state

---
