# Core Architectural Decisions

### Decision Priority Analysis

**Critical (block implementation):**

- Fanout-on-write architecture với BullMQ
- Database sessions (RBAC + suspend/ban support)
- Server Actions + Route Handlers hybrid pattern
- Result pattern error handling

**Important (shape architecture):**

- Redis (Upstash) đa mục đích: sessions, feed cache, rate limit, BullMQ backing store
- Soft delete + scheduled purge strategy
- Vercel (app) + Render.com (workers) split hosting

**Deferred (post-MVP):**

- Elasticsearch migration (khi posts >100K)
- WebSocket upgrade (nếu SSE không đủ)
- tRPC (không cần trong MVP)

### Data Architecture

**1.1 Caching Strategy**

- Decision: Redis đa mục đích — session cache, hot following feed cache, rate limiting counters, BullMQ job queue backing store
- Provider: Upstash Redis (serverless REST API, compatible với Vercel edge)
- Rationale: Single Redis instance giảm operational overhead; Upstash serverless model phù hợp Vercel

**1.2 Soft Delete Strategy**

- Decision: Soft delete với `deletedAt` timestamp trên tất cả user-generated content
- Implementation: Scheduled BullMQ `purge` job thực hiện hard delete sau 30 ngày (đáp ứng NFR27)
- Affects: `posts`, `replies`, `likes`, `users`, `follows`, `notifications` tables
- Convention: Tất cả Prisma queries phải filter `WHERE deletedAt IS NULL` — enforce qua Prisma middleware hoặc per-query convention
- Rationale: Cho phép appeal system (FR38), data recovery window, compliance với right-to-delete

**1.3 Feed Fanout Architecture**

- Decision: Fanout-on-write (hybrid) qua BullMQ async queue
- Flow: User creates post → write `Post` record → enqueue BullMQ `fanout` job → worker reads follower list → write `FeedItem` rows for each follower → feed read = simple `SELECT * FROM feed_items WHERE userId = ? ORDER BY createdAt DESC` + cursor pagination
- Eventual consistency: ≤30s acceptable per NFR03
- Edge case: Users với >5.000 followers → async fanout vẫn ok ở MVP; fanout-on-read migration path nếu cần ở Phase 2
- Rationale: Simple read path critical for p95 <400ms (NFR01); BullMQ handles async write complexity

### Authentication & Security

**2.1 Authorization Pattern**

- Decision: Middleware-based RBAC với 4 roles: Guest, User, Moderator, Admin
- Implementation: `middleware.ts` kiểm tra session + role → redirect/allow ở edge; Server Actions re-validate role trước mọi mutation (defense in depth)
- Role hierarchy: Guest < User < Moderator < Admin (additive permissions)
- Rationale: Edge-compatible middleware; role check tại điểm sớm nhất trong request lifecycle

**2.2 Session Storage**

- Decision: Database sessions qua `@auth/prisma-adapter`
- Rationale: Cho phép server-side session revocation (cần thiết cho FR41 account suspension/ban); supports refresh token rotation per NFR10
- Sessions table: quản lý bởi Auth.js Prisma adapter schema

**2.3 Error Handling Standard**

- Decision: Result pattern — Server Actions và service functions return typed objects
- Format: `{ success: true, data: T }` hoặc `{ success: false, error: string, code: ErrorCode }`
- Rule: Không throw unhandled exceptions trong business logic; Next.js error boundaries cho UI-level errors
- Rationale: Type-safe error propagation xuyên suốt; tránh uncaught exception crashes

### API & Communication Patterns

**3.1 API Design Pattern**

- Decision: Server Actions + Route Handlers hybrid
- Server Actions: tất cả mutations (post create/edit/delete, follow, like, report, moderation actions)
- Route Handlers: SSE endpoint `/api/sse`, public webhook receivers, nếu cần external API
- Server Components: data fetching trực tiếp từ DB — không qua API layer
- Rationale: Eliminates client-server API surface cho mutations; type-safe end-to-end; tận dụng Next.js 15 App Router patterns

**3.2 Real-time Notifications**

