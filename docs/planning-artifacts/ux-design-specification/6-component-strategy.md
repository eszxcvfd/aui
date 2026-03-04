# 6. Component Strategy

### 6.1 Design System Components (Thành phần có sẵn)

Với hướng đi Clean Tech tinh gọn, chúng ta sẽ dựa vào **Tailwind CSS** làm nền tảng Styling và cân nhắc tích hợp một thư viện **Headless UI** (chẳng hạn như Radix UI hoặc HeadlessUI) để xử lý logic tương tác và Accessibility (a11y) nền tảng.

Các component được kế thừa và tùy biến nhanh:
- **Nền tảng Typography & Color:** Định nghĩa qua Tailwind Tokens (ví dụ: `font-ui`, `font-reading`, `bg-warm-base`, `text-teal-accent`).
- **Standard UI Elements:** Nút bấm (Button), Trình đơn thả xuống (Dropdown/Menu), Hộp thoại (Modal/Dialog), Ô nhập dữ liệu cơ bản (Input). Đều thiết kế theo dạng Flat, border tinh tế, không bóng đổ lố (no heavy shadows).

### 6.2 Custom Components (Thành phần thiết kế riêng)

Dựa trên các User Journeys và cốt lõi sản phẩm, chúng ta cần đầu tư thiết kế và code riêng các component đặc thù sau:

#### 1. The Thread Node (Điểm neo Thảo luận)
**Purpose:** Hiển thị một bình luận trong cây thảo luận, làm rõ hệ thống phân cấp mà không gây rối rắm.
**Usage:** Sử dụng trong trang chi tiết bài viết (Deep Reply Journey).
**Anatomy:** 
- Khối người dùng (Avatar + Tên font Sans-serif nhỏ).
- Khối nội dung (Serif font, line-height cao).
- Đường kẻ phân cụm (Thread line) nét mảnh, màu nhạt, chuyển sang Teal khi hover/active.
- Thanh công cụ tối giản (Reply, Bookmark) ẩn/hiện mượt mà.
**Interaction Behavior:** Click vào Thread Line để thu gọn (Collapse) hoặc mở rộng toàn bộ nhánh con.

#### 2. The Inline Context Editor (Trình soạn thảo Ngữ cảnh Mở rộng)
**Purpose:** Nơi người dùng soạn thảo bình luận chuyên sâu mà không bị mất dấu nội dung đang phản hồi.
**Usage:** Xuất hiện ngay bên dưới Thread Node khi người dùng bấm "Reply".
**States & Interaction:**
- **Initial:** Khung text đơn giản 2 dòng.
- **Active:** Nở ra từ tốn, làm mờ (dim opacity xuống 40%) toàn bộ list bình luận xung quanh, chỉ giữ lại Thread Node cha và Editor ở độ sáng 100%.
- **Expand:** Khi gõ dài, editor tự động co giãn chiều cao. Cung cấp bộ công cụ WYSIWYG dạng Popup Toolbar chỉ khi bôi đen text (như kiểu Medium).

#### 3. Feed Finish Line (Điểm dừng Thời gian)
**Purpose:** Báo hiệu trực quan và giải phóng người dùng khi họ đã xem hết nội dung mới.
**Usage:** Cắm ở cuối danh sách Chronological Feed.
**Anatomy:** Một đường line kẻ ngang thanh lịch, kèm một thông điệp như "You're all caught up. Go make something beautiful." và một nút (optional) đưa về đầu trang, không có cơ chế infinite spinning loader tại điểm này.

### 6.3 Component Implementation Strategy

- **Token-Driven:** Mọi giá trị màu sắc, spacing, typography phải được định nghĩa thành Design Tokens (CSS Variables hoặc Tailwind Config) trước khi code. Không hard-code các mã HEX rải rác.
- **Accessibility First:** Mọi Custom Component phức tạp (như Inline Editor hay Collapsible Thread) phải hỗ trợ hoàn toàn việc điều hướng bằng bàn phím (Tab, Enter, Space, Esc) và gắn đủ thẻ WAI-ARIA.
- **Micro-Animations:** Áp dụng Transition nhẹ nhàng (thời lượng 100-200ms, ease-out) cho các tương tác bật/tắt để tăng độ mượt mà mang hơi hướng "Tech" nhưng luôn giữ trạng thái "Clean".

### 6.4 Implementation Roadmap

**Phase 1 - Core Content Components (Ưu tiên nhất):**
- Xây dựng hệ thống Typography (Heading, BodyText, Quote).
- Xây dựng Feed Card tiêu chuẩn.
- Xây dựng Thread Node cơ bản (chỉ hiển thị, chưa cần collapse).

**Phase 2 - The Deep Context Experience (Chuyên sâu):**
- Phát triển The Inline Context Editor với hiệu ứng làm mờ xung quanh.
- Thêm tính logic thu gọn/mở rộng (Collapsible) cho Thread Nodes.

**Phase 3 - Polish & Refinement (Toàn thiện):**
- Tích hợp Headless UI cho các Dropdown/Menu quản lý nhánh (Micro-community Management).
- Thiết kế và animate Feed Finish Line.
