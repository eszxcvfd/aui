# Epic 5: Search & Discovery

Người dùng tìm kiếm bài đăng theo từ khóa và tìm người dùng khác — khám phá nội dung và cộng đồng ngoài following graph.

**Requirements:** FR18, FR19 | NFR07, NFR12, NFR25

### Story 5.1: Full-text Post Search

As any user,
I want to search for posts by keyword,
So that I can discover specific discussions beyond my following feed.

**Acceptance Criteria:**

**Given** user truy cập `/search` và nhập từ khóa
**When** submit
**Then** PostgreSQL FTS trả về posts chứa từ khóa, results < 1 giây (NFR07)
**And** sắp xếp theo `ts_rank` relevance + recency
**And** soft-deleted posts không xuất hiện

**Given** search query tiếng Việt có dấu
**When** search
**Then** Unicode normalization đúng — kết quả nhất quán (NFR25)

**Given** không có kết quả
**When** trang render
**Then** empty state: "Không tìm thấy bài về [query]. Thử tìm với từ khóa khác?" với gợi ý popular topics

---

### Story 5.2: User Search

As any user,
I want to search for other users by display name or username,
So that I can find specific people to follow or view their profiles.

**Acceptance Criteria:**

**Given** user nhập tên hoặc username vào search
**When** kết quả hiển thị (tab "Người dùng")
**Then** mỗi kết quả: avatar, display name, username, bio excerpt, followers count, FollowButton (FR19)

**Given** query khớp cả post và user
**When** trang search render
**Then** hai tab "Bài đăng" và "Người dùng" — default là "Bài đăng"

**Given** query rỗng
**When** submit form
**Then** không gửi request — error hint "Vui lòng nhập từ khóa"

---
