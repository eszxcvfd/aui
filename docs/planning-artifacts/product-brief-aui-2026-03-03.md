---
stepsCompleted: [1, 2, 3, 4, 5, 6]
inputDocuments:
  - docs/deep-research-report.md
date: 2026-03-03
author: Admin
---

# Product Brief: aui

## Tóm tắt điều hành (Executive Summary)

aui là một nền tảng cuộc trò chuyện xã hội được thiết kế lại từ nền tảng — không phải để cạnh tranh với Threads hay X theo cách thông thường, mà để đặt câu hỏi cốt lõi: *Internet nên vận hành thế nào nếu chúng ta ưu tiên con người hơn sự chú ý?*

Trong khi các nền tảng hiện tại tối ưu cho reach, virality và dopamine ngắn hạn để phục vụ mô hình quảng cáo, aui tối ưu cho chiều sâu cuộc trò chuyện, sự an toàn cảm xúc, và cộng đồng thực sự. Đây là nền tảng "connection over attention" đầu tiên tập trung vào người dùng Việt Nam và cộng đồng nói tiếng Việt.

---

## Tầm nhìn cốt lõi (Core Vision)

### Phát biểu vấn đề (Problem Statement)

Tất cả các mạng xã hội lớn hiện nay — Threads, X, Facebook — đều được tối ưu cho cùng một mục tiêu: giữ người dùng càng lâu càng tốt bằng nội dung gây tranh cãi, viral, và dopamine nhanh. Người dùng không phải khách hàng — họ là sản phẩm của mô hình quảng cáo.

Kết quả là ba "lệch pha" lớn trong trải nghiệm người dùng:
- **Threads/X**: Cuộc trò chuyện nhanh nhưng nông cạn, môi trường dễ toxic, thiếu chiều sâu
- **Facebook**: Mô hình bạn bè nhưng feed loãng, ngập nội dung rác, mất kết nối thật sự
- **Cả hai**: Thuật toán đẩy nội dung gây tranh cãi, không phục vụ trải nghiệm cảm xúc người dùng

### Tác động của vấn đề (Problem Impact)

Nhóm bị ảnh hưởng nặng nhất là những người có nhu cầu kết nối thật sự nhưng bị thất bại bởi môi trường hiện tại:

- **Micro community builders** và creator nhỏ bị "chìm" trong feed, không xây được cộng đồng chất lượng
- **Người thảo luận theo chủ đề** (tech, startup, triết học, lifestyle) mất động lực chia sẻ vì không tìm được đúng người
- **Giới trẻ Việt Nam** muốn không gian ít drama hơn, nhiều chiều sâu hơn — nhưng chưa có lựa chọn phù hợp

Hệ quả: người dùng mất động lực chia sẻ, bị thao túng cảm xúc, và không xây được cộng đồng thực sự dù dùng mạng xã hội hàng ngày.

### Tại sao giải pháp hiện tại chưa đủ (Why Existing Solutions Fall Short)

Các nền tảng hiện tại không thể giải quyết vấn đề này vì **mô hình kinh doanh của họ xung đột với trải nghiệm người dùng**. Khi doanh thu đến từ quảng cáo dựa trên engagement, thuật toán sẽ luôn ưu tiên nội dung gây tranh cãi hơn nội dung có chiều sâu. Đây không phải lỗi triển khai — đây là lựa chọn kiến trúc sản phẩm có chủ đích.

### Giải pháp đề xuất (Proposed Solution)

aui xây dựng nền tảng hybrid conversation-first + community-first với triết lý "connection over attention":

- **Feed thiết kế lại**: Tối ưu cho conversation depth thay vì view count, hạn chế cơ chế gây nghiện thuật toán
- **Không gian an toàn cảm xúc**: Môi trường ít toxic, người dùng được lắng nghe và tìm thấy cộng đồng đúng gu
- **Mô hình không đặt ads làm trung tâm**: Giải phóng thiết kế sản phẩm khỏi áp lực engagement giả tạo
- **Community-first tools**: Công cụ để micro community builder và creator nhỏ thực sự xây dựng và quản lý không gian của mình

