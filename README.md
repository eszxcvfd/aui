# aui — Connection Over Attention

> Nền tảng cuộc trò chuyện xã hội được xây dựng trên triết lý **"connection over attention"** — một lựa chọn kiến trúc sản phẩm có chủ đích, đối lập hoàn toàn với mô hình quảng cáo của Threads, X, và Facebook.

---

## Giới thiệu

**aui** tối ưu cho chiều sâu cuộc trò chuyện, sự an toàn cảm xúc, và mối kết nối thật sự — thay vì tối ưu cho engagement metrics và doanh thu advertiser.

**Thị trường mục tiêu:** Người dùng Việt Nam và cộng đồng nói tiếng Việt, đặc biệt ba nhóm:

- **Conversation Depth Seekers** — muốn thảo luận chuyên môn nghiêm túc bằng tiếng Việt
- **Micro-Community Builders** — muốn xây cộng đồng nhỏ nhưng loyal và thật
- **Signal-Over-Noise Seekers** — founder, builder cần feed sạch, không drama

**North Star Metric:** *Conversation Graph Density* — không phải DAU hay impression.

---

## Tech Stack

| Layer | Công nghệ |
|---|---|
| **Framework** | Next.js 15 (App Router, Server Components) |
| **Language** | TypeScript (strict mode) |
| **Database** | Neon Postgres (serverless) + Prisma ORM |
| **Cache / Queue** | Upstash Redis (BullMQ backing store + pub/sub) |
| **Auth** | Auth.js v5 (email + Google OAuth) |
| **UI** | shadcn/ui + Tailwind CSS v4 |
| **State** | Zustand (client micro-stores) |
| **Forms** | React Hook Form + Zod |
| **Real-time** | Server-Sent Events (SSE) |
| **Email** | Resend |
| **App Hosting** | Vercel (Singapore region) |
| **Worker Hosting** | Render.com (BullMQ long-running workers) |
| **Testing** | Vitest (unit) + Playwright (E2E) |
| **Monitoring** | Sentry + Vercel Analytics |
| **CI/CD** | GitHub Actions + Vercel auto-deploy |

---

## Cấu trúc thư mục

```
aui/
├── README.md
├── AGENTS.md                   # Hướng dẫn cho AI agents
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json               # strict: true
├── .env.local                  # local dev secrets (gitignored)
├── .env.example                # template cho team
├── components.json             # shadcn/ui config
│
├── .github/workflows/
│   ├── ci.yml                  # PR: lint + Vitest + Playwright
│   └── deploy.yml              # main: prisma migrate deploy + Vercel
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── e2e/                        # Playwright E2E tests
│   ├── fixtures/
│   ├── auth.spec.ts
│   ├── feed.spec.ts
│   ├── post.spec.ts
│   └── notifications.spec.ts
│
├── workers/                    # BullMQ workers — deploy tới Render.com
│   ├── index.ts
│   ├── fanout.worker.ts        # Feed fanout khi post mới
│   ├── notification.worker.ts  # Batch & deliver notifications
│   ├── email.worker.ts         # Email verification & reset
│   └── purge.worker.ts         # Hard delete sau 30 ngày
│
├── public/
│   ├── favicon.ico
│   ├── og-image.png
│   └── fonts/
│
└── src/
    ├── middleware.ts            # Auth.js RBAC middleware — edge runtime
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── (auth)/              # login, register, verify-email, reset-password
    │   ├── (main)/              # feed, explore, search, post, profile, settings,
    │   │                        #   notifications, moderation, admin
    │   └── api/
    │       ├── auth/[...nextauth]/route.ts
    │       └── sse/route.ts     # Real-time SSE stream
    ├── components/
    │   ├── ui/                  # shadcn/ui — KHÔNG EDIT trực tiếp
    │   ├── shared/              # Navbar, Sidebar, Avatar, NotificationBadge...
    │   ├── feed/                # FeedList, FeedItem, FeedSkeleton
    │   ├── thread/              # ThreadNode, PostCard, PostComposer, ReplyForm
    │   ├── profile/             # ProfileHeader, ProfilePostList, FollowButton
    │   └── moderation/          # ReportButton, ModerationQueue
    ├── lib/
    │   ├── auth.ts              # Auth.js config
    │   ├── prisma.ts            # Prisma singleton
    │   ├── redis.ts             # Upstash Redis client
    │   ├── queue.ts             # BullMQ Queue definitions
    │   ├── env.ts               # Zod-validated env vars
    │   ├── constants.ts         # MAX_POST_LENGTH=5000, FEED_PAGE_SIZE=20
    │   ├── validations/         # Zod schemas dùng chung client + server
    │   └── utils/               # formatDate, sanitizeHtml, buildCursor, rateLimit
    ├── hooks/
    │   ├── useSSE.ts
    │   └── useInfiniteScroll.ts
    ├── types/
    │   └── index.ts             # ActionResult<T>, PaginatedResult<T>, ErrorCode
    └── actions/                 # Server Actions theo feature
        ├── post.ts
        ├── user.ts
        ├── feed.ts
        ├── notification.ts
        └── moderation.ts
```

---

## Cài đặt & chạy local

### Yêu cầu

