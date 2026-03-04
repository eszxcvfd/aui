# Project Structure & Boundaries

### FR Category → Directory Mapping

| FR Group | Module Location |
|---|---|
| User Account & Identity (FR01–07) | `src/app/(auth)/` + `src/actions/user.ts` + `src/components/profile/` |
| Content Creation & Management (FR08–15) | `src/app/(main)/post/` + `src/actions/post.ts` + `src/components/thread/` |
| Feed & Content Discovery (FR16–21) | `src/app/(main)/feed/` + `src/actions/feed.ts` + `src/components/feed/` |
| Social Graph (FR22–26) | `src/actions/user.ts` + `src/components/profile/` |
| Notifications (FR27–31) | `src/app/api/sse/` + `src/actions/notification.ts` + `workers/notification.worker.ts` |
| Content Moderation (FR32–38) | `src/app/(main)/moderation/` + `src/actions/moderation.ts` |
| Administration (FR39–43) | `src/app/(main)/admin/` + `workers/purge.worker.ts` |

### Complete Project Directory Structure

```
aui/
├── README.md
├── package.json
├── next.config.ts
├── tailwind.config.ts          # Tailwind v4 config
├── tsconfig.json               # strict: true
├── .env.local                  # local dev secrets (gitignored)
├── .env.example                # template cho team
├── .gitignore
├── components.json             # shadcn/ui config
│
├── .github/
│   └── workflows/
│       ├── ci.yml              # PR: lint + Vitest + Playwright
│       └── deploy.yml          # main: prisma migrate deploy + Vercel
│
├── prisma/
│   ├── schema.prisma           # Single schema file
│   └── migrations/             # Auto-generated migration files
│
├── e2e/                        # Playwright E2E tests
│   ├── fixtures/
│   ├── auth.spec.ts
│   ├── feed.spec.ts
│   ├── post.spec.ts
│   └── notifications.spec.ts
│
├── workers/                    # BullMQ workers — deploy tới Render.com
│   ├── index.ts                # Entry: khởi chạy tất cả workers
│   ├── fanout.worker.ts        # FR16-17: Feed fanout khi post mới
│   ├── notification.worker.ts  # FR27-31: Batch & deliver notifications
│   ├── email.worker.ts         # FR03,FR07: Email verification & reset
│   └── purge.worker.ts         # FR43,NFR27: Hard delete sau 30 ngày
│
├── public/
│   ├── favicon.ico
│   ├── og-image.png
│   └── fonts/
│
└── src/
    ├── middleware.ts            # Auth.js RBAC middleware — edge runtime
    │
    ├── app/
    │   ├── globals.css          # Tailwind base + CSS design tokens
    │   ├── layout.tsx           # Root layout: fonts, metadata, providers
    │   ├── not-found.tsx
    │   ├── error.tsx
    │   │
    │   ├── (auth)/              # Route group — auth layout
    │   │   ├── layout.tsx       # Centered card layout
    │   │   ├── login/page.tsx   # FR02: Email + Google login
    │   │   ├── register/page.tsx          # FR01: Đăng ký
    │   │   ├── verify-email/page.tsx      # FR03: Xác minh email
    │   │   └── reset-password/page.tsx    # FR06: Reset mật khẩu
    │   │
    │   ├── (main)/              # Route group — main app layout
    │   │   ├── layout.tsx       # Navbar + sidebar + content
    │   │   ├── page.tsx         # Landing / redirect
    │   │   ├── feed/
    │   │   │   ├── page.tsx     # FR16: Following feed (SSR)
    │   │   │   └── loading.tsx
    │   │   ├── explore/
    │   │   │   ├── page.tsx     # FR17: Topic feed + FR20: Suggestions (SSG)
    │   │   │   └── loading.tsx
    │   │   ├── search/
    │   │   │   └── page.tsx     # FR18-19: Full-text search
    │   │   ├── post/
    │   │   │   ├── new/page.tsx            # FR08: Tạo post mới
    │   │   │   └── [id]/
    │   │   │       ├── page.tsx            # FR10-13: Post detail + thread (SSR)
    │   │   │       └── loading.tsx
    │   │   ├── profile/[username]/
    │   │   │   ├── page.tsx                # FR04-05: Profile view
    │   │   │   ├── followers/page.tsx      # FR24: Danh sách followers
    │   │   │   └── following/page.tsx      # FR25: Danh sách following
    │   │   ├── topic/[slug]/page.tsx       # FR17: Topic feed (SSG+ISR)
    │   │   ├── notifications/page.tsx      # FR31: Notification history
    │   │   ├── settings/
    │   │   │   ├── page.tsx                # FR04: Edit profile
    │   │   │   ├── account/page.tsx        # FR26: Interests, FR07: Delete
    │   │   │   └── data-export/page.tsx    # FR43: Data portability
    │   │   ├── moderation/                 # MODERATOR role+
    │   │   │   ├── layout.tsx              # RBAC guard
    │   │   │   ├── queue/page.tsx          # FR34-35: Report queue
    │   │   │   └── audit/page.tsx          # FR37: Audit log
    │   │   └── admin/                      # ADMIN role only
    │   │       ├── layout.tsx              # RBAC guard
    │   │       ├── page.tsx                # FR42: Platform metrics
    │   │       ├── users/page.tsx          # FR39,FR41: Roles, suspension
    │   │       └── appeals/page.tsx        # FR38: Appeal review
    │   │
    │   └── api/
    │       ├── auth/[...nextauth]/route.ts  # Auth.js handler
    │       └── sse/route.ts                 # FR27-30: SSE stream
    │
    ├── components/
    │   ├── ui/                  # shadcn/ui — KHÔNG EDIT trực tiếp
    │   ├── shared/
    │   │   ├── Navbar.tsx
    │   │   ├── Sidebar.tsx
    │   │   ├── Avatar.tsx
    │   │   ├── NotificationBadge.tsx
    │   │   ├── ThemeToggle.tsx
    │   │   └── SSEListener.tsx  # Client component — SSE EventSource
    │   ├── feed/
    │   │   ├── FeedList.tsx     # Infinite scroll
    │   │   ├── FeedItem.tsx     # Post preview card
    │   │   └── FeedSkeleton.tsx
    │   ├── thread/
    │   │   ├── ThreadNode.tsx   # Recursive nested reply component
    │   │   ├── PostCard.tsx     # Full post view
    │   │   ├── PostComposer.tsx # FR08: Markdown-lite editor
    │   │   └── ReplyForm.tsx    # FR09: Inline reply
    │   ├── profile/
    │   │   ├── ProfileHeader.tsx
    │   │   ├── ProfilePostList.tsx
    │   │   └── FollowButton.tsx # FR22-23: Follow/unfollow
    │   └── moderation/
    │       ├── ReportButton.tsx
    │       └── ModerationQueue.tsx
    │
    ├── lib/
    │   ├── auth.ts              # Auth.js v5: { handlers, auth, signIn, signOut }
    │   ├── prisma.ts            # Prisma singleton + Neon adapter
    │   ├── redis.ts             # Upstash Redis client
    │   ├── queue.ts             # BullMQ Queue instances
    │   ├── env.ts               # Zod-validated env vars
    │   ├── constants.ts         # MAX_POST_LENGTH=5000, FEED_PAGE_SIZE=20...
    │   ├── validations/
    │   │   ├── post.schema.ts
    │   │   ├── user.schema.ts
    │   │   └── moderation.schema.ts
    │   └── utils/
    │       ├── formatDate.ts    # VN timezone (Asia/Ho_Chi_Minh)
    │       ├── sanitizeHtml.ts  # DOMPurify wrapper
    │       ├── buildCursor.ts   # Cursor pagination
    │       └── rateLimit.ts     # Upstash ratelimit helper
    │
    ├── hooks/
    │   ├── useSSE.ts            # EventSource hook
    │   └── useInfiniteScroll.ts # IntersectionObserver hook
    │
    ├── types/
    │   └── index.ts             # ActionResult<T>, PaginatedResult<T>, ErrorCode
    │
    └── actions/                 # Server Actions
        ├── post.ts              # createPost, editPost, deletePost, likePost
        ├── user.ts              # followUser, updateProfile, deleteAccount
        ├── feed.ts              # getFollowingFeed, getTopicFeed
        ├── notification.ts      # markNotificationRead, getNotifications
        └── moderation.ts        # reviewReport, pinPost, hidePost, suspendUser
```