### Điểm khác biệt chính (Key Differentiators)

1. **Triết lý sản phẩm ngược chiều**: Khi mọi nền tảng tối ưu cho attention, aui tối ưu cho connection
2. **Không phụ thuộc mô hình quảng cáo**: Cho phép thiết kế feed phục vụ người dùng thật sự
3. **Conversation depth mechanics**: Cơ chế feed nghiêng về chiều sâu thay vì virality
4. **Tập trung thị trường ngách có ý nghĩa**: Người Việt trẻ, creator nhỏ, cộng đồng theo chủ đề — một nhóm bị bỏ ngỏ bởi các nền tảng global

## Target Users

aui phục vụ ba nhóm người dùng cốt lõi — tất cả đều bị "bỏ rơi" bởi các nền tảng hiện tại theo những cách khác nhau.

---

### Primary Users

#### Persona 1: Minh — "Conversation Depth Seeker"

**Hồ sơ:** 27 tuổi, Product Manager tại startup tech, Hà Nội. Đọc Threads/X về product, AI, startup mỗi tối. Có nhiều suy nghĩ muốn chia sẻ nhưng thiếu nơi phù hợp.

**Nhu cầu cốt lõi:**
- Viết về product thinking, cách làm việc, trải nghiệm build tech tại VN
- Tìm người cùng tư duy để trao đổi nghiêm túc, không hời hợt

**Frustration hiện tại:**
- Facebook: quá nhiều người quen → ngại viết sâu, lo bị phán xét
- Threads: nội dung nhanh, comment nông, conversation không có chiều sâu
- X: phải viết tiếng Anh → cảm giác "không thuộc về", mất bản sắc

**Nỗi đau cốt lõi:** Không có không gian tiếng Việt đủ chất lượng cho thảo luận chuyên môn thật sự.

**Khoảnh khắc "aha":** Lần đầu đăng bài trên aui nhận được 3 reply nghiêm túc từ người trong ngành — không phải "hay quá anh ơi" mà là phản biện có chiều sâu.

**Hành trình người dùng:**
- *Khám phá*: Thấy một bài viết của aui được share trên Slack/Discord của cộng đồng product VN — click vì nội dung, không phải vì viral
- *Onboarding*: Đăng ký, follow một vài technical account, viết bài đầu tiên về trải nghiệm làm product ở startup Việt
- *Core Usage*: Mỗi tối đọc feed "Following" — nhận thấy conversation quality cao hơn hẳn; bắt đầu reply nhiều hơn
- *Value Moment*: Được kết nối với một PM khác ở Đà Nẵng qua một thread về product roadmap — connection thật, không phải follower ảo
- *Long-term*: aui trở thành "second brain" cho suy nghĩ nghề nghiệp; Minh chia sẻ link aui profile thay vì LinkedIn trong networking

---

#### Persona 2: Linh — "Micro-Community Builder"

**Hồ sơ:** 24 tuổi, freelance / marketing, Sài Gòn. Viết về lifestyle và self-growth. Đang xây cộng đồng nhỏ nhưng thấy mình đang chơi "game thuật toán" thay vì tạo giá trị thật.

**Nhu cầu cốt lõi:**
- Xây một community nhỏ nhưng loyal và thật
- Người đọc quay lại vì nội dung, không phải vì trend

**Frustration hiện tại:**
- Algorithm chỉ đẩy content gây tranh cãi → phải "chơi theo" để có reach
- Follower nhiều nhưng không có connection thật — engagement giả, không có community
- Mất kiểm soát: reach phụ thuộc may rủi và thay đổi policy của platform

**Nỗi đau cốt lõi:** Không kiểm soát được tệp người theo dõi và mối quan hệ thật sự với họ.

**Khoảnh khắc "aha":** Xây được một nhóm nhỏ 200 người thực sự đọc và reply mỗi bài — biết tên họ, biết họ quan tâm gì.

