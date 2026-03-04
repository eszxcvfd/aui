# Design System Foundation

### 1.1 Design System Choice

**Tailwind CSS kết hợp với Headless/Themeable UI Components (VD: shadcn/ui hoặc Radix UI)**

Chúng ta chọn một hệ thống UI có thể tháo rời (themeable/headless) thay vì một hệ thống component đóng gói sẵn nguyên khối (như Material UI hay Ant Design), hoặc tự xây dựng từ con số 0 (Custom System).

### Rationale for Selection

- **Cân bằng giữa Tốc độ và Sự Độc bản (Speed vs. Uniqueness):** Headless UI cung cấp sẵn các chức năng tinh vi (như xử lý focus, keyboard navigation cho dropdown/dialog) giúp tiết kiệm hàng tuần phát triển, đồng thời cho phép chúng ta kiểm soát 100% diện mạo bằng Tailwind CSS để tạo ra cảm giác "Calm" cực kỳ cao cấp, khác biệt hoàn toàn với các app thông thường.
- **Trọng tâm vào Typography và Khoảng trắng:** Tailwind hỗ trợ việc tinh chỉnh hệ thống spacing và font-family phi tiêu chuẩn cực kỳ dễ dàng, đáp ứng nguyên tắc "Typography is the interface" đã đề ra ở trên.
- **Hiệu suất (Performance):** Đây là hệ thống cực kỳ nhẹ, không chứa CSS thừa thãi, tải trang nhanh – thoả mãn yêu cầu "Performance là UX".

### Implementation Approach

- Sử dụng Tailwind làm engine tạo style cốt lõi (Core styling engine).
- Lựa chọn các Headless Component đảm bảo chuẩn Accessibility (a11y) cho các tương tác phức tạp (Dialogs, Popovers, Tabs).
- Các thành phần lõi liên quan đến Đọc/Viết văn bản (Typography styles, Editor) sẽ được tùy biến sâu tay kỹ lưỡng để đảm bảo trải nghiệm long-form text tuyệt hảo nhất.

### Customization Strategy

- **Loại bỏ các đường nét nặng nề:** Giảm thiểu sử dụng borders, thay vào đó dùng spacing và subtle backgrounds (nền nhạt) để phân chia khu vực.
- **Màu sắc tối giản (Monochrome-leaning):** Xây dựng bảng màu dựa trên thang độ xám ấm (warm grays) làm chủ đạo, kết hợp màu điểm xuyết (accent color) ở các nút bấm gọi hành động (CTA) nhưng với cường độ thấp.
- **Xây dựng Custom Component cho Feed và Thead:** Những thành phần đòi hỏi tính đặc thù cao (như đường line nối các nested replies một cách tinh tế) sẽ được thiết kế custom hoàn toàn 100% thay vì ép dùng UI library có sẵn.