### Architectural Boundaries

#### API Boundaries

- **Auth handler:** `/api/auth/[...nextauth]` — Auth.js managed (GET + POST)
- **Real-time:** `/api/sse` — SSE stream, auth-gated, Redis pub/sub backed
- **No REST API layer:** Mutations đi qua Server Actions, không qua HTTP endpoints
- **External services:** Neon DB, Upstash Redis, Resend — chỉ access từ server-side code (never client)

#### Component Boundaries

- `components/ui/` → chỉ nhận props đơn giản, không biết về business logic
- `components/shared/` → có thể import từ `lib/` nhưng không import từ `actions/`
- `components/[feature]/` → có thể gọi Server Actions trực tiếp (Next.js 15 pattern)
- `SSEListener.tsx` → Client Component duy nhất giữ SSE connection; push events vào Zustand store

#### Service Boundaries

- **Next.js app ↔ Workers:** Giao tiếp một chiều qua BullMQ/Upstash Redis queue — không direct function call
- **Workers ↔ Database:** Workers có Prisma client riêng (cùng Neon connection string)
- **Workers ↔ Email:** Workers gọi Resend API trực tiếp khi xử lý email jobs
- **Workers ↔ Next.js:** Workers publish tới Redis channel → SSE handler nhận và stream tới client