**Hành trình người dùng:**
- *Khám phá*: Nghe friend group nói về aui — "ở đó mọi người đọc thật, không phải scroll thật"
- *Onboarding*: Import nội dung cũ, kết nối với community của mình
- *Core Usage*: Đăng bài định kỳ, theo dõi ai đang đọc và comment nhiều nhất; tương tác trực tiếp
- *Value Moment*: Nhận ra follower trên aui chuyển đổi thành khách hàng workshop với tỷ lệ cao hơn Instagram/Threads nhiều lần
- *Long-term*: Xây aui thành "home base" cộng đồng — các nền tảng khác chỉ là "traffic source"

---

#### Persona 3: Hoàng — "Signal-Over-Noise Seeker"

**Hồ sơ:** 31 tuổi, founder / builder, điều hành startup nhỏ. Muốn đọc góc nhìn sâu và kết nối với người cùng level — nhưng đang lãng phí quá nhiều thời gian lọc nhiễu.

**Nhu cầu cốt lõi:**
- Feed sạch: chỉ thấy những gì thực sự có giá trị
- Kết nối với người cùng mindset: founder, builder, doer — không phải hot-taker

**Frustration hiện tại:**
- Facebook: quá ồn ào, content rác tràn ngập
- Threads: quá nhanh, nhiều "hot take" không có chiều sâu
- Nhóm Facebook: nhiều spam và self-promotion, ít giá trị thực

**Nỗi đau cốt lõi:** Mất thời gian lọc nhiễu — thứ quý nhất của một founder.

**Khoảnh khắc "aha":** Mở aui buổi sáng, đọc xong 10 bài trong feed mà cả 10 đều đáng đọc — không cần skip.

**Hành trình người dùng:**
- *Khám phá*: Một founder khác nhắc đến aui trong cuộc gặp — "tao đọc aui mỗi sáng thay vì Threads"
- *Onboarding*: Follow một số account curate chất lượng cao; chạy "feed cleanse" — chỉ follow người thật sự tạo insight
- *Core Usage*: 15 phút đọc sáng + thỉnh thoảng đăng brief thought về startup journey
- *Value Moment*: Tìm được co-founder tiềm năng qua một thread thảo luận về một vấn đề operational cụ thể
- *Long-term*: aui là "morning signal feed" — thay thế newsletter và Threads trong routine buổi sáng

---

### Secondary Users

**Community Moderator / Admin:**
Người quản lý một nhóm hoặc topic feed trong aui — có thể là Minh hay Linh ở vai trò khác. Cần công cụ moderation nhẹ, invite system, và analytics cơ bản về sức khỏe cộng đồng.

**Lurker / Reader thuần túy:**
Người dùng đọc nhiều hơn viết — consume nội dung của ba persona trên. Quan trọng cho growth nhưng không phải người tạo ra core value loop ban đầu. aui cần đủ content quality để giữ nhóm này.

---

### User Journey (Tóm tắt Cross-Persona)

| Giai đoạn | Minh (Depth Seeker) | Linh (Community Builder) | Hoàng (Signal Seeker) |
|---|---|---|---|
| **Khám phá** | Bài được share trong Slack tech | Nghe từ friend group | Được founder khác giới thiệu |
| **Hook đầu tiên** | Feed quality cao hơn Threads | Follower đọc thật | Feed sạch không drama |
| **Value Moment** | Reply nghiêm túc từ peer | Community nhỏ nhưng thật | Tìm được connection đúng level |
| **Retention** | "Second brain" cho career | "Home base" cộng đồng | "Morning signal" routine |
| **Kêu gọi bạn bè** | "Ở đây ai cũng nói chuyện thật" | Invite community cũ sang | "Tao đọc aui thay Threads rồi" |

## Success Metrics

Triết lý đo lường của aui: **Depth over Reach** — thắng không phải khi lớn, mà khi nhỏ nhưng sâu, và sâu một cách lặp lại được. Mọi metric đều phản ánh nguyên tắc này.

---

### User Success Metrics

#### Persona 1 — Minh (Depth Seeker)

