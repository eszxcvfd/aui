# Requirements Inventory

### Functional Requirements

**1. User Account & Identity**
- FR01: Guest có thể xem public post và public profile mà không cần đăng ký
- FR02: Người dùng có thể đăng ký tài khoản bằng email và mật khẩu
- FR03: Người dùng có thể đăng ký / đăng nhập bằng Google OAuth
- FR04: Người dùng có thể đăng nhập và đăng xuất khỏi tài khoản
- FR05: Người dùng có thể chỉnh sửa thông tin profile (tên, bio, avatar, link)
- FR06: Người dùng có thể xem profile công khai của bất kỳ user nào
- FR07: Người dùng có thể xoá tài khoản của mình (right-to-delete)

**2. Content Creation & Management**
- FR08: Người dùng đã đăng nhập có thể tạo bài đăng dạng text với định dạng markdown-lite (bold, italic, link, code block)
- FR09: Người dùng có thể gắn tối đa 3 topic tag vào một bài đăng
- FR10: Người dùng có thể chỉnh sửa bài đăng của mình sau khi đã đăng
- FR11: Người dùng có thể xoá bài đăng của mình
- FR12: Người dùng có thể reply vào bài đăng hoặc vào reply của người khác (nested thread, tối đa 3 levels)
- FR13: Người dùng có thể xoá reply của mình
- FR14: Người dùng có thể like bài đăng hoặc reply
- FR15: Mỗi bài đăng có URL công khai riêng, có thể share ra ngoài

**3. Feed & Content Discovery**
- FR16: Người dùng đã đăng nhập có thể xem Following Feed — bài đăng chronological từ những người mình follow
- FR17: Người dùng có thể xem Topic Feed — bài đăng mới nhất trong một topic tag cụ thể
- FR18: Người dùng có thể tìm kiếm bài đăng theo từ khóa
- FR19: Người dùng có thể tìm kiếm người dùng khác theo tên hoặc username
- FR20: Hệ thống gợi ý người dùng khác để follow dựa trên topic interests đã chọn
- FR21: Bài đăng chất lượng có ít tương tác sau 24h được hiển thị trên Topic Feed để tăng visibility

**4. Social Graph & Following**
- FR22: Người dùng có thể follow người dùng khác (một chiều, không cần mutual)
- FR23: Người dùng có thể unfollow người dùng khác
- FR24: Người dùng có thể xem danh sách tất cả người mình đang follow
- FR25: Người dùng có thể xem danh sách tất cả người đang follow mình
- FR26: Người dùng có thể chọn topic interests khi onboarding và cập nhật sau này

**5. Notifications**
- FR27: Người dùng nhận được in-app notification khi bài đăng của mình nhận reply
- FR28: Người dùng nhận được in-app notification khi có người follow mình
- FR29: Người dùng nhận được in-app notification khi reply của mình bị reply lại
- FR30: Người dùng nhận được in-app notification (batch) khi bài đăng được like
- FR31: Người dùng có thể xem toàn bộ lịch sử notification

**6. Content Moderation & Safety**
- FR32: Người dùng có thể report bài đăng hoặc reply với lý do cụ thể
- FR33: Người dùng có thể block người dùng khác (cách ly khỏi feed và interaction của nhau)
- FR34: Moderator có thể xem danh sách các report đang chờ xử lý
- FR35: Moderator có thể ẩn (hide) bài đăng hoặc reply vi phạm
- FR36: Moderator có thể ghim (pin) bài đăng chất lượng trong một topic
- FR37: Hệ thống ghi log hành động moderation (audit trail cơ bản)
- FR38: User bị hide bài có thể gửi appeal để xem xét lại

**7. Administration & Platform Operations**
- FR39: Admin có thể assign/revoke quyền moderator cho người dùng
- FR40: Admin có thể xem platform metrics cơ bản (số user, số bài, số report)
- FR41: Admin có thể suspend hoặc xóa tài khoản người dùng vi phạm nghiêm trọng
- FR42: Hệ thống rate-limit các hành động tạo content để hạn chế spam
- FR43: Hệ thống lưu trữ dữ liệu người dùng theo cách cho phép export và xóa theo yêu cầu (data portability)

### NonFunctional Requirements

