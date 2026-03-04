# Epic 3: Content Creation & Thread Discussions

Người dùng có thể viết bài dài markdown-lite, gắn topic tag, chỉnh sửa/xóa bài; reply nested ≤3 levels, like — tạo core value loop: viết → nhận phản hồi sâu → thảo luận.

**Requirements:** FR08–FR15 | NFR02, NFR04, NFR12, NFR13, NFR23, NFR24, NFR25

### Story 3.1: Create Post with Markdown-lite & Topic Tags

As a logged-in user,
I want to write and publish a long-form post with basic markdown formatting and topic tags,
So that I can share thoughtful content with the community.

**Acceptance Criteria:**

**Given** user truy cập `/post/new`
**When** viết nội dung trong PostComposer với markdown-lite: `**bold**`, `*italic*`, `[link](url)`, `` `code` ``, code block
**Then** preview render markdown thành HTML sanitized bởi DOMPurify (NFR12)
**And** max 5000 ký tự

**Given** user gắn topic tags
**When** chọn tối đa 3 tags
**Then** UI disable input sau 3 tags đã chọn (FR09)
**And** submit chỉ active khi ≥1 tag và ≥10 ký tự nội dung

**Given** user submit post
**When** Server Action `createPost` xử lý
**Then** Zod validate client + server, Post record tạo với `deletedAt = null`
**And** BullMQ `fanout-queue` nhận job với postId
**And** trả về `{ success: true, data: { postId } }` — p95 < 500ms (NFR02)
**And** rate limit ≤10 posts/giờ (NFR11)

---

### Story 3.2: Post Detail Page with Public URL

As any visitor including guests,
I want to view any post on its own public URL,
So that I can read full content and share it externally.

**Acceptance Criteria:**

**Given** bất kỳ visitor (kể cả guest — FR01)
**When** truy cập `/post/[id]`
**Then** SSR render: full content, author info, like count, reply count — TTFB < 600ms (NFR04)
**And** `<meta>` tags đúng cho SEO và Open Graph

**Given** trang post load
**When** render thread
**Then** replies hiển thị nested ≤3 levels với `ThreadNode` component
**And** `aria-expanded` trên mỗi ThreadNode (UX06)

**Given** post bị soft delete (`deletedAt != null`)
**When** truy cập URL
**Then** trả về 404 Not Found

---

### Story 3.3: Edit & Delete Post

As a post author,
I want to edit or delete my own posts,
So that I can correct mistakes or remove content I no longer want to share.

**Acceptance Criteria:**

**Given** user xem post của chính mình
**When** click "Chỉnh sửa"
**Then** PostComposer mở edit mode với nội dung và tags hiện tại

**Given** user submit edit
**When** Server Action `editPost` validate và update
**Then** `Post.updatedAt` cập nhật, nội dung mới lưu
**And** trang hiển thị "(đã chỉnh sửa)" indicator

**Given** user click "Xóa bài" và xác nhận
**When** Server Action `deletePost`
**Then** soft delete: `deletedAt = now()` — biến khỏi feed và profile ngay (Prisma filter)
**And** user redirect về profile

**Given** user cố edit/delete post của người khác
**When** Server Action gọi
**Then** trả về `{ success: false, error: "Unauthorized", code: ErrorCode.FORBIDDEN }`

---

### Story 3.4: Reply to Posts & Nested Thread

As a logged-in user,
I want to reply to a post or another reply up to 3 levels deep,
So that I can engage in structured, threaded conversations.

**Acceptance Criteria:**

**Given** user đăng nhập xem post detail
**When** click "Reply" (depth < 3)
**Then** inline ReplyForm xuất hiện với markdown-lite editor
**And** rate limit ≤30 replies/giờ (NFR11)

**Given** user submit reply
**When** Server Action `createReply` với `parentId`
**Then** Reply record tạo với `depth` field (0, 1, hoặc 2)
**And** `notification-queue` nhận job notify post/reply author
**And** reply xuất hiện trong thread ngay

**Given** reply ở depth = 2 (level 3 — sâu nhất)
**When** hover reply đó
**Then** nút "Reply" bị ẩn/disabled với tooltip "Đã đạt độ sâu tối đa"

**Given** user dùng keyboard navigate thread
**When** Tab/Enter
**Then** toàn bộ thread navigable và có thể submit reply chỉ bằng keyboard (NFR24)

> **Phase 2 (Post-MVP) — Collapse Thread by Author:** Khả năng tác giả thu gọn/ẩn nhánh thảo luận dưới bài viết của mình (UX Journey 3, "Collapse Thread" action) được xác nhận là **ngoài scope MVP**. Feature này sẽ được triển khai ở Phase 2 sau khi có feedback từ người dùng thực.

---

### Story 3.5: Delete Reply & Like Post/Reply

As a logged-in user,
I want to delete my own replies and like posts or replies,
So that I can manage my interactions and signal appreciation for quality content.

**Acceptance Criteria:**

**Given** user xem reply của mình
**When** click "Xóa reply"
**Then** soft delete reply (FR13)
**And** hiển thị "[Đã xóa]" placeholder — không phá cấu trúc thread

**Given** user chưa like post/reply
**When** click Like (heart icon)
**Then** `Like` record tạo, count tăng ngay (optimistic update), icon filled

**Given** user đã like
**When** click Like lần nữa
**Then** `Like` soft delete, count giảm, icon về trạng thái chưa like

---