| Winning Signal | Chỉ số cụ thể |
|---|---|
| Kết nối chất lượng | 5–10 người trao đổi sâu thường xuyên |
| Conversation depth | ≥1 bài/tháng tạo >10 comment chất lượng (không emoji) |
| Real-world impact | ≥1 connection dẫn đến café / collab trong 3 tháng |

#### Persona 2 — Linh (Community Builder)

| Winning Signal | Chỉ số cụ thể |
|---|---|
| Community retention | 50–100 members tương tác thật trong 3 tháng |
| Read loyalty | Tỷ lệ người quay lại đọc >40% |
| Engagement quality | Bài được thảo luận hai chiều, không chỉ "like" |

#### Persona 3 — Hoàng (Signal Seeker)

| Winning Signal | Chỉ số cụ thể |
|---|---|
| Feed quality stability | Signal-to-noise ratio ổn định sau 1–2 tháng |
| Monthly value delivery | ≥1 insight hoặc connection giá trị mỗi tháng |
| Emotional metric | Không có cảm giác "mệt vì drama" khi mở app |

---

### Business Objectives

**Milestone đầu tiên (không phải số user):**

> Có **100–300 core users hoạt động sâu và quay lại đều** — đây là tín hiệu product-market fit thật sự, không phải số đăng ký.

**Mục tiêu theo giai đoạn:**

| Giai đoạn | Mục tiêu |
|---|---|
| 3 tháng | 200–500 core users; nhận diện rõ 1 niche (vd: tech/product VN) |
| 6 tháng | 5–10 micro-communities mạnh; overall retention >30% |
| 12 tháng | Reputation rõ ràng: "nơi thảo luận chất lượng tại VN" — không cần viral |

---

### Key Performance Indicators

#### North Star Metric

**Conversation Graph Density** — mật độ kết nối cuộc trò chuyện thật sự trong mạng lưới người dùng. Tăng khi nhiều người có trao đổi lặp lại với nhau theo thời gian.

#### Engagement KPIs (Chất lượng — ưu tiên hơn số lượng)

| KPI | Định nghĩa | Target |
|---|---|---|
| Reply Chain Depth | % bài có reply chain ≥3 | >20% bài đăng |
| Two-way Conversation Rate | % bài có trao đổi hai chiều | >30% |
| Repeat Connection Rate | Số cặp user trao đổi ≥3 lần/tháng | Tăng MoM |
| 7-day Return Rate | % user quay lại trong 7 ngày | >50% |
| 30-day Retention | % user còn active sau 30 ngày | >30% |

#### Growth KPIs (Tăng trưởng — thứ yếu, không hy sinh chất lượng)

| KPI | Target 3 tháng | Target 6 tháng | Target 12 tháng |
|---|---|---|---|
| Core Active Users | 200–500 | 1.000–2.000 | 5.000–10.000 |
| Organic Referral Rate | >30% user đến từ referral | >40% | >50% |
| Content Creator Ratio | >20% user đăng bài ≥1 lần/tuần | >25% | >30% |

#### Anti-metrics (Những gì chúng ta KHÔNG tối ưu)

- ❌ Total impressions / view count
- ❌ Viral post count
- ❌ Daily active users (nếu chất lượng tương tác thấp)
- ❌ Follower count trung bình

## MVP Scope

> **Nguyên tắc vàng của MVP aui:** Nếu một feature chưa giúp tạo ra ít nhất 1 cuộc thảo luận có chiều sâu — không xây.
>
> MVP không phải là "mạng xã hội nhỏ". Nó là một **không gian thảo luận cực kỳ tối giản — nhưng đủ để 200 người nói chuyện sâu với nhau mỗi ngày.**

---

### Core Features (Phải có)

#### Core Value Loop

```
Viết → Nhận phản hồi sâu → Follow lẫn nhau → Thảo luận tiếp → Quay lại
```

#### Tính năng bắt buộc

