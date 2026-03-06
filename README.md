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

### Current State (Story 1.1)

```text
aui/
├── AGENTS.md
├── README.md
├── package.json
├── .env.example
├── docs/
│   ├── implementation-artifacts/
│   └── planning-artifacts/
├── prisma/
│   └── schema.prisma
├── scripts/
│   └── scan-secrets.mjs
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── not-found.tsx
│   └── lib/
│       └── utils.ts
└── workers/   (scaffold directory)
```

### Target State (Planned Roadmap)

Cấu trúc đầy đủ theo kiến trúc mục tiêu (auth routes, actions theo feature, workers hoàn chỉnh, e2e suite, moderation/admin modules, v.v.) sẽ được triển khai dần theo các story Epic 1+.

Nguồn chuẩn cho target architecture:
- `docs/planning-artifacts/architecture/project-structure-boundaries.md`
- `docs/planning-artifacts/epics/epic-list.md`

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

**Lưu ý bảo mật OAuth (bắt buộc):**
- Không commit hoặc lưu file export OAuth chứa `client_secret` trong repo (đặc biệt trong `docs/`).
- Chỉ dùng biến `AUTH_GOOGLE_ID` và `AUTH_GOOGLE_SECRET` qua `.env.local` hoặc secret manager của môi trường deploy.
- Nếu phát hiện lộ secret, thực hiện rotation theo runbook: `docs/security/oauth-secret-rotation-2026-03-05.md`.
- Quản trị local-only artifacts (temp/debug/quarantine): `docs/security/local-artifact-governance-2026-03-06.md`.


### Bước 3: Khởi tạo database

```bash
pnpm prisma migrate dev
pnpm prisma db seed   # (nếu có seed file)
```

### Bước 4: Chạy development server

```bash
# Next.js app (available ở Story 1.1)
pnpm dev
```

BullMQ worker runner (`pnpm workers:dev`) là **planned command** cho các story tiếp theo và hiện chưa có script tương ứng trong `package.json`.

Mở [http://localhost:3000](http://localhost:3000)

---

## Testing

Ở phạm vi Story 1.1, `package.json` **chưa có** các script test (`test`, `test:watch`, `test:e2e`, `test:e2e:ui`).

Các command dưới đây là **target-state/planned** cho giai đoạn tiếp theo:

```bash
# Unit tests (Vitest) - planned
pnpm test

# Unit tests với watch mode - planned
pnpm test:watch

# E2E tests (Playwright) - planned
pnpm test:e2e

# E2E với UI - planned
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
2. Build command (planned, chưa có script trong `package.json` ở Story 1.1): `pnpm install && pnpm build:workers`
3. Start command (planned, áp dụng khi worker bundle đã được triển khai): `node dist/workers/index.js`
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

