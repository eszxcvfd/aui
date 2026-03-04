# Success Criteria

Triết lý đo lường: **Depth over Reach** — thắng không phải khi lớn, mà khi nhỏ nhưng sâu, và sâu một cách lặp lại được.

### User Success

Thành công với người dùng được đo bằng **chất lượng kết nối**, không phải số lượng.

| Persona | Winning Signal | Chỉ số cụ thể |
| --- | --- | --- |
| **Minh** (Depth Seeker) | Kết nối chất lượng | 5–10 người trao đổi sâu thường xuyên trong 3 tháng |
| **Minh** (Depth Seeker) | Conversation depth | ≥1 bài/tháng tạo >10 comment chất lượng (không phải emoji) |
| **Minh** (Depth Seeker) | Real-world impact | ≥1 connection dẫn đến gặp mặt / collab trong 3 tháng |
| **Linh** (Community Builder) | Community retention | 50–100 members tương tác thật trong 3 tháng |
| **Linh** (Community Builder) | Read loyalty | Tỷ lệ người quay lại đọc >40% |
| **Hoàng** (Signal Seeker) | Feed quality | Signal-to-noise ratio ổn định sau 1–2 tháng |
| **Hoàng** (Signal Seeker) | Monthly value delivery | ≥1 insight hoặc connection giá trị mỗi tháng |
| **Hoàng** (Signal Seeker) | Cảm xúc | Không có cảm giác "mệt vì drama" khi mở app |

### Business Success

**North Star Metric:** *Conversation Graph Density* — mật độ kết nối cuộc trò chuyện thật sự trong mạng lưới người dùng. Tăng khi nhiều người có trao đổi lặp lại với nhau theo thời gian.

**Milestone đầu tiên (không phải số user):** Có **100–300 core users hoạt động sâu và quay lại đều** — tín hiệu product-market fit thật sự.

| Giai đoạn | Mục tiêu |
| --- | --- |
| 3 tháng | 200–500 core users; nhận diện rõ 1 niche (vd: tech/product VN) |
| 6 tháng | 5–10 micro-communities mạnh; overall retention >30% |
| 12 tháng | Reputation rõ ràng: "nơi thảo luận chất lượng tại VN" — không cần viral |

**Engagement KPIs (Chất lượng — ưu tiên hơn số lượng):**

| KPI | Định nghĩa | Target |
| --- | --- | --- |
| Reply Chain Depth | % bài có reply chain ≥3 | >20% bài đăng |
| Two-way Conversation Rate | % bài có trao đổi hai chiều | >30% |
| Repeat Connection Rate | Số cặp user trao đổi ≥3 lần/tháng | Tăng MoM |
| 7-day Return Rate | % user quay lại trong 7 ngày | >50% |
| 30-day Retention | % user còn active sau 30 ngày | >30% |

**Growth KPIs (thứ yếu — không hy sinh chất lượng):**

| KPI | 3 tháng | 6 tháng | 12 tháng |
| --- | --- | --- | --- |
| Core Active Users | 200–500 | 1.000–2.000 | 5.000–10.000 |
| Organic Referral Rate | >30% | >40% | >50% |
| Content Creator Ratio | >20% user đăng ≥1 lần/tuần | >25% | >30% |

**Anti-metrics — những gì aui KHÔNG tối ưu:**

- ❌ Total impressions / view count
- ❌ Viral post count
- ❌ Daily active users (nếu chất lượng tương tác thấp)
- ❌ Follower count trung bình

### Technical Success

- **Feed load time:** p95 < 400ms cho Following feed; người dùng không cảm thấy chờ đợi trong core conversation flow
- **Post write ACK:** p95 < 500ms — bài đăng và reply phản hồi ngay lập tức
- **Uptime:** 99.5% cho read path trong giai đoạn MVP; tăng lên 99.9% khi scale
- **Feed freshness:** Bài mới xuất hiện trong Following feed trong ≤10 giây
- **Scalability baseline:** Kiến trúc chịu được 500 concurrent active users ở MVP; thiết kế có thể scale đến 10.000 mà không cần rewrite
- **Content moderation SLA:** Report xử lý trong <24h ở giai đoạn đầu (manual); <4h ở 6 tháng

### Measurable Outcomes — MVP Gate System

MVP được coi là **thành công** khi đạt được ít nhất 2/3 gates:

#### Gate 1 — Validation của core loop (sau 4–6 tuần)

- ≥100 users đăng ký và đăng bài ít nhất 1 lần
- ≥30% bài đăng nhận được ít nhất 1 reply có nội dung (không phải emoji)
- ≥20% users quay lại trong 7 ngày sau lần đăng đầu tiên

#### Gate 2 — Conversation quality (sau 8–12 tuần)

- ≥15% bài có reply chain depth ≥3
- ≥5 cặp users có ≥3 cuộc trao đổi với nhau (repeat connection)
- Ít nhất 1 thread đạt >10 comments chất lượng

#### Gate 3 — Organic growth signal (sau 3 tháng)

- ≥30% user mới đến từ referral (không phải paid)
- Core users (≥5 bài đăng) chiếm ≥20% total users
- Ít nhất 3 "topic cluster" hình thành tự nhiên từ tagging

**Go/No-Go:** Đạt 2/3 gates → tiếp tục scale. Đạt 0–1/3 → phân tích lại core hypothesis trước khi tiếp tục.

---
