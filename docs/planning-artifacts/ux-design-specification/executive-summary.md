# Executive Summary

### Project Vision

**aui** là một nền tảng mạng xã hội tập trung vào văn bản (text-first) và dành riêng cho thị trường Việt Nam, được thiết kế với triết lý "Connection Depth over Attention Minutes" (Chiều sâu kết nối thay vì thời lượng chú ý). Khác biệt hoàn toàn so với các mạng xã hội hiện tại dùng thuật toán gây nghiện để tối đa hóa lượt xem, aui tạo ra một không gian phẳng, sạch sẽ, tối ưu cho những cuộc thảo luận sâu sắc, kết nối chất lượng và giảm thiểu độ nhiễu loạn (noise).

### Target Users

Thiết kế sẽ phục vụ 3 nhóm người dùng chính:

1. **Minh ("Conversation Depth Seeker" - 27 tuổi, Product Manager):** Người tìm kiếm chiều sâu trong các cuộc thảo luận chuyên môn. Cần một nơi giống như "bộ não thứ hai" (second brain) cho sự nghiệp của mình, nơi có thể chia sẻ suy nghĩ sâu thay vì chỉ đọc các tin tức bề nổi.
2. **Linh ("Micro-Community Builder" - 24 tuổi, Freelance Marketing):** Một người sáng tạo nội dung muốn xây dựng một cộng đồng nhỏ nhưng trung thành. Cô chán ghét việc phải "chơi trò chơi thuật toán" để được chú ý và muốn một không gian nơi người đọc đến vì giá trị thực.
3. **Hoàng ("Signal-Over-Noise Seeker" - 31 tuổi, Founder):** Người đọc khó tính, cần những insight chất lượng cao nhưng có rất ít thời gian. Muốn một nền tảng mà chỉ mất 15 phút mỗi sáng là đủ thu thập tín hiệu giá trị, không bị làm rác bởi thuật toán.

### Key Design Challenges

- **Trực quan hóa cấu trúc thảo luận (Thread & Nested Replies):** Cần thiết kế một hệ thống hiển thị chuỗi phản hồi sao cho người dùng dễ dàng theo dõi các luồng thảo luận sâu (nested structure) mà không bị rối mắt khi đọc văn bản dài.
- **Thiết kế Feed không thao túng (Chronological Feed):** Xây dựng một trải nghiệm Feed tự nhiên (dựa trên Following) nhưng vẫn đảm bảo khả năng khám phá nội dung chất lượng mà không cần đến sự can thiệp của thuật toán "For You" gây nghiện.
- **Bảo toàn cảm giác "Bình yên" (Calm UX):** Đảm bảo giao diện mang lại cảm giác tập trung, tránh sự quá tải thông tin hay "mệt mỏi vì drama", khuyến khích người dùng suy nghĩ kỹ trước khi đăng và bình luận.

### Design Opportunities

- **Giao diện tối giản lấy Typography làm trung tâm (Minimal Typography-driven Interface):** Cơ hội để tạo ra một không gian thiết kế cực kỳ sang trọng, thoáng đãng, tập trung hoàn toàn vào nội dung chữ (long-form friendly) tương tự như việc đọc một cuốn sách điện tử hay bài báo cao cấp.
- **Tương tác có chủ đích (Intentional Interactions):** Thay vì các nút Like/Reaction phức tạp, chúng ta có thể thiết kế để việc "Trả lời" (Reply) trở thành hành động được tôn vinh nhất, qua đó khuyến khích chiều sâu của mạng lưới trò chuyện (Conversation Graph Density).
- **Quyền kiểm soát của người dùng (End-User Control):** Cho phép người dùng dễ dàng quản lý luồng tín hiệu (signal) của mình thông qua các luồng chủ đề (topics) để tối ưu "Signal-to-noise ratio".