**Performance**
- NFR01: Following Feed load time p95 < 400ms cho user có ≤500 follows
- NFR02: Post/reply write acknowledgment p95 < 500ms
- NFR03: Bài đăng mới xuất hiện trong Following Feed của followers trong ≤30 giây (eventual consistency)
- NFR04: Trang public post (SSR) Time to First Byte (TTFB) < 600ms
- NFR05: First Contentful Paint (FCP) < 1.5s trên kết nối 4G Vietnamese mobile
- NFR06: Largest Contentful Paint (LCP) < 2.5s — Core Web Vitals Green Zone
- NFR07: Search results xuất hiện trong < 1s cho queries phổ biến

**Security**
- NFR08: Tất cả data truyền qua HTTPS; HSTS enforced với min-age 1 năm
- NFR09: Password hash bằng bcrypt (cost factor ≥12); không bao giờ lưu plaintext
- NFR10: JWT access token expire sau 15 phút; refresh token expire sau 30 ngày với rotation
- NFR11: Rate limiting: post creation ≤10/h, reply ≤30/h, follow ≤50/ngày, login attempts ≤10/h per IP
- NFR12: Input sanitization chống XSS áp dụng cho tất cả user-generated content trước khi render
- NFR13: CSRF protection áp dụng cho tất cả state-changing endpoints
- NFR14: Moderator và Admin actions được log với timestamp, actor ID, và action detail

**Scalability**
- NFR15: Kiến trúc hỗ trợ 500 concurrent active users ở MVP không có performance degradation
- NFR16: System có thể scale horizontal đến 10.000 concurrent users không cần rewrite kiến trúc
- NFR17: Database schema hỗ trợ 1 triệu posts và 100.000 users không cần migration phức tạp
- NFR18: Feed fanout không bị bottleneck khi user có ≤5.000 followers (async queue acceptable)

**Reliability**
- NFR19: Uptime SLA: 99.5% cho read path trong MVP
- NFR20: Planned downtime (deployments) ≤15 phút/tuần
- NFR21: Daily automated backup; point-in-time recovery giữ lại 7 ngày
- NFR22: Report vi phạm xử lý trong <24h ở giai đoạn đầu

**Accessibility**
- NFR23: Giao diện tuân thủ WCAG 2.1 Level AA cho MVP
- NFR24: Tất cả chức năng cốt lõi (đọc, viết, reply, follow) có thể thực hiện bằng keyboard-only
- NFR25: Hỗ trợ tiếng Việt đầy đủ: Unicode normalization, font rendering, input method compatibility

**Privacy**
- NFR26: User có thể export toàn bộ dữ liệu của mình trong vòng 48h kể từ yêu cầu
- NFR27: User có thể xóa tài khoản và toàn bộ dữ liệu cá nhân trong vòng 30 ngày
- NFR28: Dữ liệu analytics không bao gồm PII; IP address được anonymized trước khi lưu

### Additional Requirements

**Từ Architecture (ảnh hưởng trực tiếp đến Epic & Story đầu tiên):**
- ARCH01: ⭐ STARTER TEMPLATE — Project khởi tạo bằng `create-next-app@latest` với TypeScript + Tailwind + ESLint + App Router + src-dir + import alias `@/*`. **Đây phải là Story đầu tiên (Epic 1, Story 1).**
- ARCH02: Stack dependencies phải được cài thủ công theo thứ tự: Auth.js v5 + Prisma + Neon adapter, BullMQ + ioredis, Zod + DOMPurify, Upstash ratelimit, shadcn/ui, marked, Resend
- ARCH03: Neon Postgres setup với Prisma schema — bao gồm tất cả models: User, Post, Reply, Follow, Like, Tag, FeedItem, Notification, Session, Report, ModerationLog
- ARCH04: Soft delete bắt buộc với `deletedAt` trên tất cả user-generated content — mọi Prisma query phải filter `WHERE deletedAt IS NULL`
- ARCH05: Fanout-on-write qua BullMQ: Post create → enqueue fanout job → worker writes FeedItem rows → feed read là simple SELECT
- ARCH06: BullMQ workers deploy riêng trên Render.com (fanout-worker, notification-worker, email-worker, purge-worker) — giao tiếp qua Upstash Redis queue
- ARCH07: SSE endpoint `/api/sse` cho in-app notifications — Redis pub/sub → SSE stream → browser EventSource
- ARCH08: RBAC 4 roles (Guest, User, Moderator, Admin) enforce tại middleware.ts (edge) + re-validate trong Server Actions
- ARCH09: Result pattern cho tất cả Server Actions: `{ success: true, data: T }` hoặc `{ success: false, error: string, code: ErrorCode }`
- ARCH10: CI/CD: GitHub Actions (Vitest + Playwright trên PR) + Vercel (preview deploy trên PR, production deploy khi merge main)
- ARCH11: Monitoring: Sentry (error tracking) + Vercel Analytics + Speed Insights
- ARCH12: PostgreSQL Full-Text Search cho search MVP; migration Elasticsearch khi posts > 100K (post-MVP)

