# Story 1.1: Project Initialization & Dependency Setup

Status: in-progress

## Story

As a developer,
I want to scaffold the Next.js project with all required dependencies installed and configured,
so that the entire team has a working, opinionated foundation to build features on.

## Acceptance Criteria

**AC1 — Project Scaffold:**
- **Given** một thư mục trống tại root workspace
- **When** chạy lệnh `create-next-app` với đúng flags
- **Then** project được tạo với TypeScript strict mode, Tailwind CSS v4, ESLint, App Router, cấu trúc `src/`
- **And** import alias `@/*` ánh xạ tới `src/` hoạt động đúng

**AC2 — Dependencies Install:**
- **Given** project đã scaffold xong
- **When** cài toàn bộ runtime dependencies theo danh sách quy định
- **Then** tất cả dependencies cài thành công, không có peer-dependency conflict
- **And** `npm run dev` khởi động Turbopack dev server thành công, không có lỗi

**AC3 — Tooling Initialization:**
- **Given** project đang chạy
- **When** chạy `npx shadcn@latest init` và `npx prisma init`
- **Then** `components.json` (shadcn config) và `prisma/schema.prisma` (schema placeholder) được tạo
- **And** cấu trúc thư mục đầy đủ tồn tại: `src/app/`, `src/components/ui/`, `src/lib/`, `src/hooks/`, `src/types/`, `src/actions/`, `workers/`

**AC4 — Environment Variables Template:**
- **Given** project vừa được khởi tạo
- **When** kiểm tra `.env.example` tại root
- **Then** file chứa tất cả required env vars với placeholder (không có giá trị thật)
- **And** `.env.local` được thêm vào `.gitignore`

## Tasks / Subtasks

