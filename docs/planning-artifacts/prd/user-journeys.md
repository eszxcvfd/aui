# User Journeys

### Journey 1: Minh — "Conversation Depth Seeker" (Primary User – Success Path)

*27 tuổi, Product Manager tại startup tech Hà Nội. Mỗi tối đọc Threads về product, AI, startup. Có nhiều suy nghĩ nhưng chưa tìm được nơi phù hợp.*

**Khoảnh khắc mở đầu:** Minh đang đọc một Slack channel của cộng đồng product Việt Nam, thấy một bài được share từ aui — nội dung sâu hơn hẳn những gì anh thường thấy. Anh click vào, đọc thread và thấy 12 người đang thảo luận nghiêm túc về product roadmap tại startup Việt. *"Đây không phải Threads."*

**Hành trình:**

1. **Khám phá** — Đăng ký bằng email; chọn topic interest (product, tech, startup); hệ thống gợi ý 8 người đang viết về chủ đề tương tự → follow 5 người
2. **Lần đăng đầu tiên** — Minh viết bài về "3 sai lầm khi làm roadmap ở startup Việt" — dài hơn 500 chữ; hệ thống không cắt bớt
3. **Khoảnh khắc giá trị** — 6 giờ sau: 4 reply nghiêm túc, một người phản biện có căn cứ; Minh reply lại — conversation depth ≥3
4. **Retention loop** — Hôm sau mở Following feed: 100% bài từ người đã chủ động follow → không có noise, không có drama
5. **Resolution** — Sau 6 tuần: 12 người trao đổi thường xuyên; một PM ở Đà Nẵng đề nghị co-author bài về OKR. aui trở thành "second brain" cho career

**Capabilities cần thiết:** Auth/signup, topic onboarding, long-form post, reply chain, follow, notification, Following feed chronological

---

### Journey 2: Minh — "Bài bị im lặng" (Primary User – Edge Case / Recovery)

*Cùng persona, nhưng bài đầu tiên không nhận được reply nào sau 48 giờ.*

**Khoảnh khắc:** Minh đăng bài đầu tiên, chờ đợi — không có gì. Bắt đầu nghi ngờ liệu aui có người đọc thật không.

**Hành trình:**

1. **Trigger** — Hệ thống phát hiện bài ≥200 chữ, có topic tag, nhưng 0 reply sau 24h
2. **Intervention** — aui highlight bài trong "Mới trong topic #product" cho 20–30 người đang follow topic đó (không phải follow Minh)
3. **Recovery** — 2 người từ topic feed comment; Minh nhận notification "người mới tìm thấy bài của bạn qua topic"
4. **Learning** — Minh hiểu topic tagging là cách kết nối với người ngoài follow graph; bắt đầu tag kỹ hơn
5. **Resolution** — Không có "thuật toán ẩn bài" cảm giác; chỉ cần thêm thời gian và đúng topic

**Capabilities cần thiết:** Topic-based discovery feed, post visibility timeout detection, gentle promotion logic, notification về new audience

---

### Journey 3: Linh — "Micro-Community Builder" (Primary User – Community Creation Path)

*24 tuổi, freelance marketing Sài Gòn. Viết về lifestyle và self-growth. Đang "chơi game thuật toán" thay vì tạo giá trị thật.*

**Khoảnh khắc mở đầu:** Linh vừa mất 30% reach trên Threads sau một thay đổi policy. Một người trong group chat nói: "Ở aui mọi người đọc thật, follower ít hơn nhưng reply nhiều hơn hẳn."

**Hành trình:**

1. **Migration intent** — Linh đăng ký, share link aui profile vào story Instagram → 40 người click qua, 25 đăng ký
2. **Seeding** — Đăng bài giới thiệu; reply từng người trong comment; hệ thống hiển thị "Linh đã reply 8/10 comments" → tín hiệu community care
3. **Insight moment** — Sau 3 tuần: 15 người quay lại đọc mỗi bài mà không cần Linh push; một người hỏi về workshop
4. **Resolution** — aui trở thành "home base"; Instagram và Threads chỉ là traffic source. Không còn lo về thuật toán

**Capabilities cần thiết:** Share link profile, reply tracking display, community engagement signals, follower notification

---

### Journey 4: Hoàng — "Signal-Over-Noise Seeker" (Primary User – Power Reader Path)

*31 tuổi, founder startup nhỏ. Muốn đọc insight sâu nhưng đang lãng phí 45 phút/sáng lọc nhiễu trên Threads + Facebook.*

**Khoảnh khắc mở đầu:** Một founder khác nói trong buổi coffee: "Tao đọc aui thay Threads rồi — 15 phút là đủ."

**Hành trình:**

1. **Setup** — Đăng ký, chọn 3 topic: #startup, #builder, #product; follow 12 người qua gợi ý
2. **Curation phase** — Tuần đầu: unfollow 4 người (bài không đủ depth); follow thêm 3 người qua topic thread
3. **Feed stabilization** — Sau 2 tuần Following feed ổn định: 8–10 bài/ngày, tất cả đáng đọc; không có hot take, không có drama
4. **Value moment** — Hoàng comment vào thread về product pricing; người viết bài reply kỹ → họ gặp nhau 2 tuần sau
5. **Routine** — aui trở thành 15 phút đọc buổi sáng thay cho 45 phút trước đây

**Capabilities cần thiết:** Topic-filtered onboarding, easy follow/unfollow, clean Following feed, reply notification, lightweight posting

---

### Journey 5: Moderator / Community Admin (Secondary User – Operations Path)

*Người quản lý một topic space trong aui. Có thể là Linh ở vai trò khác.*

**Hành trình:**

1. **Setup** — Được assign quyền moderator cho topic #selfgrowth; nhận access vào moderation dashboard cơ bản
2. **Daily ops** — Review 3–5 bài được report trong ngày; hide 1 bài spam; pin 1 bài chất lượng cao trong topic
3. **Edge case** — Bài gây tranh cãi nhưng không vi phạm rõ ràng; moderator để bài, add note context vào thread
4. **Appeal** — User bị hide bài gửi appeal; moderator xem lại, restore bài; log hành động
5. **Resolution** — Topic space giữ được chất lượng; moderator không phải làm toàn thời gian

**Capabilities cần thiết:** Report queue, hide/pin post, moderator notes, appeal workflow, basic moderator analytics

---

### Journey Requirements Summary

| Journey | User Type | Capabilities chính cần thiết |
| --- | --- | --- |
| Depth Seeker – Success | Primary (reader/writer) | Auth, long-form post, reply chain, follow, Following feed, notification |
| Depth Seeker – Recovery | Primary (edge case) | Topic discovery feed, content promotion logic, visibility signals |
| Community Builder | Primary (creator) | Share/link, engagement signals, follower notification, community metrics |
| Signal Seeker | Primary (power reader) | Topic onboarding, clean feed, easy curation, lightweight posting |
| Moderator | Secondary (ops) | Report queue, hide/pin, moderation log, appeal flow |

---
