# 8. Responsive Design & Accessibility

### 8.1 Responsive Strategy (Chiến lược Đa thiết bị)

- **Mobile First (Ưu tiên Di động):** Giải quyết tình trạng chật chội màn hình trước. 
  - Giao diện Mobile sử dụng **Bottom Navigation Bar** cho các tính năng cốt lõi, giúp ngón cái thao tác dễ dàng trên màn hình lớn. 
  - Khung đọc (Reading Area) chiếm trọn màn hình, ẩn các UI không cần thiết khi cuộn xuống.
- **Tablet (Máy tính bảng):** Layout giãn cách (fluid margins). Modal thay vì full-screen overlay như trên phone. Tận dụng Sidebar trượt (Slide-over) cho các menu điều hướng thay vì che lấp nội dung.
- **Desktop (Máy tính bàn):** Tận dụng không gian rộng để hiển thị layout đa cột (Multi-column). 
  - Cột giữa (Center Column) cố định giới hạn chiều rộng vùng văn bản text tối đa (`max-w-2xl` hoặc khoảng `65-75` ký tự/dòng) dựa trên các nguyên lý về Nhãn khoa và Đọc hiểu. 
  - Hai bên dùng làm khoảng trắng thở (Whitespace) hoặc chứa Contextual Information (Ví dụ: Mục lục bài viết, Danh sách người đang tham gia thảo luận).

### 8.2 Breakpoint Strategy (Chiến lược Điểm dừng)

Phù hợp với tiêu chuẩn Bootstrap/Tailwind CSS chung:
- **`sm` (≥640px):** Large Phones
- **`md` (≥768px):** Tablets (Portrait)
- **`lg` (≥1024px):** Laptops / Small Desktops
- **`xl` (≥1280px):** Large Desktops / Đủ rộng để hiển thị Sidebar đa cột.
- **`2xl` (≥1536px):** Khóa `max-width` cho container tổng, bù đắp bằng Margin để không phá vỡ layout.

### 8.3 Accessibility Strategy (Tiêu chuẩn Trợ năng - a11y)

Mục tiêu chuẩn hóa: Đạt mức **WCAG 2.1 AA Compliance**.

- **Độ tương phản (Contrast Ratio):** Văn bản tiêu chuẩn phải đạt tỷ lệ tối thiểu `4.5:1` so với nền. Văn bản tiêu đề lớn đạt `3:1`. Màu "Teal" làm Accent phải được cân chỉnh sắc độ (Lightness) để nổi bật cả trên Light Mode và Dark Mode.
- **Kích thước mục tiêu cảm ứng (Touch Targets):** Mọi nút bấm, icon thao tác phải đạt khung bao (bounding box) tối thiểu `44x44px` trên nền tảng di động để tránh việc nhấn nhầm.
- **Giảm chuyển động (Reduced Motion):** Hỗ trợ cờ (flag) vắn tắt `prefers-reduced-motion` trong CSS. Nếu người dùng cấu hình HĐH chống chóng mặt, toàn bộ animation phải bị tắt hoặc giảm xuống chỉ còn hiệu ứng `fade-in` 10ms.
- **Hỗ trợ Screen Reader:** Xây dựng khung HTML Semantic (`<article>`, `<nav>`, `<aside>`, `<main>`). Gắn thẻ `aria-label` cho mọi nút bấm icon không kèm Text. `aria-expanded` bắt buộc phải có cho các Thread Node (nhánh thảo luận).

### 8.4 Testing Strategy (Chiến lược Kiểm thử)

- **Automated:** Kiểm tra điểm Accessibility đạt mức 95+ thông qua Google Lighthouse / Axe DevTools tích hợp trên pipeline.
- **Manual Accessibility:** Dev và QA phải thử trải nghiệm "Chỉ dùng Bàn phím" (Keyboard-only navigation): sử dụng phím Tab/Shift+Tab, Enter và Space để đảm bảo có thể đọc bài và reply mà không cần dùng Trackpad hay Chuột.
- **Real Device Profiling:** Kiểm tra layout bị bể hoặc font chữ hệ thống trên iOS Safari và Android Chrome bị sai lệch tỉ lệ. 

### 8.5 Implementation Guidelines (Hướng dẫn Triển khai kỹ thuật)

- Không bao giờ khóa khung hiển thị cứng (`user-scalable=no`). Sử dụng `user-scalable=yes` và tối đa mức zoom phóng to lên `5x` cho người già yếu mắt.
- Typography Responsiveness: Dùng hàm CSS `clamp()` để tự động nội suy kích thước font chữ mượt mà từ màn hình Mobile nhỏ nhất lên Desktop to nhất, thay vì giật cấp theo từng breakpoint giật cục.
- Focus Indicator: Đừung bao giờ ghi đè `outline: none` nếu không cung cấp styles focus custom (ví dụ: `focus-visible:ring-2` focus hiện viền nổi bật). Phải hiển thị rõ người dùng đang select (chọn) element nào khi xài bàn phím.