#### Data Boundaries

- Tất cả DB writes trong Next.js context phải qua `src/actions/` (Server Actions)
- Tất cả DB reads trong Next.js context qua Server Components hoặc `src/actions/`
- Không DB access từ Client Components — chỉ gọi Server Actions
- Workers là consumers của BullMQ jobs, producers của Redis pub/sub notifications

### Data Flow Diagram

```
User Action (Browser)
  └─→ React Hook Form + Zod (client validation)
        └─→ Server Action invoked
              ├─→ auth() check
              ├─→ Zod safeParse (server re-validation)
              ├─→ Prisma write to Neon DB
              ├─→ BullMQ job enqueued to Upstash Redis
              └─→ Return ActionResult<T> to UI

BullMQ Worker (Render.com)
  └─→ Picks up job from Upstash Redis queue
        ├─→ fanout.worker: write FeedItem rows to Neon DB
        ├─→ notification.worker: write Notification rows + Redis PUBLISH
        ├─→ email.worker: call Resend API
        └─→ purge.worker: hard delete rows from Neon DB

Redis PUBLISH (notification channel)
  └─→ /api/sse Route Handler polls/subscribes
        └─→ Server-Sent Event stream to Browser EventSource
              └─→ useSSE hook → Zustand NotificationStore
                    └─→ NotificationBadge UI update (no page reload)
```

### External Integrations

| Service | Purpose | Access Point |
|---|---|---|
| Neon Postgres | Primary database | `src/lib/prisma.ts` + `workers/*.worker.ts` |
| Upstash Redis | Queue + cache + pub/sub | `src/lib/redis.ts` + `src/lib/queue.ts` |
| Auth.js (Google OAuth) | Authentication | `src/lib/auth.ts` |
| Resend | Transactional email | `workers/email.worker.ts` |
| Vercel | App hosting + CDN | Deployment target |
| Render.com | Worker hosting | Workers deployment target |
| Sentry | Error tracking | Next.js SDK (auto-instrumented) |

---
