# Epic 6: Real-time Notifications

Người dùng nhận in-app notification tức thì (SSE) khi bài nhận reply, có follower mới, reply bị reply, bài được like (batch). Có thể xem lịch sử đầy đủ — retention mechanism quan trọng.

**Requirements:** FR27–FR31 | NFR15, NFR19

### Story 6.1: SSE Real-time Notification Delivery

As a logged-in user,
I want to receive in-app notifications in real-time without refreshing,
So that I immediately know when someone engages with my content.

**Acceptance Criteria:**

**Given** user đăng nhập, `SSEListener` component mount
**When** component render
**Then** `EventSource` kết nối `/api/sse` Route Handler (auth-gated — 401 nếu unauthenticated)

**Given** `notification-worker` publish event vào Redis channel `notifications:[userId]`
**When** SSE handler nhận
**Then** event stream tới browser trong < 5 giây
**And** `useSSE` hook cập nhật Zustand `NotificationStore`
**And** `NotificationBadge` hiển thị unread count không cần reload

**Given** user reply vào bài người khác
**When** reply tạo thành công
**Then** post author nhận notification type `REPLY` (FR27)
**And** reply author nhận `REPLY_TO_REPLY` khi reply bị reply lại (FR29)

**Given** SSE connection drop
**When** `EventSource` reconnect
**Then** không có duplicate notifications — missed notifications fetch từ DB khi reconnect

---

### Story 6.2: Follow & Like Notifications

As a logged-in user,
I want to be notified when someone follows me or likes my content,
So that I know who is engaging with me.

**Acceptance Criteria:**

**Given** user A follow user B
**When** `followUser` thành công
**Then** B nhận SSE notification type `FOLLOW` (FR28)

**Given** nhiều users like bài của user B
**When** notification worker xử lý
**Then** like notifications batch mỗi 15 phút — 1 notification: "[User A] và 3 người khác đã like bài của bạn" (FR30)

**Given** user A bị user B block
**When** A like bài của B
**Then** B KHÔNG nhận notification từ A

---

### Story 6.3: Notification History Page

As a logged-in user,
I want to view my full notification history in one place,
So that I can review all past interactions.

**Acceptance Criteria:**

**Given** user truy cập `/notifications`
**When** trang load
**Then** tất cả notifications, mới nhất đầu, unread highlighted, cursor pagination 20/page (FR31)

**Given** user click notification
**When** redirect tới post/profile
**Then** notification mark as read (`readAt = now()`), NotificationBadge count giảm 1

**Given** user click "Đánh dấu tất cả là đã đọc"
**When** Server Action xử lý
**Then** tất cả `readAt = null` notifications update `now()`, NotificationBadge về 0

---
