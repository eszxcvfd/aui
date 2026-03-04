# 7. UX Consistency Patterns

### 7.1 Button Hierarchy (Tôn ti hệ thống Nút bấm)

**Thiết kế & Phân cấp:**
- **Primary Action (Hành động chính):** (Ví dụ: Nút "Publish", "Reply"). Thiết kế dạng Solid, màu Teal Accent chữ trắng. Chỉ sử dụng MỘT nút Primary trên mỗi vùng màn hình để điều hướng sự tập trung.
- **Secondary Action (Hành động phụ):** (Ví dụ: "Save Draft", "Cancel"). Thiết kế dạng Outline (Viền mảnh) hoặc Subtle background (Nền xám nhạt).
- **Tertiary/Ghost Action (Hành động ẩn/thứ cấp):** (Ví dụ: "Share", "Bookmark" trên Card). Thiết kế chỉ có Text hoặc Icon, màu xám nhạt (Muted), tự động đậm lên khi có tương tác hover.

**Hành vi:**
- Trạng thái `:active` phải phản hồi ngay lập tức bằng việc giảm scale nhẹ (nhấn lún - scale 0.98) tạo cảm giác tactile.
- Trạng thái `:disabled` giảm opacity xuống 50% và chặn hover effect, thay đổi con trỏ chuột thành `not-allowed`.

### 7.2 Feedback Patterns (Quy tắc Phản hồi)

**Nguyên tắc:** "Quiet but Clear" (Im lặng nhưng Rõ ràng). Tránh các popup giật gân, chuông báo chói tai, chặn ngang màn hình.

- **Success (Thành công mượt mà):** Khi publish bình luận hoặc lưu cài đặt, dùng **Toast Notification** nhỏ gọn trượt lên từ góc dưới màn hình. Tự động biến mất sau 3 giây.
- **Highlight (Xác nhận vị trí):** Khi một Node mới được thêm vào cây thảo luận, dùng hiệu ứng "Flash background" (Nền chớp màu Teal nhạt rồi mờ dần về trắng trong 1 giây) để báo hiệu cho mắt người dùng.
- **Error (Lỗi tại chỗ):** Không dùng Alert lơ lửng. Hiển thị thông báo lỗi bằng text màu Brique/Đỏ gạch **ngay tại vị trí xảy ra lỗi** (ví dụ: ngay dưới field nhập quá ký tự).
- **Loading (Chờ đợi thanh lịch):** Hạn chế Spinner quay tít. Sử dụng **Skeleton Loaders** mô phỏng cấu trúc content (Text lines blocks) với hiệu ứng shimmer (ánh lướt) tinh tế.

### 7.3 Form & Input Patterns (Quy tắc Nhập liệu)

- **Minimalist Input:** Field nhập liệu chỉ là một đường underline mảnh (Border-bottom), không có box bao quanh nặng nề. Khi Focus, đường viền đậm lên màu Teal và Label trượt lên trên (Floating Label).
- **Auto-save (Tự động lưu):** Mọi Form dài (như viết bài, soạn profile) đều áp dụng cơ chế tự động lưu nháp (Auto-save) ngầm. Hiển thị trạng thái "Saved." nhỏ mờ góc dưới.
- **Inline Validation:** Báo lỗi ngay khi người dùng typing rời khỏi ô (on Blur), thay vì đợi nhấn nút Submit mới báo lỗi cả loạt.

### 7.4 Navigation Patterns (Quy tắc Điều hướng)

- **The Persistent Thread (Sợi chỉ xuyên suốt):** Khi lướt sâu vào một nhánh bình luận, luôn có thanh điều hướng nổi (Sticky Header nhỏ) hiển thị tiêu đề Context (ví dụ: *Replying to @username's point...*) để tránh lạc đường.
- **No Dead Ends (Không ngõ cụt):** Mọi trang hoặc nhánh kết thúc đều phải đưa ra một hành động tiếp theo (ví dụ: Back to Top, Next Thread, Return to Feed).
- **Escape Hatch (Lối thoát hiểm):** Áp dụng phím tắt (Keyboard shortcuts) cực kỳ hệ thống. Người dùng có thể nhấn `Esc` để đóng mọi modal, tắt thẻ Inline Editor, hoặc thoát focus khỏi Form.