- Node.js >= 20
- pnpm (hoặc npm/yarn)
- Tài khoản [Neon](https://neon.tech) (Postgres)
- Tài khoản [Upstash](https://upstash.com) (Redis)
- Tài khoản [Resend](https://resend.com) (Email)
- Google OAuth credentials

### Bước 1: Clone & install dependencies

```bash
git clone <repo-url> aui
cd aui
pnpm install
```

### Bước 2: Cài đặt environment variables

```bash
cp .env.example .env.local
```

Điền các giá trị vào `.env.local`:

```env
# Database
DATABASE_URL="postgresql://..."        # Neon connection string

# Auth.js
AUTH_SECRET="..."                      # openssl rand -base64 32
AUTH_GOOGLE_ID="..."
AUTH_GOOGLE_SECRET="..."

# Upstash Redis
UPSTASH_REDIS_REST_URL="..."
UPSTASH_REDIS_REST_TOKEN="..."

# Resend
RESEND_API_KEY="..."
EMAIL_FROM="noreply@yourdomain.com"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Bước 3: Khởi tạo database

```bash
pnpm prisma migrate dev
pnpm prisma db seed   # (nếu có seed file)
```

### Bước 4: Chạy development server

```bash
# Next.js app
pnpm dev

# BullMQ workers (terminal riêng)
pnpm workers:dev
```

Mở [http://localhost:3000](http://localhost:3000)

---

## Testing

```bash
# Unit tests (Vitest)
pnpm test

# Unit tests với watch mode
pnpm test:watch

# E2E tests (Playwright)
pnpm test:e2e

# E2E với UI
pnpm test:e2e:ui
```

---

## Deployment

### Vercel (Next.js App)

1. Connect GitHub repo vào Vercel
2. Thiết lập environment variables trong Vercel dashboard
3. Vercel tự động deploy khi push lên `main`

### Render.com (BullMQ Workers)

1. Tạo Web Service mới trên Render.com
2. Build command: `pnpm install && pnpm build:workers`
3. Start command: `node dist/workers/index.js`
4. Thiết lập environment variables (cùng Neon URL + Upstash URL)

### Database Migrations (CI/CD)

Migrations chạy tự động trong GitHub Actions workflow trước khi deploy:

```bash
npx prisma migrate deploy
```

---

## Architecture Overview

```
User (Browser)
  └─→ React Hook Form + Zod (client validation)
        └─→ Server Action
              ├─→ auth() check
              ├─→ Zod safeParse (server re-validation)
              ├─→ Prisma write → Neon DB
              ├─→ BullMQ job → Upstash Redis queue
              └─→ ActionResult<T> → UI

BullMQ Worker (Render.com)
  └─→ Picks up job từ Upstash Redis
        ├─→ fanout.worker: write FeedItem rows → Neon DB
        ├─→ notification.worker: write Notification + Redis PUBLISH
        ├─→ email.worker: call Resend API
        └─→ purge.worker: hard delete rows sau 30 ngày

Redis PUBLISH (notification channel)
  └─→ /api/sse Route Handler
        └─→ SSE stream → Browser EventSource
              └─→ useSSE hook → Zustand NotificationStore
                    └─→ NotificationBadge UI update (no reload)
```

**Chi tiết kiến trúc:** xem [`docs/planning-artifacts/architecture/`](docs/planning-artifacts/architecture/)

---

## Epics & Roadmap

| Epic | Mô tả |
|---|---|
| **Epic 1** | Project Foundation & Infrastructure |
| **Epic 2** | User Identity & Authentication |
| **Epic 3** | Content Creation & Thread Discussions |
| **Epic 4** | Social Graph & Feed |
| **Epic 5** | Search & Discovery |
| **Epic 6** | Real-time Notifications |
| **Epic 7** | Trust, Safety & Administration |

**Chi tiết stories:** xem [`docs/planning-artifacts/epics/`](docs/planning-artifacts/epics/)

---

## Tài liệu

| Tài liệu | Đường dẫn |
|---|---|
| Product Brief | [`docs/planning-artifacts/product-brief-aui-2026-03-03.md`](docs/planning-artifacts/product-brief-aui-2026-03-03.md) |
| PRD | [`docs/planning-artifacts/prd/`](docs/planning-artifacts/prd/) |
| UX Design Spec | [`docs/planning-artifacts/ux-design-specification/`](docs/planning-artifacts/ux-design-specification/) |
| Architecture | [`docs/planning-artifacts/architecture/`](docs/planning-artifacts/architecture/) |
| Epics & Stories | [`docs/planning-artifacts/epics/`](docs/planning-artifacts/epics/) |
| Implementation Readiness Report | [`docs/planning-artifacts/implementation-readiness-report-2026-03-04.md`](docs/planning-artifacts/implementation-readiness-report-2026-03-04.md) |
| Sprint Artifacts | [`docs/implementation-artifacts/`](docs/implementation-artifacts/) |

---

## Contributing

- Mọi feature phải được implement qua story có sẵn trong sprint plan
- Tuân thủ [AGENTS.md](AGENTS.md) — đặc biệt các naming conventions và anti-patterns
- Tests: unit test cho utils/hooks, E2E test cho critical user flows
- PR cần pass CI (lint + Vitest + Playwright) trước khi merge

---

*aui — Built with intent, not algorithm.*