**Từ UX Design (ảnh hưởng implementation):**
- UX01: Mobile-first responsive: Bottom Navigation Bar trên mobile, Sidebar trên desktop, đa cột layout trên xl (≥1280px)
- UX02: Breakpoints chuẩn Tailwind: sm(640px), md(768px), lg(1024px), xl(1280px), 2xl(1536px)
- UX03: WCAG 2.1 AA: contrast ratio 4.5:1 cho text thường, 3:1 cho heading lớn
- UX04: Touch targets tối thiểu 44x44px trên mobile
- UX05: `prefers-reduced-motion` support — disable/giảm animation khi user yêu cầu
- UX06: Semantic HTML: `<article>`, `<nav>`, `<aside>`, `<main>`; `aria-label` cho icon buttons; `aria-expanded` cho ThreadNode
- UX07: Focus indicator bắt buộc (`focus-visible:ring-2`); không override `outline: none` không có thay thế
- UX08: Typography responsive với CSS `clamp()` — không giật cấp theo breakpoint
- UX09: Reading area max-width ~65-75 ký tự/dòng (`max-w-2xl`) cho readability tối ưu
- UX10: Accessibility score ≥95 qua Lighthouse/Axe DevTools trong CI pipeline

### FR Coverage Map

| FR | Epic | Mô tả ngắn |
|---|---|---|
| FR01 | Epic 2 | Guest xem public post/profile |
| FR02 | Epic 2 | Đăng ký email/password |
| FR03 | Epic 2 | Google OAuth |
| FR04 | Epic 2 | Đăng nhập/đăng xuất |
| FR05 | Epic 2 | Chỉnh sửa profile |
| FR06 | Epic 2 | Xem profile công khai |
| FR07 | Epic 2 | Xóa tài khoản |
| FR08 | Epic 3 | Tạo post markdown-lite |
| FR09 | Epic 3 | Topic tags (≤3) |
| FR10 | Epic 3 | Chỉnh sửa post |
| FR11 | Epic 3 | Xóa post |
| FR12 | Epic 3 | Reply nested (≤3 levels) |
| FR13 | Epic 3 | Xóa reply |
| FR14 | Epic 3 | Like post/reply |
| FR15 | Epic 3 | Public URL cho post |
| FR16 | Epic 4 | Following Feed chronological |
| FR17 | Epic 4 | Topic Feed |
| FR18 | Epic 5 | Tìm kiếm bài đăng |
| FR19 | Epic 5 | Tìm kiếm người dùng |
| FR20 | Epic 4 | Gợi ý user để follow |
| FR21 | Epic 4 | Bài đăng chất lượng ít tương tác → Topic Feed |
| FR22 | Epic 4 | Follow (một chiều) |
| FR23 | Epic 4 | Unfollow |
| FR24 | Epic 4 | Xem danh sách following |
| FR25 | Epic 4 | Xem danh sách followers |
| FR26 | Epic 4 | Topic interests onboarding |
| FR27 | Epic 6 | Notification khi bị reply |
| FR28 | Epic 6 | Notification khi có follower mới |
| FR29 | Epic 6 | Notification khi reply bị reply |
| FR30 | Epic 6 | Notification batch khi được like |
| FR31 | Epic 6 | Lịch sử notification |
| FR32 | Epic 7 | Report post/reply |
| FR33 | Epic 7 | Block user |
| FR34 | Epic 7 | Moderator xem report queue |
| FR35 | Epic 7 | Moderator hide post/reply |
| FR36 | Epic 7 | Moderator pin post |
| FR37 | Epic 7 | Audit log moderation |
| FR38 | Epic 7 | Appeal system |
| FR39 | Epic 7 | Admin assign/revoke moderator |
| FR40 | Epic 7 | Admin platform metrics |
| FR41 | Epic 7 | Admin suspend/xóa tài khoản |
| FR42 | Epic 7 | Rate limiting chống spam |
| FR43 | Epic 7 | Data portability (export/xóa) |
