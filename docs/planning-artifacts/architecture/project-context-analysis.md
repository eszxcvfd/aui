# Project Context Analysis

### Requirements Overview

**Functional Requirements:**

43 FRs tổ chức thành 7 nhóm chức năng:

1. **User Account & Identity** (FR01–FR07) — Guest access, email/Google OAuth, profile management, right-to-delete
2. **Content Creation & Management** (FR08–FR15) — Text posts với markdown-lite (≤5.000 ký tự), nested reply threads (3 levels), Like, Edit, Delete
3. **Feed & Content Discovery** (FR16–FR21) — Following feed (chronological), Topic feed, full-text search, user search, interest-based suggestions, quality post promotion
4. **Social Graph** (FR22–FR26) — Unidirectional follow/unfollow, follower/following lists, topic interest selection
5. **Notifications** (FR27–FR31) — In-app notifications cho reply, follow, like (batched); full notification history
6. **Content Moderation** (FR32–FR38) — Report/block, moderator queue, hide/pin posts, audit trail, appeal system
7. **Administration** (FR39–FR43) — Role assignment, platform metrics, account suspension, rate limiting, data portability

**Non-Functional Requirements:**

28 NFRs phân thành 5 categories với targets cụ thể:

- **Performance:** Following feed p95 <400ms; Write acknowledgment p95 <500ms; Post delivery ≤30s (eventual consistency); SSR TTFB <600ms; FCP <1.5s (4G VN mobile); LCP <2.5s (Core Web Vitals Green); Search <1s
- **Security:** HTTPS/HSTS; bcrypt ≥12; JWT 15min access / 30-day refresh với rotation; Rate limiting (post ≤10/h, reply ≤30/h, follow ≤50/day, login ≤10/h per IP); XSS sanitization; CSRF protection; Moderation audit log
- **Scalability:** 500 concurrent users MVP → 10.000 không cần rewrite; 1M posts / 100K users không cần complex migration; Feed fanout không bottleneck với ≤5.000 followers (async queue acceptable)
- **Reliability:** 99.5% uptime read path (MVP); Daily automated backup; 7-day PITR; Deployments ≤15 min downtime
- **Accessibility & Privacy:** WCAG 2.1 Level AA; Keyboard-only navigation; Full Vietnamese Unicode; Data export ≤48h; Account deletion ≤30 days; IP anonymization trước khi lưu analytics

**Scale & Complexity:**

- Primary domain: Full-stack web (Next.js hybrid SSR + SPA)
- Complexity level: **Medium-High**
- Team constraint: 1–2 developers → solo-friendly architecture là ưu tiên
- Estimated architectural modules: 8–10 major components

### Technical Constraints & Dependencies

- **Browser-first only** — không có mobile native app ở MVP; web responsive cho mobile browsing
- **Stack đã được định hướng trong PRD:** Next.js (SSR hybrid), PostgreSQL (primary DB), Redis (cache + sessions), BullMQ/async queue (fanout + notifications), CDN (static assets), S3-compatible storage (ready for Phase 2 media)
- **Region:** Single region Singapore để tối ưu latency cho Vietnamese users
- **Auth:** Email + Google OAuth; Facebook/TikTok social login bị loại trừ có chủ đích (mâu thuẫn với positioning)
- **Search:** PostgreSQL full-text search đủ cho MVP (<100K posts); Elasticsearch migration path khi cần
- **Real-time:** Server-Sent Events (SSE) ưu tiên hơn WebSocket ở MVP (simpler implementation); full WebSocket có thể opt-in sau
- **No recommendation engine:** Chronological is the algorithm — không có ML/AI feed ranking ở MVP

### Cross-Cutting Concerns Identified

1. **Authentication & Authorization** — JWT token lifecycle + role hierarchy (Guest → User → Moderator → Admin) xuyên suốt toàn bộ API surface; middleware pattern cần nhất quán
2. **Rate Limiting** — Áp dụng ở nhiều endpoints với rules khác nhau; cần centralized rate-limit layer (Redis-backed)
3. **Feed Fanout Architecture** — Async job queue ảnh hưởng cả write path (khi post) và read path (khi load feed); tradeoff giữa fanout-on-write vs fanout-on-read cần quyết định sớm
4. **Audit Trail** — Moderation actions logging cần consistent approach across moderator và admin operations; không thể retrofit sau
5. **Data Privacy & Right-to-Delete** — Cascading delete logic ảnh hưởng toàn bộ data model (posts, replies, likes, follows, notifications); cần thiết kế schema với soft-delete + purge strategy
6. **Internationalization (i18n)** — Vietnamese Unicode normalization, font rendering (system font fallback), input method compatibility phải là first-class citizen từ ngày đầu
7. **Accessibility (a11y)** — WCAG 2.1 AA, keyboard navigation, WAI-ARIA, focus management phải bake-in vào component system từ đầu (Headless UI / Radix UI); không thể retrofit sau khi đã build UI

---
