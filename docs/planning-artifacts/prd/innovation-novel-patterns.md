# Innovation & Novel Patterns

### Detected Innovation Areas

#### 1. Business Model as Product Architecture

Phần lớn social platform innovation xảy ra ở feature layer trong khi giữ nguyên model quảng cáo làm nền. aui đi ngược lại: thay đổi business model trước, rồi để đó dẫn dắt toàn bộ product design.

- **Không có ads** → không có incentive tối ưu engagement vì engagement's sake
- **Hậu quả thiết kế:** Feed không cần thuật toán khuyến nghị → chronological là đủ và là đúng
- **Hậu quả tính năng:** Không có trending, không có viral amplification, không có "suggested for you" manipulation

#### 2. Conversation Depth as North Star Metric

Trong khi industry chuẩn hóa DAU, MAU, và time-on-app — aui đặt cược vào *Conversation Graph Density*: mức độ các cuộc trò chuyện thật sự hình thành và lặp lại theo thời gian. Đây là metric không ai trong mainstream social đang dùng vì nó:

- Khó tăng nhanh bằng content farming
- Không tương quan trực tiếp với ad revenue
- Phản ánh giá trị thật, không phải engagement giả

#### 3. Intentional Absence as Differentiator

aui khác biệt không chỉ bởi những gì nó *có* mà bởi những gì nó *chủ động không có*:

- Không có viral mechanics (không share/repost với amplification)
- Không có follower count vanity metrics trên giao diện chính
- Không có notifications được thiết kế để interrupt
- Không có infinite scroll không có điểm dừng

**Design philosophy:** *Friction as feature* — trong thế giới tối ưu frictionless engagement, việc chủ động tạo ra friction có chủ ý là hành động tạo sự khác biệt.

### Market Context & Competitive Landscape

Không gian "anti-attention economy" đang nổi lên nhưng chưa có winner rõ ràng tại thị trường Việt Nam:

| Nền tảng | Model | Hạn chế |
| --- | --- | --- |
| **Cohost** (US, đã đóng) | Anti-ads | Không tìm được sustainable business |
| **Mastodon/Fediverse** | Anti-algorithm | UX phức tạp, không mainstream được |
| **Substack Notes** | Gần nhất về philosophy | Gắn với email/newsletter ecosystem |
| **Facebook Groups VN** | Community focus | Vẫn chạy trên ad model; algorithm manipulation |
| **aui** | Anti-ads + depth-first | **Chưa có cạnh tranh trực tiếp tại VN** |

**"Why Now" cho aui:** Làn sóng người dùng mệt mỏi với attention economy đang lớn lên, nhưng alternatives dành cho Vietnamese users chưa tồn tại.

### Validation Approach

| Assumption cần validate | Phương pháp | Timeline |
| --- | --- | --- |
| Users *muốn* depth hơn reach | MVP Gate 1: 30% bài có reply có nội dung | 4–6 tuần |
| Chronological feed đủ tốt không cần algorithm | Theo dõi Following feed retention vs topic exploration rate | 8 tuần |
| Anti-viral không làm chết growth | Organic referral rate >30% sau 3 tháng | 3 tháng |
| Business viable không cần ads | Khảo sát willingness-to-pay cho subscription | 6 tháng |

### Risk Mitigation

| Risk | Mô tả | Mitigation |
| --- | --- | --- |
| **Cold start problem** | Không có algorithm → khó bootstrap network | Seeded launch: invite 50–100 creators trước public; topic feeds làm bridge |
| **Monetization gap** | Không ads → cần business model thay thế | Subscription/membership layer ở Phase 3; validate PMF trước khi lo monetization |
| **Growth ceiling** | Anti-viral → organic tăng chậm | Đây là *feature*, không phải bug — nhưng cần đủ capital để survive đến PMF |
| **Cohost syndrome** | Đóng cửa vì không sustainable | Validate subscription willingness sớm; có plan B rõ ràng trước khi scale |

---
