# Epic 4: Social Graph & Feed

Người dùng follow/unfollow, chọn topic interests, xem Following Feed chronological và Topic Feed, nhận gợi ý — xây dựng mạng lưới cộng đồng cùng tư duy.

**Requirements:** FR16, FR17, FR20, FR21, FR22, FR23, FR24, FR25, FR26 | NFR01, NFR03, NFR15, NFR18

### Story 4.1: Follow & Unfollow Users

As a logged-in user,
I want to follow and unfollow other users,
So that I can curate my social graph and see their content in my following feed.

**Acceptance Criteria:**

**Given** user xem profile người khác
**When** click "Follow"
**Then** `Follow` record tạo (one-way), follower/following counts cập nhật ngay (FR22)
**And** `notification-queue` nhận job notify người được follow (FR28)
**And** rate limit ≤50 follows/ngày (NFR11)

**Given** user đang follow người khác, click "Unfollow"
**When** xác nhận
**Then** `Follow` soft delete, user biến khỏi Following Feed từ lần reload tiếp theo (FR23)

**Given** user click Follow chính mình
**When** Server Action xử lý
**Then** `{ success: false, error: "Cannot follow yourself", code: ErrorCode.INVALID_ACTION }`

---

### Story 4.2: Following Feed

As a logged-in user,
I want to see a chronological feed of posts from people I follow,
So that I stay updated without algorithmic manipulation.

**Acceptance Criteria:**

**Given** user follow ≥1 người, truy cập `/feed`
**When** trang load
**Then** `FeedItem` rows sắp xếp `createdAt DESC` (chronological — FR16)
**And** load time p95 < 400ms (NFR01), cursor pagination 20 items/page

**Given** user scroll cuối danh sách
**When** `useInfiniteScroll` trigger
**Then** load thêm 20 posts với FeedSkeleton trong khi load

**Given** `fanout-worker` write FeedItem từ post mới
**When** user refresh feed
**Then** post xuất hiện trong ≤30 giây (NFR03)

**Given** user chưa follow ai
**When** `/feed` load
**Then** empty state gợi ý explore topics hoặc follow suggested users

---

### Story 4.3: Topic Feed & Topic Page

As any user including guests,
I want to browse posts by topic tag,
So that I can discover quality content on topics I care about.

**Acceptance Criteria:**

**Given** bất kỳ visitor truy cập `/topic/[slug]`
**When** trang load
**Then** posts mới nhất với tag này, sắp xếp `createdAt DESC` (FR17) — SSG+ISR

**Given** post mới tạo với topic tag có ≥5 likes và < 100 views sau 24h
**When** Topic Feed render
**Then** post được boost hiển thị để tăng visibility (FR21)

> **Note (thresholds đã được xác nhận với product):** Tiêu chí boost `≥5 likes AND <100 views trong 24h đầu` được thiết kế để phát hiện "hidden gems" — nội dung chất lượng chưa có nhiều người xem. Thresholds sẽ được calibrate lại dựa trên dữ liệu thực sau MVP launch. Dev không tự thay đổi con số này mà không có sự đồng ý từ product.

---

### Story 4.4: User Suggestions & Follow Lists

As a logged-in user,
I want to see suggested users to follow and view following/followers lists,
So that I can grow my network with like-minded people.

**Acceptance Criteria:**

**Given** user có topic interests, truy cập `/explore`
**When** trang load
**Then** 5–10 suggested users dựa trên topic interests overlap (FR20)
**And** users đã follow không xuất hiện trong suggestions

**Given** user truy cập `/profile/[username]/following`
**When** trang load
**Then** danh sách users [username] đang follow với FollowButton (FR24)

**Given** user truy cập `/profile/[username]/followers`
**When** trang load
**Then** danh sách users đang follow [username] — cursor pagination (FR25)

---
