# Epic 1: Project Foundation & Infrastructure

Thiết lập toàn bộ nền tảng kỹ thuật: scaffold project, cài dependencies, kết nối DB, CI/CD pipeline. Tech team có môi trường hoàn chỉnh để bắt đầu build feature.

**Requirements:** ARCH01–12

### Story 1.1: Project Initialization & Dependency Setup

As a developer,
I want to scaffold the Next.js project with all required dependencies installed and configured,
So that the entire team has a working, opinionated foundation to build features on.

**Acceptance Criteria:**

**Given** một thư mục trống
**When** chạy `npx create-next-app@latest aui --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-git`
**Then** project được tạo với TypeScript strict mode, Tailwind CSS v4, ESLint, App Router, cấu trúc `src/`
**And** import alias `@/*` hoạt động đúng

**Given** project đã scaffold xong
**When** cài dependencies: `next-auth@5 @auth/prisma-adapter bcryptjs`, `prisma @prisma/client @prisma/adapter-neon @neondatabase/serverless`, `bullmq ioredis`, `zod dompurify`, `@upstash/ratelimit @upstash/redis`, `marked`, `resend`
**Then** tất cả dependencies cài thành công không có conflict
**And** `npm run dev` khởi động Turbopack dev server không lỗi

**Given** project đang chạy
**When** chạy `npx shadcn@latest init` và `npx prisma init`
**Then** `components.json` và `prisma/schema.prisma` được tạo
**And** cấu trúc thư mục `src/app/`, `src/components/ui/`, `src/lib/`, `src/hooks/`, `src/types/`, `src/actions/`, `workers/` tồn tại
**And** `.env.example` có tất cả required env vars với placeholder

---

### Story 1.2: Database Schema & Initial Migration

As a developer,
I want Prisma schema với đầy đủ data models được định nghĩa và kết nối Neon Postgres,
So that tất cả features tiếp theo có thể persist data ngay mà không cần thay đổi schema lớn.

**Acceptance Criteria:**

**Given** Neon project đã tạo và `DATABASE_URL` trong `.env.local`
**When** định nghĩa `prisma/schema.prisma` với models: `User`, `Account`, `Session`, `Post`, `Reply`, `Follow`, `Like`, `Tag`, `PostTag`, `FeedItem`, `Notification`, `Report`, `ModerationLog`, `Appeal`
**Then** tất cả models có `deletedAt DateTime?` cho soft delete (trừ `Session`, `Account`, `ModerationLog`)
**And** `npx prisma generate` chạy thành công

**Given** schema đã định nghĩa
**When** chạy `npx prisma migrate dev --name init`
**Then** migration file được tạo và apply thành công lên Neon
**And** `npx prisma studio` hiển thị đúng tất cả tables

**Given** `src/lib/prisma.ts` được tạo
**When** import `prisma` client
**Then** connection dùng `@prisma/adapter-neon` với HTTP pooling (serverless compatible)
**And** `src/lib/env.ts` Zod-validate env vars — app throw error rõ ràng khi thiếu biến bắt buộc

---

### Story 1.3: Infrastructure Services Configuration

As a developer,
I want Upstash Redis client và BullMQ workers scaffold được cấu hình,
So that feed fanout và async jobs hoạt động ngay khi features liên quan được build.

**Acceptance Criteria:**

**Given** Upstash Redis URL và token trong `.env.local`
**When** import từ `@/lib/redis`
**Then** Upstash Redis client (`@upstash/redis`) kết nối đúng qua REST API
**And** `src/lib/utils/rateLimit.ts` hoạt động với `@upstash/ratelimit` sliding window

**Given** `src/lib/queue.ts` được tạo
**When** import BullMQ Queue instances
**Then** có 4 queues: `fanout-queue`, `notification-queue`, `email-queue`, `purge-queue`
**And** tất cả kết nối Upstash Redis qua `ioredis` với TLS config

**Given** thư mục `workers/` tồn tại
**When** xem các worker files
**Then** mỗi file có boilerplate: import BullMQ Worker, kết nối Redis, xử lý job với try/catch, log lỗi
**And** `src/middleware.ts` Auth.js v5 RBAC — unauthenticated redirect `/login`
**And** `src/types/index.ts` export `ActionResult<T>`, `PaginatedResult<T>`, `ErrorCode` enum

---

### Story 1.4: CI/CD Pipeline Setup

As a developer,
I want GitHub Actions CI và Vercel deployment tự động,
So that mọi PR được test tự động và code merge vào main được deploy production an toàn.

**Acceptance Criteria:**

**Given** repository trên GitHub
**When** tạo PR
**Then** `.github/workflows/ci.yml` chạy: ESLint, TypeScript check (`tsc --noEmit`), Vitest unit tests
**And** Vercel tạo preview deployment với unique URL

**Given** PR merge vào `main`
**When** `.github/workflows/deploy.yml` chạy
**Then** `npx prisma migrate deploy` thực thi trước Vercel deploy production
**And** deployment fail nếu migration fail

**Given** E2E tests config với Playwright
**When** CI chạy
**Then** `e2e/auth.spec.ts`, `e2e/feed.spec.ts`, `e2e/post.spec.ts`, `e2e/notifications.spec.ts` chạy trên preview URL
**And** CI fail với screenshot artifact nếu E2E test fail

---

### Story 1.5: Monitoring & Observability Setup

As a developer,
I want Sentry error tracking và Vercel Analytics cài và cấu hình,
So that production errors được phát hiện ngay và Core Web Vitals theo dõi liên tục.

**Acceptance Criteria:**

**Given** Sentry DSN trong environment variables
**When** unhandled exception xảy ra client hoặc server
**Then** Sentry capture lỗi với stack trace đầy đủ, user context, Next.js route context
**And** Sentry alert khi error rate tăng đột biến

**Given** Vercel Analytics và Speed Insights install
**When** user thực hiện page navigation
**Then** Vercel Analytics track page views không có PII (NFR28)
**And** Vercel Speed Insights thu thập Core Web Vitals (LCP, FCP) theo NFR05, NFR06

---