- Decision: Server-Sent Events (SSE) qua `/api/sse` Route Handler
- Client: native `EventSource` API (không cần library)
- Server: Upstash Redis Pub/Sub → SSE stream events khi có notification mới
- Scope: in-app notifications chỉ (FR27–FR31); không typing indicators, không DM trong MVP

### Frontend Architecture

**4.1 State Management**

- Decision: Minimal state — React built-ins + Zustand micro-store
- Server state: Server Components fetch trực tiếp (không cần React Query)
- Local UI state: `useState` / `useReducer`
- Global client state: Zustand cho notification badge count, auth UI state, theme preference
- Rationale: Phù hợp Server Components paradigm; minimal bundle size; không over-engineer cho MVP scale

**4.2 Form Handling**

- Decision: React Hook Form + Zod
- Zod schemas shared giữa client validation và Server Action validation (single source of truth)
- Rationale: Type-safe; hiệu năng tốt (uncontrolled inputs); tích hợp tốt với Server Actions

**4.3 Rendering Strategy**

- Public post pages: **SSR** (Next.js dynamic rendering) — SEO indexable, unique shareable URLs per FR15
- Logged-in feed: **Server Components + CSR** hybrid — fast navigation
- Static pages (landing, about, topic index): **SSG** — zero server cost
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl), 1536px (2xl) per UX spec

### Infrastructure & Deployment

**5.1 App Hosting: Vercel**

- Next.js app on Vercel
- Automatic preview deployments per PR; Edge Network CDN; Singapore region
- Rationale: Best DX + performance cho Next.js; zero-config; built-in Vercel Analytics

**5.2 BullMQ Worker Hosting: Render.com**

- Separate long-running Node.js worker service on Render.com
- Workers: `fanout-worker`, `notification-worker`, `email-worker`, `purge-worker`
- Connects to same Upstash Redis as Vercel app
- Rationale: BullMQ requires long-running process — incompatible với Vercel serverless; Render.com cho Node.js background workers

**5.3 Database: Neon Postgres (Serverless)**

- Neon serverless Postgres với branching cho dev/staging/prod environments
- Connection: `@prisma/adapter-neon` với HTTP pooling (serverless compatible)
- Backup: Neon built-in daily snapshots + PITR (7 ngày) per NFR21

**5.4 Redis: Upstash Redis**

- Serverless Redis với REST API — compatible với Vercel Edge functions
- Use cases: BullMQ job queue, SSE pub/sub, rate limiting (`@upstash/ratelimit`), session cache

**5.5 Monitoring & Logging**

- Error tracking: Sentry (Next.js SDK) — client + server errors
- Performance: Vercel Analytics + Vercel Speed Insights (Core Web Vitals)
- Logs: Vercel Log Drains cho production logs
- Alerting: Sentry alerts cho error rate spikes

**5.6 CI/CD**

- GitHub Actions: run Vitest + Playwright tests on PR
- Vercel: automatic preview deployment on PR; production deploy on merge to `main`
- Prisma migrations: `npx prisma migrate deploy` trong GitHub Actions workflow trước deploy

### Decision Impact Analysis

**Cascading Implications:**

1. Upstash Redis → BullMQ cần Upstash-compatible Redis client (`ioredis` với Upstash TLS config)
2. Render + Vercel split → cần sync environment variables (Neon URL, Upstash URL) ở cả hai platforms
3. Soft delete → convention bắt buộc: mọi Prisma query filter `WHERE deletedAt IS NULL`; cân nhắc Prisma middleware để enforce toàn bộ
4. Server Actions → CSRF protection tự động (Next.js built-in); không cần custom CSRF middleware
5. Database sessions → `Session` table cần index trên `userId` + `expires` để cleanup performance

**Implementation Sequence:**

1. Project scaffold (`create-next-app`) + dependency install
2. Neon DB setup + Prisma schema + initial migrations
3. Auth.js v5 + Google OAuth + email/password
4. Core data models: User, Post, Reply, Follow, Like, Tag
5. Feed architecture: Post create → BullMQ fanout → FeedItem
6. Feed read: Following feed + Topic feed
7. Notifications: SSE endpoint + notification workers
8. Moderation: Report, block, moderator queue
9. Search: PostgreSQL FTS
10. Admin: Role management, metrics, account actions

---
