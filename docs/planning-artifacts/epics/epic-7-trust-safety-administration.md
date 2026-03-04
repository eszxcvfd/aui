# Epic 7: Trust, Safety & Administration

Người dùng report/block; Moderator quản lý queue, hide content, pin, audit log; Admin quản lý roles, suspend, metrics, appeal. Rate limiting và data portability bảo vệ platform.

**Requirements:** FR32–FR43 | NFR11, NFR14, NFR22, NFR26, NFR27, NFR28

### Story 7.1: Report & Block Content/Users

As a logged-in user,
I want to report harmful content and block other users,
So that I can protect myself and contribute to a safe community.

**Acceptance Criteria:**

**Given** user xem post hoặc reply → click "..." menu → "Report"
**When** chọn lý do (spam, nội dung không phù hợp, quấy rối, thông tin sai lệch, khác) và submit
**Then** `Report` record tạo với lý do và reporter ID (FR32)
**And** toast "Đã gửi báo cáo. Cảm ơn bạn."
**And** rate limit ≤20 reports/ngày cho một user

**Given** user click "Block" trên profile người khác
**When** xác nhận
**Then** `Block` record tạo (FR33)
**And** posts của người bị block không xuất hiện trong feed
**And** người bị block không thể reply vào posts của user
**And** user không nhận notifications từ người bị block

**Given** user muốn unblock
**When** truy cập `/settings/account` → danh sách blocked
**Then** có thể unblock từng người

---

### Story 7.2: Moderator Dashboard

As a moderator,
I want to review pending reports, hide violating content, pin quality posts, and see audit logs,
So that I can maintain community quality and standards.

**Acceptance Criteria:**

**Given** user role Moderator hoặc Admin truy cập `/moderation/queue`
**When** trang render (RBAC guard)
**Then** danh sách reports `status = 'pending'`, mới nhất đầu
**And** mỗi report: nội dung bị report, lý do, reporter, timestamp (FR34)

**Given** Moderator click "Ẩn nội dung" trên report
**When** Server Action `hideContent`
**Then** `Post.hiddenAt = now()` (soft hide), `Report.status = resolved`
**And** `ModerationLog` tạo với timestamp, actorId, action, targetId (NFR14, FR37)

**Given** Moderator click "Pin" trên post thuộc topic
**When** Server Action
**Then** `Post.pinnedInTopic = true` — post xuất hiện đầu Topic Feed (FR36)

**Given** Moderator truy cập `/moderation/audit`
**When** trang load
**Then** `ModerationLog` records với filter theo actor, ngày, action type (FR37)

---

### Story 7.3: Content Appeal System

As a user whose content was hidden,
I want to submit an appeal to have my content reviewed,
So that I can challenge incorrect moderation decisions.

**Acceptance Criteria:**

**Given** user có post/reply bị ẩn (`hiddenAt != null`)
**When** xem post của mình
**Then** banner: "Nội dung này đã bị ẩn. [Gửi khiếu nại]" (FR38)

**Given** user điền lý do appeal và submit
**When** Server Action
**Then** `Appeal` record tạo (`status = pending`)
**And** xuất hiện trong Admin `/admin/appeals`

**Given** Admin chấp nhận appeal
**When** click "Chấp nhận"
**Then** `Post.hiddenAt = null`, `Appeal.status = approved`, ModerationLog ghi nhận

**Given** Admin từ chối appeal
**When** click "Từ chối"
**Then** `Appeal.status = rejected`, user nhận notification về quyết định

---

### Story 7.4: Admin Dashboard & User Management

As an admin,
I want to manage user roles, view platform metrics, and handle violating accounts,
So that I can ensure platform health and governance.

**Acceptance Criteria:**

**Given** Admin truy cập `/admin`
**When** trang load (RBAC guard — Admin only)
**Then** platform metrics: tổng users, tổng posts, tổng active reports (FR40)

**Given** Admin tìm kiếm user tại `/admin/users`
**When** click assign/revoke Moderator role
**Then** `User.role` cập nhật, change log trong `ModerationLog` (FR39)

**Given** Admin click "Suspend" trên user
**When** set suspend duration
**Then** `User.suspendedUntil` set, tất cả sessions user đó invalidate ngay (FR41)
**And** user nhận email thông báo qua `email-worker`

**Given** Admin click "Xóa tài khoản"
**When** xác nhận
**Then** user soft delete với accelerated purge (không cần chờ 30 ngày)

---

### Story 7.5: Rate Limiting & Data Portability

As a platform,
I want rate limiting on all write actions and users can export their data,
So that spam is controlled and user privacy rights are respected.

**Acceptance Criteria:**

**Given** user vượt rate limit (post ≤10/h, reply ≤30/h, follow ≤50/ngày, login ≤10/h/IP — NFR11)
**When** write action tiếp theo
**Then** `@upstash/ratelimit` sliding window block request
**And** Server Action trả về `{ success: false, error: "Rate limit exceeded. Thử lại sau X phút", code: ErrorCode.RATE_LIMITED }`
**And** UI toast với countdown nếu có thể

**Given** user truy cập `/settings/data-export` và click "Xuất dữ liệu"
**When** Server Action enqueue export job
**Then** file JSON (profile, posts, replies, follows, likes) được gửi qua email trong 48h (NFR26, FR43)
**And** download link expire sau 24h
**And** PII không trong analytics data (NFR28)