| Feature | Mô tả | Lý do "phải có" |
|---|---|---|
| **Bài đăng text dài** | Long-form friendly, không giới hạn cứng | Cho phép suy nghĩ sâu, không chỉ hot take |
| **Reply chain rõ ràng** | Thread depth hiển thị tốt, nested replies | Tạo conversation depth — core KPI |
| **Follow người dùng** | Một chiều, không cần mutual | Social graph cơ bản để xây mạng lưới |
| **Following feed** | Feed ưu tiên người mình follow, chronological | Tránh thuật toán manipulation, giữ signal sạch |
| **Topic tagging đơn giản** | User tự tag chủ đề khi đăng bài | Nền tảng cho discovery và clustering |
| **Gợi ý "cùng chủ đề"** | 5–10 người có interest cluster giống nhau | Tạo "cảm giác aui" — tìm được người cùng tư duy |

#### "Cảm giác aui" — yếu tố định danh

Hiển thị rõ *ai đang suy nghĩ cùng mình*: mutual interest display và same-topic clustering — không cần thuật toán phức tạp, chỉ cần topic tagging + simple matching để gợi ý đúng người.

---

### Out of Scope cho MVP

Những thứ sau **bị loại có chủ đích** — không phải vì không quan trọng, mà vì chưa phục vụ core loop ở giai đoạn này:

| Bị loại | Lý do defer |
|---|---|
| 🚫 **DM / Nhắn tin riêng** | Tạo complexity, distract khỏi public conversation |
| 🚫 **Video / Livestream** | Không phục vụ conversation depth; tăng infra cost |
| 🚫 **"For You" Algorithm** | Mâu thuẫn với triết lý signal-over-noise |
| 🚫 **Quảng cáo (Ads)** | Xung đột với mô hình không đặt ads làm trung tâm |
| 🚫 **Creator Analytics** | Phase 2 — sau khi có creator base |
| 🚫 **Verification / Badge** | Không cần thiết ở quy mô nhỏ, có thể tạo elitism |
| 🚫 **Marketplace / Monetization** | Sau khi có PMF và community đủ mạnh |
| 🚫 **Reactions phức tạp** | Like đơn giản là đủ; depth đến từ reply, không từ emoji |

---

### MVP Success Criteria

MVP được coi là **thành công** khi đạt được tất cả 3 gate sau:

**Gate 1 — Validation của core loop (sau 4–6 tuần):**

- ≥100 users đăng ký và đăng bài ít nhất 1 lần
- ≥30% bài đăng nhận được ít nhất 1 reply có nội dung (không phải emoji)
- ≥20% users quay lại trong 7 ngày sau lần đăng đầu tiên

**Gate 2 — Conversation quality (sau 8–12 tuần):**

- ≥15% bài có reply chain depth ≥3
- ≥5 cặp users có ≥3 cuộc trao đổi với nhau (repeat connection)
- Ít nhất 1 thread đạt >10 comments chất lượng (ghi nhận định tính)

**Gate 3 — Organic growth signal (sau 3 tháng):**

- ≥30% user mới đến từ referral (không phải paid)
- Core users (≥5 bài đăng) chiếm ≥20% total users
- Ít nhất 3 "topic cluster" hình thành tự nhiên từ tagging

**Go/No-Go:** Đạt 2/3 gates → tiếp tục scale. Đạt 0–1/3 → phân tích lại core hypothesis trước khi tiếp tục.

---

### Future Vision (2–3 năm)

**Phase 2 — Deepening (6–18 tháng):**

- Creator tools: basic analytics, community management
- DM sau khi public conversation đã settle
- Reputation score dựa trên conversation quality, không phải follower count
- Mở rộng ngoài text: audio note, long-form article format

**Phase 3 — Monetization layer (18–36 tháng):**

- Membership / Paid community cho creator (tường phí một phần nội dung)
- Tipping / Support creator trực tiếp
- Paid topic spaces / Curated newsletters

**Phase 4 — Expansion (3+ năm):**

- "LinkedIn cho tư duy" tại Việt Nam → lan sang ASEAN
- Reputation-based identity: profile aui trở thành tín chỉ chuyên môn
- Không trở thành nền tảng giải trí
- Không chạy theo viral — giữ DNA "depth over reach" xuyên suốt

