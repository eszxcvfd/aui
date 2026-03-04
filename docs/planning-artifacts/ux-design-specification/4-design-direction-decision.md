# 4. Design Direction Decision

### 4.1 Design Directions Explored

Chúng ta đã khám phá 2 hướng thiết kế phân tách để so sánh trực quan:
- **Direction 1: Classic Editorial** (Phong cách Tạp chí, màu xanh dương Muted Blue, sử dụng full Serif cho cả Heading lẫn Body, cấu trúc thread vạch mờ).
- **Direction 2: Clean Tech** (Phong cách Công nghệ Tối giản, màu nhấn Xanh cổ vịt Teal, sử dụng Sans-serif cho phần cấu trúc App và Serif chuyên dụng cho không gian viết/đọc, cấu trúc thread rõ nét với anchor).

### 4.2 Chosen Direction

**Direction: Clean Tech (Công nghệ Tối giản & Sạch)**

Chúng ta chọn thiết kế Clean Tech làm định hướng hình ảnh (Visual Direction) chính thức cho aui.

### 4.3 Design Rationale

- **Phân tách Rõ ràng (Clear Delineation):** Việc sử dụng font Sans-serif (như Inter) cho giao diện (UI) và font Serif cho nội dung văn bản (Body content) tạo ra một lằn ranh rõ rệt giữa "thao tác chức năng" và "vùng đọc sâu". Người dùng trực giác biết vùng nào là để khám phá hệ thống, vùng nào là để thưởng thức nội dung.
- **Cấu trúc Thảo luận (Discussion Structure):** Hệ thống luồng bình luận rẽ nhánh (nested threads) trong Clean Tech trực quan hơn nhờ những đường nét liền mạch (dòng line nối theo sau là các visual anchors) – một yếu tố then chốt cho môi trường tập trung vào các luồng phản biện sâu mà aui hướng tới.
- **Màu sắc & Điểm nhấn:** Teal Accent kết hợp nền Trắng với khoảng trắng lớn giúp tạo ấn tượng nền tảng này là một công cụ hiện đại và thanh lịch, thay vì trông giống như một trang web blog kiểu cũ.

### 4.4 Implementation Approach

- Thiết lập Design Tokens trong hệ thống màu (hướng đến Teal làm Primary Accent).
- Thiết lập quy tắc Typographic:
  - Tất cả các element UI (Menu, Nút, Thanh điều hướng, Thẻ tag, Tên người dùng) = Sans-serif (Inter).
  - Khung nội dung chính (Tiêu đề bài viết, Đoạn văn bản, Đoạn trích, Đoạn bình luận) = Serif (Lora/Noto Serif).
- Sử dụng các hệ thống Headless component và tinh chỉnh để các thread view tuân thủ thiết kế đường kẻ rẽ nhánh rõ ràng, có thể tương tác (thu gọn/hiển thị).