- [x] **Task 1: Scaffold Next.js project** (AC: #1)
- [x] Chạy `npx create-next-app@latest aui --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-git`
- [x] Verify `tsconfig.json` có `"strict": true`
- [x] Verify `tailwind.config.ts` được tạo (Tailwind v4)
- [x] Verify `src/` directory structure tồn tại

- [x] **Task 2: Cài Auth & Security dependencies** (AC: #2)
- [x] `npm install next-auth@5 @auth/prisma-adapter bcryptjs`
- [x] `npm install -D @types/bcryptjs`

- [x] **Task 3: Cài Database dependencies** (AC: #2)
- [x] `npm install prisma @prisma/client @prisma/adapter-neon @neondatabase/serverless`
- [x] `npx prisma init` → tạo `prisma/schema.prisma` placeholder

- [x] **Task 4: Cài Background Jobs dependencies** (AC: #2)
- [x] `npm install bullmq ioredis`

- [x] **Task 5: Cài Validation & Security libraries** (AC: #2)
- [x] `npm install zod dompurify`
- [x] `npm install -D @types/dompurify`

- [x] **Task 6: Cài Rate Limiting & Redis** (AC: #2)
- [x] `npm install @upstash/ratelimit @upstash/redis`

- [x] **Task 7: Cài UI & Markdown & Email** (AC: #2)
- [x] `npx shadcn@latest init` → tạo `components.json`
- [x] `npm install marked`
- [x] `npm install -D @types/marked`
- [x] `npm install resend`

- [x] **Task 8: Tạo thư mục structure bổ sung** (AC: #3)
- [x] Tạo `workers/` ở root level (ngoài `src/`)
- [x] Tạo `src/actions/` (Server Actions)
- [x] Tạo `src/hooks/`
- [x] Tạo `src/types/`
- [x] Tạo `e2e/fixtures/` (Playwright E2E)

- [x] **Task 9: Tạo .env.example** (AC: #4)
- [x] Tạo `.env.example` với tất cả required env var placeholders

- [ ] **Task 10: Verify dev server** (AC: #2)
- [ ] `npm run dev` chạy thành công với Turbopack
- [x] Không có TypeScript errors


### Checklist Reconciliation Notes (2026-03-06)

- Task 1-9 được đối chiếu và xác nhận implemented theo evidence file/line trong `docs/implementation-artifacts/1-1-task-evidence-audit.md`.
- Task 10 giữ trạng thái mở một phần: kiểm tra `npm run dev` bị chặn bởi lỗi runtime `spawn EPERM` trong môi trường chạy hiện tại; `lint` và `tsc --noEmit` đã pass.
- Dependency hygiene audit command chuẩn: `npm ls --depth=0` (chi tiết tại `docs/implementation-artifacts/1-1-dependency-audit-2026-03-05.md`).
- Remediation command khi xuất hiện extraneous optional artifacts: `npm prune --omit=optional --ignore-scripts`.
- Story status được chuyển từ `done` sang `in-progress` để phản ánh đúng checklist và bằng chứng hiện có.


## Dev Notes

### Tech Stack (Phiên bản chính xác)

| Package | Version | Ghi chú |
|---|---|---|
| Node.js | ≥20.x LTS | Required by Next.js 15 |
| Next.js | 15.x (latest) | App Router + Turbopack |
| React | 19.x | Included với Next.js 15 |
| TypeScript | 5.x | `strict: true` bắt buộc |
| Tailwind CSS | v4.x | Breaking changes từ v3 — config format khác |
| next-auth | 5.x (beta/RC) | Auth.js v5 — API khác hoàn toàn v4 |
| Prisma | 6.x | ORM + migrations |
| @prisma/adapter-neon | latest | Serverless HTTP adapter |
| @neondatabase/serverless | latest | Neon HTTP/WebSocket driver |
| BullMQ | latest | Job queue |
| ioredis | latest | Redis client cho BullMQ |
| @upstash/redis | latest | REST API client cho Upstash |
| @upstash/ratelimit | latest | Rate limiting |
| zod | 3.x | Schema validation |
| shadcn/ui | latest CLI | Component library via `shadcn-ui` |

### ⚠️ Tailwind CSS v4 Critical Notes

Tailwind v4 có breaking changes quan trọng:
- Config file: `tailwind.config.ts` vẫn tồn tại nhưng CSS-first config được ưu tiên
- `create-next-app --tailwind` với Next.js 15 sẽ cài Tailwind v4 tự động
- **KHÔNG dùng** Tailwind v3 syntax `theme.extend` trong CSS — dùng `@theme` directive trong CSS
- CSS file: `src/app/globals.css` sẽ dùng `@import "tailwindcss"` thay vì `@tailwind base/components/utilities`

### ⚠️ Auth.js v5 (next-auth@5) Critical Notes

Auth.js v5 (`next-auth@5`) **khác hoàn toàn** v4:
- Export chính: `{ handlers, auth, signIn, signOut }` từ `src/lib/auth.ts` — KHÔNG phải từ `next-auth`
- `auth()` function hoạt động trong Server Components, Server Actions, middleware, Route Handlers
- Config: `export const { handlers, auth, signIn, signOut } = NextAuth({ ...config })`
- App Router route: `src/app/api/auth/[...nextauth]/route.ts` export `{ handlers as GET, handlers as POST }`
- **Chưa install Auth.js ở story này** — chỉ `npm install next-auth@5 @auth/prisma-adapter bcryptjs`

### Import Alias Convention

```typescript
// ✅ ĐÚNG — dùng @/* alias
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { env } from '@/lib/env'

// ❌ SAI — relative imports
import { prisma } from '../../lib/prisma'
```

### .env.example Template

Tạo file `.env.example` với nội dung sau:

```bash
# Database (Neon Postgres)
DATABASE_URL="postgresql://user:password@host.neon.tech/dbname?sslmode=require"

# Auth.js v5
AUTH_SECRET="your-secret-here"  # generate: openssl rand -base64 32

# Google OAuth
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# Upstash Redis
UPSTASH_REDIS_REST_URL=""
UPSTASH_REDIS_REST_TOKEN=""

# Upstash Redis (for BullMQ via ioredis - TLS URL)
REDIS_URL=""          # rediss://:token@host:port

# Resend Email
RESEND_API_KEY=""
FROM_EMAIL="noreply@yourdomain.com"

# Sentry (optional at this stage)
SENTRY_DSN=""
NEXT_PUBLIC_SENTRY_DSN=""

# App URL
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Project Directory Structure (Hoàn chỉnh)

Sau khi hoàn thành story này, cấu trúc project phải khớp hoàn toàn với architecture:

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
├── .github/                    # 🔲 Sẽ tạo ở Story 1.4 (CI/CD)
│   └── workflows/
│
├── prisma/
│   ├── schema.prisma           # placeholder — schema đầy đủ ở Story 1.2
│   └── migrations/             # empty — migrations thêm ở Story 1.2
│
├── e2e/                        # Playwright E2E — scaffold ở Story 1.4
│   └── fixtures/               # 🔲 tạo folder rỗng ở đây
│
├── workers/                    # ⚠️ NGOÀI src/ — BullMQ workers cho Render.com
│   (empty at this story)      # files sẽ thêm ở Story 1.3
│
└── src/
    ├── middleware.ts            # 🔲 Sẽ tạo ở Story 1.3
    ├── app/
    │   ├── globals.css          # Tailwind base
    │   ├── layout.tsx           # Root layout
    │   ├── page.tsx             # Landing
    │   └── not-found.tsx        # (tạo nếu chưa có)
    ├── components/
    │   └── ui/                  # shadcn/ui — tạo khi `npx shadcn init`
    ├── lib/                     # Tạo folder — nội dung ở Story 1.2, 1.3
    ├── hooks/                   # Tạo folder rỗng
    ├── types/                   # Tạo folder rỗng
    └── actions/                 # Tạo folder rỗng
```

### Lệnh Thực Thi Theo Thứ Tự

```bash
# 1. Scaffold — chạy từ parent directory của workspace
npx create-next-app@latest aui \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --no-git

cd aui

# 2. Auth
npm install next-auth@5 @auth/prisma-adapter bcryptjs
npm install -D @types/bcryptjs

# 3. Database
npm install prisma @prisma/client @prisma/adapter-neon @neondatabase/serverless
npx prisma init

# 4. Background Jobs
npm install bullmq ioredis

# 5. Validation & Security
npm install zod dompurify
npm install -D @types/dompurify

# 6. Rate Limiting
npm install @upstash/ratelimit @upstash/redis

# 7. UI Components
npx shadcn@latest init
# Khi được hỏi: chọn Default style, Default base color, YES CSS variables

# 8. Markdown & Email
npm install marked resend
npm install -D @types/marked

# 9. Verify
npm run dev
```

### Testing Requirements

Story này không yêu cầu unit tests vì đây là thuần scaffolding. Tuy nhiên:

- **Manual verify**: `npm run dev` phải chạy không lỗi ở http://localhost:3000
- **TypeScript check**: `npx tsc --noEmit` phải pass clean
- **ESLint**: `npm run lint` phải pass clean

### Kết nối tới Story tiếp theo

Story 1.1 tạo ra foundation mà **Story 1.2** (Database Schema) sẽ dựa vào:
- `prisma/schema.prisma` placeholder → Story 1.2 sẽ điền đầy đủ models
- `src/lib/` folder → Story 1.2 tạo `prisma.ts`, `env.ts`
- `src/lib/` folder → Story 1.3 tạo `redis.ts`, `queue.ts`, `auth.ts`

**KHÔNG** implement bất cứ business logic nào ở story này. Chỉ scaffold + install + verify dev server chạy.

### Project Structure Notes

- **`workers/` directory** phải ở ROOT level (ngang cấp `src/`, `prisma/`) — KHÔNG ở trong `src/`. Workers chạy trên Render.com riêng biệt với Next.js app trên Vercel.
- **`components/ui/`** được quản lý bởi shadcn CLI — KHÔNG edit files trong folder này trực tiếp
- **`src/app/api/`** chưa cần ở story này
- **TypeScript strict mode** (`"strict": true`) là bắt buộc — không disable bất kỳ strict options nào

### References

- Initialization command: [Source: docs/planning-artifacts/architecture/starter-template-evaluation.md#Selected Starter]
- Core dependencies list: [Source: docs/planning-artifacts/architecture/starter-template-evaluation.md#Core Dependencies Install]
- Project directory structure: [Source: docs/planning-artifacts/architecture/project-structure-boundaries.md#Complete Project Directory Structure]
- Architecture boundaries (workers outside src/): [Source: docs/planning-artifacts/architecture/project-structure-boundaries.md#Architectural Boundaries]
- Naming conventions: [Source: docs/planning-artifacts/architecture/implementation-patterns-consistency-rules.md#Naming Patterns]
- Tech decisions (Tailwind v4, Auth.js v5): [Source: docs/planning-artifacts/architecture/core-architectural-decisions.md]
- Story definition: [Source: docs/planning-artifacts/epics/epic-1-project-foundation-infrastructure.md#Story 1.1]

## Dev Agent Record

### Agent Model Used

codex-cli / gpt-5 (agent: OrangeBear)

### Debug Log References

- Tracker workflow standardized to `br` CLI commands (issue IDs remain `bd-*`).
- Beads status snapshot (current remediation session):
  - Closed: `bd-yab.1.1`, `bd-yab.1.2`, `bd-yab.2.1`, `bd-yab.2.2`, `bd-yab.2`, `bd-yab.3.1`, `bd-yab.3.2`, `bd-yab.3`, `bd-yab.5.1`, `bd-yab.5.2`, `bd-yab.5`, `bd-yab.6.1`, `bd-yab.6.2`, `bd-yab.6.3`, `bd-yab.6`, `bd-yab.7`, `bd-yab.8`.
  - Blocked (external/manual dependency): `bd-yab.1`, `bd-yab.1.3`.
- Verification commands (this session):
  - `npm.cmd run lint` -> pass
  - `npx.cmd tsc --noEmit` -> pass
  - `npm.cmd run scan:secrets` -> pass
  - `npm.cmd run dev -- --port 3201` -> blocked by `spawn EPERM` in current runtime environment

### Completion Notes List

- Scaffold baseline exists at repository root with App Router + `src/` layout and strict TypeScript.
- `tailwind.config.ts` added at root to satisfy Story/Architecture expectation.
- Auth, DB, queue, validation, rate-limit, markdown/email, and supporting type dependencies are present in `package.json`.
- `components.json` and `prisma/schema.prisma` are present; mandatory skeleton directories (`workers/`, `src/actions/`, `src/hooks/`, `src/types/`, `e2e/fixtures/`) exist.
- `.env.example` was created with placeholders only and `.gitignore` now includes `.env*.local`.
- ESLint flat config was reconciled for Next 15 compatibility in `eslint.config.mjs`.
- Dev server verification remains partial in this session due runtime `spawn EPERM`; follow-up validation required in unrestricted local shell.

### File List

- .env.example
- .gitignore
- eslint.config.mjs
- tailwind.config.ts

