# 3. Visual Design Foundation

### 3.1 Color System

**Chiến lược: Đơn sắc ấm (Warm Monochrome) + 1 Điểm nhấn tĩnh (Subtle Accent)**

Vì mục tiêu Cảm xúc là "Bình yên và Tĩnh tâm" (Calm & Focused), chúng ta không dùng các màu sắc sặc sỡ đập vào mắt người nhìn.

- **Background Palette (Nền nền nã):** Lấy màu Trắng Ngà (Off-white / Warm Gray) làm mặc định cho Dark/Light mode thay vì trắng/đen thuần túy. Màu off-white (VD: `#FAFAFA` cho light mode) cực kỳ êm dịu cho mắt khi đọc văn bản dài.
- **Text Palette (Mực in):** Thay vì đen tuyền `#000000`, sử dụng màu xám than (Charcoal / Slate, VD: `#1F2937`) để làm giảm độ tương phản gắt gao (harsh contrast), giúp mắt không bị mỏi khi cuộn qua nhiều trang text.
- **Accent Color (Màu nhấn):** Dùng một màu duy nhất (Ví dụ: Xanh dương lặng - Muted Blue hoặc Xanh cổ vịt - Teal) chỉ để làm nổi bật các trạng thái Focus, Nút Primary CTA, hoặc đường kẻ phân nhánh (Thread line). Không dùng màu nhấn này cho các badge thông báo (Notification) gây hối thúc.
- **Semantic Colors:** Các màu cảnh báo (Đỏ/Vàng/Xanh lá) được chuyển sang sắc độ pastel hoặc nhạt hơn (desaturated) để tránh tạo cảm giác "còi báo động" trên màn hình.

### 3.2 Typography System

**Chiến lược: Cặp bài trùng "Tạp chí Hiện đại" (Modern Editorial Pairing)**

Theo nguyên tắc "Typography is the Interface", font chữ chính là UI của chúng ta.

- **Primary Typeface (Giao diện & Tiêu đề - UI & Headings):** Sử dụng một font Sans-serif hiện đại, trung tính và hiển thị tốt trên màn hình (VD: **Inter** hoặc system-ui). Font này dùng cho thanh định hướng, tag, nút bấm, số liệu phụ.
- **Secondary Typeface (Phần thân văn bản - Body Content):** Sử dụng một font Serif thanh lịch, mượt mà (VD: **Lora**, **Merriweather**, hoặc **Noto Serif**) dành riêng cho nội dung do người dùng viết ra. Sự chuyển đổi từ Sans-serif (UI) sang Serif (Nội dung) báo hiệu rõ rệt cho bộ não rằng: "Bạn đang bước vào vùng đọc sâu".
- **Typographic Scale:**
  - Base size lớn hơn thông thường (VD: `17px` hoặc `18px` cho Mobile) để tối ưu việc đọc.
  - Line-height (khoảng cách dòng) đặc biệt thông thoáng (tỷ lệ `1.6` đến `1.8` cho đoạn văn).

### 3.3 Spacing & Layout Foundation

**Chiến lược: Khoảng trắng là Ranh giới (Whitespace as Boundaries)**

- **Grid System:** Dựa trên hệ thống lưới **8pt grid** tiêu chuẩn (Tailwind default) để đảm bảo mọi khoảng cách đều chia hết cho 4 hoặc 8, tạo nhịp điệu thị giác đồng nhất.
- **Reading Container (Vùng đọc):** Giới hạn độ rộng tối đa của cột nội dung (Max-width) ở mức khoảng **65-75 ký tự một dòng** (tương đương `max-w-2xl` - khoảng 42rem ~ 672px). Đây là con số vàng trong thiết kế báo chí để mắt người không bị mỏi khi quét từ cuối dòng này sang đầu dòng kia.
- **Micro-Spacing:** Không lạm dụng viền (borders) hay bóng đổ (box-shadow) để phân tách các khu vực. Sử dụng khoảng trắng lớn (generous margins/padding) làm công cụ phân tách chính.

### 3.4 Accessibility Considerations

- **Độ tương phản (Contrast Ratio):** Đảm bảo tất cả văn bản (hoặc ít nhất là văn bản lõi) đạt tiêu chuẩn WCAG 2.1 mức AA (tối thiểu 4.5:1 đối với chữ thường).
- **Dark Mode Native:** Vì ứng dụng tập trung vào việc đọc dài, Dark Mode không phải là "tính năng phụ" mà là thiết kế lõi. Việc chuyển đổi Light/Dark mode phải rất tinh tế, không thay đổi tỷ lệ tương phản làm đau mắt.
- **Target Touch (Vùng chạm):** Tất cả các vùng tương tác (đặc biệt là nút Reply hoặc Collapse thread) phải đạt mức kích thước tối thiểu `44x44px` trên nền tảng di động để thao tác "1 chạm không tốn sức" diễn ra trơn tru.
