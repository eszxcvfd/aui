# Starter Template Evaluation

### Primary Technology Domain

**Full-stack web application** — Next.js 15 hybrid SSR + SPA (App Router), monorepo all-in-one, browser-first, responsive mobile web.

### Starter Options Considered

| Option | Đánh giá |
|---|---|
| `ywc0008/next.js-neon-boilerplate` | React 19 + Next 15 + Auth.js + Prisma + Neon — gần nhất nhưng thiếu BullMQ, dùng Prisma thay Neon native adapter |
| `vercel/nextjs-postgres-nextauth-tailwindcss-template` | Official Vercel template — cũ hơn, không Neon-specific |
| `create-next-app@latest` + manual assembly | ✅ **Được chọn** — kiểm soát hoàn toàn từng dependency, phù hợp team nhỏ |
| T3 Stack | tRPC overhead không cần thiết cho project này |

**Lý do chọn manual assembly:** Không có starter template nào matching đúng 100% stack Next.js 15 + Neon + Auth.js v5 + BullMQ. Với team 1–2 developers, việc hiểu rõ mọi dependency quan trọng hơn tiết kiệm thời gian setup ban đầu.

### Selected Starter: `create-next-app@latest` + Manual Stack Assembly

**Initialization Command:**

```bash
npx create-next-app@latest aui \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --no-git
```

**Core Dependencies Install:**

```bash
# Auth
npm install next-auth@5 @auth/prisma-adapter bcryptjs
npm install -D @types/bcryptjs

# Database
npm install prisma @prisma/client @prisma/adapter-neon @neondatabase/serverless
npx prisma init

# Background Jobs
npm install bullmq ioredis

# Validation & Security
npm install zod dompurify
npm install -D @types/dompurify

# Rate Limiting
npm install @upstash/ratelimit @upstash/redis

# UI Components
npx shadcn@latest init

# Markdown
npm install marked
npm install -D @types/marked

# Email
npm install resend
```

### Architectural Decisions Provided by Starter

**Language & Runtime:**
TypeScript 5.x strict mode; Next.js 15.x với App Router; React 19.x

**Styling Solution:**
Tailwind CSS v4 (utility-first); shadcn/ui (Radix UI headless components) cho accessibility-first component library; CSS Variables cho design tokens (Light/Dark mode)

**Build Tooling:**
Turbopack cho `next dev` (faster HMR); Next.js build system cho production; `@/*` absolute import alias

**Project Structure:**
```
src/
  app/           # Next.js App Router (pages, layouts, API routes)
  components/    # Reusable UI components (shadcn + custom)
  lib/           # Shared utilities, db client, auth config
  hooks/         # Custom React hooks
  types/         # TypeScript type definitions
prisma/
  schema.prisma  # Database schema
workers/         # BullMQ worker processes (separate from Next.js)
```

**Database Layer:**
Prisma ORM 6.x với `@prisma/adapter-neon` (serverless HTTP connections — không cần connection pooling riêng trong Next.js serverless functions); Neon branching cho dev/staging environments

**Authentication:**
Auth.js v5 (`next-auth@5`) — unified `auth()` function hoạt động trong Server Components, Server Actions, middleware, và Route Handlers; `@auth/prisma-adapter` cho session persistence

**Testing Framework:**
Vitest (unit/integration); Playwright (E2E); Testing Library (component tests)

**Development Experience:**
ESLint + Prettier; TypeScript strict mode; Turbopack dev server; Prisma Studio cho DB inspection

**Note:** Project initialization sử dụng command trên nên là Story đầu tiên trong implementation backlog.

---
