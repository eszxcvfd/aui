# 2. Core User Experience

### 2.1 Defining Experience

Trải nghiệm định hình nên **aui** chính là **"Deep Contextual Reading & Intentional Replying" (Đọc sâu có ngữ cảnh và Phản hồi có chủ đích)**.

Thay vì lướt vô định qua hàng ngàn mẫu thông tin rác vụn vặt, người dùng aui đắm chìm vào một bài viết dài hoặc một nhánh thảo luận chuyên sâu. Khi quyết định tương tác, việc "Phản hồi" không chỉ là gõ vài ba chữ qua quýt, mà mang lại cảm giác nghiêm túc, trang trọng như đang chắp bút cho một bài tiểu luận nhỏ đóng góp vào tri thức chung của cộng đồng.

### 2.2 User Mental Model

**Mô hình nhận thức của người dùng:**
- **Giải pháp hiện tại:** Người dùng đang phải dùng Substack/Medium để đọc bài sâu nhưng phần bình luận lại rất rời rạc. Hoặc dùng Reddit/Facebook Group có tính tương tác cao nhưng giao diện quá ồn ào, nhiễu loạn và thuật toán bóp nghẹt hiển thị.
- **Kỳ vọng:** Khi vào aui, họ mong muốn một "căn phòng yên tĩnh, đủ sáng, nơi những người thông minh đang thảo luận".
- **Hành vi:** Họ không muốn phải bấm "Read more" liên tục. Họ muốn đọc một mạch từ trên xuống dưới, và khi muốn chuyển ý, họ cần cái nhìn tổng quan về cây thư mục (conversation graph) để biết chỗ nào đáng để đọc tiếp.

### 2.3 Success Criteria

Trải nghiệm cốt lõi này thành công khi:
- **Tín hiệu thay vì Tiếng ồn (Signal-over-noise):** Người dùng cảm thấy thỏa mãn về mặt trí tuệ ngay sau phiên sử dụng 15 phút.
- **Chất lượng hơn Số lượng:** Người dùng cảm thấy tự hào về bài viết hoặc lượt bình luận của mình, thay vì đo lường bản thân qua các con số (Like/Share).
- **Không tốn sức (Effortless Context):** Việc đọc các luồng bình luận rẽ nhánh (nested threads) sâu đến tầng thứ 5 vẫn hoàn toàn tự nhiên, không mất bối cảnh gốc. 

### 2.4 Novel UX Patterns

Đây là sự kết hợp (mashup) mang tính cải tiến giữa hai UI pattern đã được chứng minh:
- **Tính lâu đời (Established):** Sử dụng hệ thống Tree-structured Comments (Bình luận rẽ nhánh dạng cây) quen thuộc của Reddit hay Hacker News.
- **Tính đột phá (Novel twist):** Áp dụng phong cách UI tối giản, cỡ chữ lớn, Typography cực kỳ cao cấp của Substack vào các nhánh hội thoại đó. Các hệ thống bình luận hiện tại thường gò ép chữ vào những textbox nhỏ xíu, khó đọc. Trên aui, mỗi replies là một công trình text độc lập, dễ dàng nâng cấp lên thành một bài post mới.

### 2.5 Experience Mechanics

Cơ chế chi tiết cho tương tác Cốt lõi:

**1. Initiation (Khởi tạo):**
- Trải nghiệm bắt đầu khi người dùng đang cuộn chậm rãi để đọc một mạch văn dài, họ thấy một luận điểm đồng điệu và muốn bổ sung ý kiến.
- **Trigger:** Một nút "Reply" tối giản, chỉ xuất hiện rõ nét khi người dùng hover/chạm tới vùng đó (hoặc luôn mờ nhạt để tránh phân tán).

**2. Interaction (Tương tác):**
- Khi bấm Reply, giao diện xung quanh không nhảy múa hay reload. Khung soạn thảo mở ra một cách mượt mà (fluid transition), đẩy nhẹ các nội dung mờ xuống dưới, giữ lại đúng đoạn văn bản người dùng đang cần phản biện để làm ngữ cảnh.
- Bộ Editor không có quá nhiều công cụ cồng kềnh, chỉ tập trung vào format văn bản cơ bản (Bold, Italic, Link, Quote).

**3. Feedback (Phản hồi thị giác):**
- Khi đang gõ, font chữ và spacing của input hiển thị y hệt như lúc post xuất bản (WYSIWYG nguyên bản).
- Nếu bấm "Gửi" (Publish), bài viết nhẹ nhàng lướt vào đúng vị trí tuyến tính trên conversation tree, chớp mờ (highlight subtle) một giây để báo hiệu thành công.

**4. Completion (Hoàn tất):**
- Người dùng thấy luồng thảo luận trở nên sâu sắc hơn ngay từ đóng góp của họ. Không có popup chúc mừng loè loẹt hay yêu cầu share bài. Chỉ là một trải nghiệm tĩnh lặng, "việc đã hoàn thành".
