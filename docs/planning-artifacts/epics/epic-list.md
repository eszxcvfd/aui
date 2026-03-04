# Epic List

### Epic 1: Project Foundation & Infrastructure
Thiết lập toàn bộ nền tảng kỹ thuật: scaffold project, cài dependencies, kết nối DB, CI/CD pipeline. Tech team có môi trường hoàn chỉnh để bắt đầu build feature.
**FRs covered:** ARCH01–12 (Architecture & Infrastructure requirements)

### Epic 2: User Identity & Authentication
Người dùng có thể tạo tài khoản (email hoặc Google), đăng nhập/đăng xuất, xem và chỉnh sửa profile công khai, và xóa tài khoản của mình. Guest có thể browse public content mà không cần đăng ký.
**FRs covered:** FR01, FR02, FR03, FR04, FR05, FR06, FR07

### Epic 3: Content Creation & Thread Discussions
Người dùng có thể viết bài dài với markdown-lite, gắn topic tag, chỉnh sửa/xóa bài; reply vào bài đăng hoặc reply khác (nested ≤3 levels), like — tạo ra core value loop: viết → nhận phản hồi sâu → thảo luận.
**FRs covered:** FR08, FR09, FR10, FR11, FR12, FR13, FR14, FR15

### Epic 4: Social Graph & Feed
Người dùng có thể follow/unfollow người khác, chọn topic interests khi onboarding, xem Following Feed chronological và Topic Feed, nhận gợi ý người nên follow — xây dựng mạng lưới cộng đồng cùng tư duy.
**FRs covered:** FR16, FR17, FR20, FR21, FR22, FR23, FR24, FR25, FR26

### Epic 5: Search & Discovery
Người dùng có thể tìm kiếm bài đăng theo từ khóa và tìm người dùng khác theo tên/username — khám phá nội dung và cộng đồng ngoài following graph.
**FRs covered:** FR18, FR19

### Epic 6: Real-time Notifications
Người dùng nhận in-app notification tức thì (SSE) khi bài đăng nhận reply, có follower mới, reply bị reply lại, hoặc bài được like (batch). Có thể xem lịch sử notification đầy đủ — retention mechanism quan trọng.
**FRs covered:** FR27, FR28, FR29, FR30, FR31

### Epic 7: Trust, Safety & Administration
Người dùng có thể report/block; Moderator quản lý report queue, ẩn nội dung vi phạm, ghim bài chất lượng, xem audit log; Admin quản lý roles, suspend tài khoản, xem metrics, xử lý appeal. Rate limiting và data portability bảo vệ platform.
**FRs covered:** FR32, FR33, FR34, FR35, FR36, FR37, FR38, FR39, FR40, FR41, FR42, FR43

---
