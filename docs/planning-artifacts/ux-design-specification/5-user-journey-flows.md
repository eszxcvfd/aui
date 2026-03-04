# 5. User Journey Flows

### 5.1 Journey 1: The Signal Curation (Lọc và Thu thập Tín hiệu)

**Mục tiêu:** Giúp người dùng có quỹ thời gian eo hẹp (ví dụ: Founder) mở app lên, đọc được ngay thứ có giá trị, và đóng app đi làm việc khác với cảm giác "đã nạp đủ kiến thức".
**UX Principle:** Tốc độ, Không có mồi nhử (No-clickbait), Tôn trọng điểm dừng.

```mermaid
graph TD
    A[Mở aui Homepage] --> B{Trạng thái Feed?}
    B -->|Chưa có bài mới| C[Hiển thị 'You are all caught up']
    B -->|Có bài mới từ Following| D[Hiển thị Chronological List]
    
    D --> E[Lướt qua các Card tiêu đề đơn giản]
    E --> F{Có bài nào thú vị không?}
    
    F -->|Không| G[Cuộn xuống điểm dừng 'Hết tin'] --> C
    F -->|Có| H[Bấm vào bài viết]
    
    H --> I[Chuyển màn hình Seamlessly sang Chế độ Đọc]
    I --> J[Đọc text dài bằng font Lora/Serif]
    J --> K{Có ý kiến phản hồi?}
    
    K -->|Không| L[Bấm Back về Feed lưu vị trí]
    K -->|Có| M[Bấm nút Reply — hoặc Bookmark _(Phase 2)_]
```

### 5.2 Journey 2: The Deep Reply (Phản hồi Chuyên sâu)

**Mục tiêu:** Biến việc bình luận từ "câu chat vô thưởng vô phạt" thành một hành động viết bài nghiêm túc, tạo ra một Content Node chất lượng trong Conversation Graph.
**UX Principle:** Context is King, Distraction-free Writing.

```mermaid
graph TD
    A[Đang đọc bài viết chính] --> B[Cuộn đến phần Thảo luận]
    B --> C[Đọc nhánh thảo luận (Thread Line)]
    C --> D[Thấy một quan điểm cần tranh luận]
    D --> E[Bấm nút Reply dưới bình luận đó]
    
    E --> F[Mở Inline Editor mượt mà]
    F --> G[Làm mờ (dim) các bình luận khác xung quanh]
    G --> H[Chỉ giữ sáng bình luận đang trả lời (Context Anchor)]
    
    H --> I[Gõ văn bản WYSIWYG font Lora]
    I --> J{Văn bản dài hơn 5 dòng?}
    
    J -->|Có| K[Auto-expand Editor, Ẩn bớt thanh điều hướng UI]
    J -->|Không| L[Giữ nguyên Inline Editor]
    
    K --> M[Bấm 'Publish']
    L --> M
    
    M --> N[Bình luận trượt vào cây thảo luận]
    N --> O[Highlight màu Teal nhẹ 1 giây để xác nhận]
```

### 5.3 Journey 3: Micro-Community Management (Quản lý luồng cộng đồng)

**Mục tiêu:** Cung cấp cho tác giả quyền kiểm soát chất lượng không gian thảo luận dưới bài viết của họ, giúp họ dễ dàng dọn dẹp "nhiễu" (noise) và tôn vinh "tín hiệu" (signal).
**UX Principle:** End-user Control, Graceful Endings.

```mermaid
graph TD
    A[Tác giả vào trang quản lý Bài viết của mình] --> B[Xem cây thảo luận (Conversation Tree)]
    B --> C{Xử lý các bình luận mới}
    
    C -->|Bình luận rác/Toxic| D[Bấm 'Collapse Thread']
    D --> E[Nhánh đó tự động gập lại vĩnh viễn với mọi người]
    
    C -->|Bình luận cực giá trị| F[Bấm 'Pin to Top']
    F --> G[Bình luận được Highlight và kéo lên đầu]
    
    C -->|Không quan tâm| H[Bỏ qua]
    
    E --> I[Cây thảo luận trở nên 'Sạch' hơn]
    G --> I
```

### 5.4 Journey Patterns & Flow Optimizations

Từ các luồng trên, chúng ta đúc kết ra những Patterns sẽ áp dụng toàn hệ thống:

**1. Inline Context Recovery:**
Bất cứ khi nào tương tác (Reply/Edit), UI sẽ không bật ra một trang mới hay Modal che khuất toàn màn hình. Khung input sẽ nở ra trực tiếp tại chỗ (Inline), đồng thời làm mờ (dim) các khu vực xung quanh nhưng *giữ lại độ sáng cho đối tượng gốc* để người dùng liên tục tham chiếu ngữ cảnh đang cãi.

**2. Chronological Finish Line (Đích đến thời gian):**
Hành trình lướt Feed phải thiết kế sao cho có **điểm kết thúc trực quan**. Thay vì vô tận (infinite loader), khi tải hết nội dung mới, UI sẽ hiển thị một dòng line dứt khoát: "Bạn đã xem hết các kết nối mới từ thời điểm X", khuyến khích người dùng đóng ứng dụng và trở lại cuộc sống tự nhiên.

