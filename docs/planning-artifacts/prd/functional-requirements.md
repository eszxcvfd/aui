# Functional Requirements

### 1. User Account & Identity

- **FR01:** Guest có thể xem public post và public profile mà không cần đăng ký
- **FR02:** Người dùng có thể đăng ký tài khoản bằng email và mật khẩu
- **FR03:** Người dùng có thể đăng ký / đăng nhập bằng Google OAuth
- **FR04:** Người dùng có thể đăng nhập và đăng xuất khỏi tài khoản
- **FR05:** Người dùng có thể chỉnh sửa thông tin profile (tên, bio, avatar, link)
- **FR06:** Người dùng có thể xem profile công khai của bất kỳ user nào
- **FR07:** Người dùng có thể xoá tài khoản của mình (right-to-delete)

### 2. Content Creation & Management

- **FR08:** Người dùng đã đăng nhập có thể tạo bài đăng dạng text với định dạng markdown-lite (bold, italic, link, code block)
- **FR09:** Người dùng có thể gắn tối đa 3 topic tag vào một bài đăng
- **FR10:** Người dùng có thể chỉnh sửa bài đăng của mình sau khi đã đăng
- **FR11:** Người dùng có thể xoá bài đăng của mình
- **FR12:** Người dùng có thể reply vào bài đăng hoặc vào reply của người khác (nested thread, tối đa 3 levels)
- **FR13:** Người dùng có thể xoá reply của mình
- **FR14:** Người dùng có thể like bài đăng hoặc reply
- **FR15:** Mỗi bài đăng có URL công khai riêng, có thể share ra ngoài

### 3. Feed & Content Discovery

- **FR16:** Người dùng đã đăng nhập có thể xem Following Feed — bài đăng chronological từ những người mình follow
- **FR17:** Người dùng có thể xem Topic Feed — bài đăng mới nhất trong một topic tag cụ thể
- **FR18:** Người dùng có thể tìm kiếm bài đăng theo từ khóa
- **FR19:** Người dùng có thể tìm kiếm người dùng khác theo tên hoặc username
- **FR20:** Hệ thống gợi ý người dùng khác để follow dựa trên topic interests đã chọn
- **FR21:** Bài đăng chất lượng có ít tương tác sau 24h được hiển thị trên Topic Feed để tăng visibility

### 4. Social Graph & Following

- **FR22:** Người dùng có thể follow người dùng khác (một chiều, không cần mutual)
- **FR23:** Người dùng có thể unfollow người dùng khác
- **FR24:** Người dùng có thể xem danh sách tất cả người mình đang follow
- **FR25:** Người dùng có thể xem danh sách tất cả người đang follow mình
- **FR26:** Người dùng có thể chọn topic interests khi onboarding và cập nhật sau này

### 5. Notifications

- **FR27:** Người dùng nhận được in-app notification khi bài đăng của mình nhận reply
- **FR28:** Người dùng nhận được in-app notification khi có người follow mình
- **FR29:** Người dùng nhận được in-app notification khi reply của mình bị reply lại
- **FR30:** Người dùng nhận được in-app notification (batch) khi bài đăng được like
- **FR31:** Người dùng có thể xem toàn bộ lịch sử notification

### 6. Content Moderation & Safety

- **FR32:** Người dùng có thể report bài đăng hoặc reply với lý do cụ thể
- **FR33:** Người dùng có thể block người dùng khác (cách ly khỏi feed và interaction của nhau)
- **FR34:** Moderator có thể xem danh sách các report đang chờ xử lý
- **FR35:** Moderator có thể ẩn (hide) bài đăng hoặc reply vi phạm
- **FR36:** Moderator có thể ghim (pin) bài đăng chất lượng trong một topic
- **FR37:** Hệ thống ghi log hành động moderation (audit trail cơ bản)
- **FR38:** User bị hide bài có thể gửi appeal để xem xét lại

### 7. Administration & Platform Operations

- **FR39:** Admin có thể assign/revoke quyền moderator cho người dùng
- **FR40:** Admin có thể xem platform metrics cơ bản (số user, số bài, số report)
- **FR41:** Admin có thể suspend hoặc xóa tài khoản người dùng vi phạm nghiêm trọng
- **FR42:** Hệ thống rate-limit các hành động tạo content để hạn chế spam
- **FR43:** Hệ thống lưu trữ dữ liệu người dùng theo cách cho phép export và xóa theo yêu cầu (data portability)

---
