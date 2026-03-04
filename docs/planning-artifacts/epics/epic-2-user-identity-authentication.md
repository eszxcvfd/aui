# Epic 2: User Identity & Authentication

Người dùng có thể tạo tài khoản (email hoặc Google), đăng nhập/đăng xuất, xem và chỉnh sửa profile công khai, và xóa tài khoản. Guest có thể browse public content mà không cần đăng ký.

**Requirements:** FR01–FR07 | NFR08, NFR09, NFR10, NFR11, NFR23, NFR24, NFR27

### Story 2.1: Email Registration & Login

As a visitor,
I want to register a new account with email and password and log in securely,
So that I can access the platform and participate in discussions.

**Acceptance Criteria:**

**Given** visitor truy cập `/register`
**When** điền email hợp lệ và password ≥8 ký tự rồi submit
**Then** account tạo với bcrypt hash cost factor ≥12 (NFR09)
**And** user redirect về `/feed` hoặc onboarding flow

**Given** visitor truy cập `/login`
**When** điền đúng email + password
**Then** Auth.js v5 tạo database session và set secure cookie (NFR08)
**And** redirect về `/feed`

**Given** user nhập sai password vượt quá 10 lần/giờ từ cùng IP
**When** login attempt tiếp theo
**Then** bị rate limit với error rõ ràng (NFR11)
**And** Server Action trả về `{ success: false, error: "...", code: ErrorCode.RATE_LIMITED }`

**Given** user đã đăng nhập click "Đăng xuất"
**When** Server Action xử lý
**Then** session xóa khỏi DB, cookie clear, redirect về landing page

---

### Story 2.2: Google OAuth Login

As a visitor,
I want to register or log in using my Google account,
So that I can join quickly without creating a separate password.

**Acceptance Criteria:**

**Given** visitor click "Đăng nhập với Google"
**When** OAuth flow hoàn tất
**Then** account tạo hoặc linked qua `@auth/prisma-adapter` — không tạo duplicate với cùng email
**And** user redirect về `/feed`

**Given** user login Google lần đầu
**When** redirect về app
**Then** user được đưa vào onboarding flow chọn topic interests (FR26)

---

### Story 2.3: Public Profile & Profile Editing

As a user,
I want to view any user's public profile and edit my own information,
So that I can present myself and discover others in the community.

**Acceptance Criteria:**

**Given** bất kỳ visitor (kể cả guest — FR01)
**When** truy cập `/profile/[username]`
**Then** hiển thị: display name, bio, avatar, link, followers/following count, danh sách public posts
**And** trang render SSR — SEO indexable, shareable URL

**Given** user đăng nhập truy cập `/settings`
**When** submit chỉnh sửa profile (name, bio ≤500 ký tự, avatar URL, link)
**Then** Server Action update DB và trả về `{ success: true }` (FR05)
**And** validation error rõ ràng khi vượt giới hạn

---

### Story 2.4: Topic Interest Onboarding

As a new user,
I want to select my topic interests during onboarding,
So that the system can suggest relevant people to follow and build my initial feed.

**Acceptance Criteria:**

**Given** user vừa đăng ký lần đầu
**When** redirect về app sau register
**Then** onboarding screen hiển thị danh sách topics để chọn (FR26)
**And** chọn tối thiểu 1 topic, khuyến khích 3+

**Given** user chọn ≥1 topic và click "Bắt đầu"
**When** Server Action lưu interests
**Then** `UserInterest` records được tạo và user redirect về `/feed`
**And** interests dùng cho gợi ý follow (FR20)

**Given** user muốn cập nhật interests sau onboarding
**When** truy cập `/settings/account`
**Then** có thể thêm/bỏ topic interests và lưu thay đổi ngay

---

### Story 2.5: Account Deletion

As a user,
I want to permanently delete my account and all associated data,
So that I can exercise my right to be forgotten.

**Acceptance Criteria:**

**Given** user nhập lại địa chỉ email để xác nhận xóa
**When** Server Action `deleteAccount` được gọi
**Then** user record bị soft delete (`deletedAt = now()`)
**And** tất cả posts, replies, likes của user bị soft delete đồng thời (FR07)
**And** session invalidate ngay, user bị logout

**Given** account đã soft delete
**When** `purge-worker` chạy sau 30 ngày
**Then** hard delete tất cả data của user (NFR27)

**Given** visitor truy cập `/profile/[username]` cũ
**When** user đã bị delete
**Then** hiển thị "Profile không tồn tại" — không lộ thông tin

---
