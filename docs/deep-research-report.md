# Báo cáo nghiên cứu chuyên sâu về xây dựng mạng xã hội dạng microblog tương tự Threads, Facebook và X

## Tóm tắt điều hành

Báo cáo này phân tích cách xây dựng một mạng xã hội kiểu “public conversation + social graph” (vừa có luồng theo dõi như X/Threads, vừa có mô hình bạn bè/nhóm như Facebook), tập trung vào phạm vi sản phẩm, bộ tính năng cốt lõi, yêu cầu phi chức năng, lựa chọn kiến trúc, mô hình dữ liệu, chiến lược tạo feed, lựa chọn công nghệ, bảo mật–pháp lý–kiểm duyệt, và kế hoạch triển khai/chi phí/lộ trình 3–6–12 tháng.

Về mặt sản phẩm, Threads cung cấp một mốc tham chiếu quan trọng vì được xây dựng như “app chia sẻ cập nhật dạng văn bản và tham gia hội thoại công khai”, đăng nhập bằng Instagram và hỗ trợ bài đăng tối đa 500 ký tự (kèm link, ảnh, video đến 5 phút) ngay từ giai đoạn giới thiệu sản phẩm. citeturn6search5 Giai đoạn 2024–2026, Threads liên tục bổ sung các khả năng mà một mạng xã hội “conversation-first” thường cần ở quy mô lớn: liên thông ActivityPub với fediverse (tùy chọn bật, điều kiện tuổi/tài khoản công khai), cải thiện khám phá nội dung, custom feeds, nhắn tin trực tiếp (DM), công cụ dành cho creator/doanh nghiệp, và các cơ chế “điều khiển thuật toán” như Dear Algo. citeturn19search1turn6search21turn6search9turn6search24turn6search27turn19search0

Về mặt hệ thống, kiến trúc mạng xã hội hiện đại hầu như luôn tiến hóa từ “core CRUD + social graph” sang “event-driven + cache/search + pipeline xếp hạng” vì đặc thù tải đọc rất lớn, độ trễ kỳ vọng thấp, và yêu cầu cá nhân hóa cao. Facebook công bố nhiều tài liệu kinh điển cho lớp hạ tầng này: TAO (data store cho social graph phân tán toàn cầu) citeturn11search0, memcache ở quy mô rất lớn citeturn11search1turn11search9, và Haystack cho lưu trữ ảnh/đối tượng (object storage) phục vụ “long-tail requests” mà CDN không thể gánh hết. citeturn11search2turn11search10 Ở phía X, việc công bố mã nguồn thuật toán gợi ý (cũ và mới) cho thấy kiến trúc feed thường có các lớp: thu hồi ứng viên (candidate retrieval), trộn nguồn (in-network/out-of-network), xếp hạng (ranking), và bộ lọc an toàn (trust & safety models). citeturn10search0turn10search1

**Giả định (vì người dùng chưa cung cấp vùng triển khai, quy mô, ngân sách):**
- Vùng mục tiêu: không xác định; mặc định thiết kế “multi-region capable”, giai đoạn đầu chạy 1 region + CDN toàn cầu, sau đó mở rộng. (Giả định này phù hợp với thực tế các framework kiến trúc cloud khuyến nghị cân bằng reliability/performance/cost.) citeturn12search1  
- Quy mô: MVP 50k–200k MAU; 12 tháng hướng tới 1–5 triệu MAU (tuỳ tăng trưởng).  
- Ngân sách: mục tiêu “đủ tốt để tăng trưởng” (production-grade, nhưng tối ưu chi phí bằng managed services và cache/CDN).  
- Phạm vi pháp lý: không xác định; do đó báo cáo mặc định tuân thủ nguyên tắc GDPR (EU) và COPPA (Mỹ) như baseline tốt cho quyền riêng tư/trẻ em, đồng thời ghi chú các điểm cần luật sư địa phương xác nhận. citeturn13search0turn13search1

## Phạm vi sản phẩm và chân dung người dùng

Một sản phẩm “giống Threads, Facebook, X” thực chất là **ba lớp sản phẩm chồng lên nhau**: (1) “conversation layer” (post/reply/repost/hashtag), (2) “social graph layer” (follow/friend, danh sách, mute/block), và (3) “distribution & discovery layer” (feed, search, trends, gợi ý theo sở thích). Meta mô tả Threads là nơi chia sẻ góc nhìn, tạo hội thoại công khai; đồng thời các cập nhật 2025–2026 nhấn mạnh tính cá nhân hóa và quyền kiểm soát trải nghiệm (ví dụ topics trong bio, follower-only replies, quote posts, Dear Algo). citeturn6search5turn6search1turn6search27

**Personas khuyến nghị (đủ bao phủ cả “public conversation” và “social network”):**  
Persona được xác định theo “mục tiêu chính” và “độ nhạy cảm với abuse/moderation”.

- **Người dùng phổ thông (Reader/Scroller):** tiêu thụ feed, follow vài tài khoản, thỉnh thoảng like/reply. Độ nhạy về trải nghiệm: latency thấp, ít spam, ít nội dung độc hại.  
- **Người tạo nội dung (Creator/Influencer/Thought leader):** đăng bài thường xuyên, quan tâm reach, insight/analytics, kiểm soát trả lời/quote, chống mạo danh. Threads triển khai nhiều tính năng hướng tới nhóm này (drafts, metrics/insights cho creator & business). citeturn6search9  
- **Cộng đồng theo chủ đề (Community member/mod):** cần công cụ hashtag/topic, khám phá, quy tắc cộng đồng, báo cáo vi phạm, kiểm soát bình luận. Threads thử nghiệm “Communities” dựa trên custom feeds/topic tags để kết nối theo sở thích. citeturn6search19  
- **Doanh nghiệp/Brand/CS:** cần profile uy tín, quản trị nhiều người dùng, nhắn tin & chăm sóc khách hàng, social listening cơ bản, chống spam/bot.  
- **Nhà báo/Chính trị/Công chúng (high-risk accounts):** cần bảo vệ tài khoản mạnh, chống quấy rối, cơ chế báo cáo/ẩn/giảm phân phối.  
- **Nhóm “fediverse/interop users” (tùy chọn):** quan tâm tính mở và liên thông ActivityPub (giống bước tiến của Threads vào fediverse). Điều này kéo theo yêu cầu xác thực liên máy chủ, ánh xạ chính sách, và mô hình danh tính phân tán. citeturn19search1turn19search0

**Nguyên tắc chốt phạm vi sản phẩm:**  
Nếu chọn “conversation-first”, bạn ưu tiên tốc độ đăng bài, thread/reply UI, và feed chất lượng. Nếu chọn “friend-first”, bạn ưu tiên quan hệ hai chiều, riêng tư theo nhóm, và các không gian kín. Nếu chọn “hybrid”, bạn phải giải quyết **xung đột mô hình** (follow vs friend, public vs private, ranking vs chronological) bằng: quyền riêng tư theo audience, đa feed (Following/For You/Groups/Lists), và chính sách chống abuse rõ ràng.

## Tính năng cốt lõi và yêu cầu sản phẩm

Phần này mô tả “bộ tính năng tối thiểu để cạnh tranh” và các biến thể thiết kế. Nhiều yêu cầu có thể quan sát ở Threads: bài đăng văn bản kèm media/link, quote posts, follower-only replies, khả năng DM, custom feeds, cơ chế khám phá/chủ đề, và liên thông fediverse (tùy chọn). citeturn6search5turn6search21turn6search24turn19search1turn6search19

### Bảng đặc tả tính năng cốt lõi

| Miền tính năng | Tính năng “phải có” | Lựa chọn thiết kế quan trọng | Ghi chú học từ Threads/Facebook/X |
|---|---|---|---|
| Post | Text, media, link; edit; delete; draft | Post ID dạng snowflake/ULID; edit window vs edit history | Threads công bố giới hạn 500 ký tự lúc ra mắt và media video tới 5 phút. citeturn6search5 |
| Timeline/Feed | Following feed; For You/discovery feed; custom feeds | Fan-out on write/read/hybrid; precompute vs hydrate; ranking pipeline | Facebook mô tả News Feed ranking dựa trên ML để chọn nội dung phù hợp. citeturn10search3 |
| Replies/Threads | Reply, nested thread, quote | Lưu parent/root; giới hạn depth; chống spam reply | Threads bổ sung follower-only replies và quote post controls. citeturn6search1 |
| Likes/Reactions | Like (và có thể mở rộng reactions) | Counter mạnh hay eventual; chống bot | Cần rate limit và phát hiện gian lận; Meta mô tả dùng rate limits như một biện pháp chống bot. citeturn1search13 |
| Repost/Share | Repost (share), Quote | Lưu như “edge” hay “post mới tham chiếu”; quyền cho phép quote/repost | Threads có quote posts và cơ chế repost/quote trong cập nhật. citeturn6search1 |
| DMs | 1-1 và/hoặc nhóm nhỏ | E2EE hay không; fanout real-time WebSocket; anti-spam DM | Threads chính thức giới thiệu messaging/DMs trong app (2025). citeturn6search21 |
| Profile | Bio, avatar, links, topics/tags, pinned | Khả năng tùy biến; index cho search | Threads giới thiệu topics trong bio để cá nhân hóa/khám phá. citeturn6search1 |
| Follow/Friend | Follow một chiều; Friend hai chiều (tuỳ sản phẩm) | Một bảng edge cho follow; một bảng mutual cho friend; private account + follow request | Facebook-like cần friend request; X/Threads thiên follow. |
| Hashtags/Topics | Hashtag, topic tags, theo dõi chủ đề | Chuẩn hóa tokenization; chống spam hashtag; trending | Threads tăng cường topic tags và features khám phá. citeturn6search19turn6search1 |
| Search | Search accounts, posts, hashtags | Search engine (Elastic/OpenSearch) + pipeline index; NRT vs batch | Elasticsearch mô tả near real-time search (thường “within 1 second”). citeturn17search3 |
| Notifications | In-app + push; mention, reply, repost, follow | Fanout theo user; “notification inbox” + push gateway | Threads web/mobile bổ sung tính năng theo dõi feed, notifications, v.v. citeturn6search24 |
| Moderation | Report, block/mute, hide reply; policy engine; appeals | Human-in-the-loop + ML; “remove/reduce/inform”; audit log | Meta mô tả tiếp cận “remove, reduce, inform” và kết hợp AI + human review. citeturn1search3turn1search13 |
| Discovery/Trends | For You, suggested accounts, trending topics | Candidate retrieval + ranking; chống thao túng | X công bố mã thuật toán gợi ý (repo) cho thấy feed discovery là pipeline nhiều tầng. citeturn10search0turn10search1 |
| Verification | Badge/verified accounts | KYC/ID verification vs subscription; tác động trust & abuse | Meta Verified là dịch vụ đăng ký trả phí để có badge và bảo vệ tài khoản. citeturn6news36turn6search7 |
| Analytics | Creator analytics, post insights | Event logging chuẩn; attribution; privacy-safe aggregation | Threads công bố metrics hỗ trợ creators/businesses. citeturn6search9 |

### Gợi ý “cách đóng gói” tính năng để giảm độ phức tạp

Thực tế triển khai cho thấy “tính năng” nên được đóng gói theo **bounded context** thay vì theo màn hình UI:  
- “Identity & Account” (đăng nhập, hồ sơ, setting, privacy)  
- “Social Graph” (follow/friend, block/mute, lists)  
- “Content” (post/media/reply/repost/like)  
- “Distribution” (feeds, ranking, notifications)  
- “Discovery & Search” (search engine, trends, recommendations)  
- “Safety” (moderation policy, spam/bot, abuse)  

Cách chia này giúp bạn **bắt đầu monolith/modular monolith**, rồi tách dần, phù hợp khuyến nghị “Monolith First” vì microservices có “microservice premium” (chi phí vận hành/điều phối cao). citeturn15search0turn15search1

## Yêu cầu phi chức năng và lựa chọn kiến trúc

### Yêu cầu phi chức năng

Một mạng xã hội conversation-first có đường tải điển hình: **đọc feed cực nhiều, ghi post/like/reply nhiều, và bùng nổ theo sự kiện**. Vì vậy, bạn cần đặt mục tiêu theo SLI/SLO, thay vì chỉ “đặt server mạnh hơn”. Google SRE định nghĩa SLO là mục tiêu cho chỉ số mức dịch vụ (SLI) và khuyến nghị dùng error budget để cân bằng độ ổn định và tốc độ ra tính năng. citeturn12search0

Khuyến nghị baseline SLO (đề xuất, cần hiệu chỉnh theo quy mô/địa lý):
- **Feed read latency:** p50 < 150ms, p95 < 400ms (API), p99 < 800ms.  
- **Post write ACK:** p95 < 500ms (không bao gồm “phân phối đến follower” nếu eventual).  
- **Availability:** 99.9% cho read path; 99.5–99.9% cho write path giai đoạn đầu.  
- **Freshness:** bài mới xuất hiện trong Following feed trong 1–10 giây (tùy chiến lược fanout).  
- **Safety:** tỷ lệ spam trong impressions, tỷ lệ report per DAU, SLA xử lý appeal.

Về consistency: hệ thống feed thường chấp nhận **eventual consistency** cho counters (like count), fanout feed, search index; nhưng cần **stronger consistency** cho: tạo bài, kiểm soát quyền riêng tư, block/mute, và trạng thái tài khoản. Đây là cách giảm độ phức tạp và chi phí trong hệ thống phân tán (đặc biệt khi vào multi-region).

### Bảng so sánh lựa chọn kiến trúc cấp cao

| Lựa chọn | Ưu điểm | Nhược điểm | Khi phù hợp |
|---|---|---|---|
| Monolith (modular) | Nhanh ra MVP; đơn giản deploy/test; transaction dễ | Khó scale theo team; “big ball of mud” nếu kỷ luật kém | Giai đoạn 0–6 tháng, team nhỏ; cần tốc độ. “Monolith First” khuyến nghị cho dự án mới. citeturn15search0 |
| Microservices | Scale theo domain/team; tách tải; độc lập deploy | Tăng chi phí vận hành, tracing, data consistency; “microservice premium” | Khi đã có PMF, domain rõ, cần scale team; hiểu rõ trade-offs. citeturn15search1 |
| Event-driven + pub/sub | Tách write/read; dễ async fanout, notifications; audit/event log | Debug khó; đảm bảo idempotency/ordering; cần message infra | Khi feed/notification/recommendation cần pipeline; phù hợp mạng xã hội. Kafka mô tả rõ publish/subscribe, lưu bền vững, xử lý stream. citeturn17search2 |
| CQRS + materialized views | Read tối ưu (feed, notification inbox); giảm tải query phức tạp | Data duplication; consistency eventual; rebuild view tốn | Khi read-heavy và cần latency thấp. Kinh nghiệm Facebook (cache/memcache/TAO) phản ánh hướng này. citeturn11search1turn11search0 |

### Real-time, CDN và edge computing

- **Real-time (DMs, notifications, typing, live counters):** WebSocket cung cấp kênh full-duplex trên một kết nối TCP, giảm nhu cầu polling kiểu HTTP. citeturn12search2  
- **HTTP/3/QUIC:** HTTP/3 chạy trên QUIC và có các đặc tính như multiplexing, per-stream flow control, thiết lập kết nối trễ thấp—hữu ích cho mobile và mạng không ổn định. citeturn12search3  
- **CDN/Edge caching:** CloudFront có thể phục vụ nhiều object từ edge locations gần người dùng hơn, giảm tải origin và giảm latency; đây là mẫu quan trọng cho ảnh/video và cả HTML/API cacheable. citeturn18search1  
- **Edge compute:** Lambda@Edge cho phép chạy code tùy biến nội dung CloudFront deliver (Node/Python) và tự động replicate toàn cầu. citeturn18search2 Cloudflare Workers cũng là mô hình chạy JavaScript ở edge. citeturn18search3

## Mô hình dữ liệu và chiến lược tạo feed

### ER diagram tham khảo

Sơ đồ dưới đây đề xuất mô hình dữ liệu đủ để triển khai follow/friend, post/thread/repost/like, DM, notification, hashtag, và feed materialization. (Đây là thiết kế tham khảo; bạn sẽ tinh chỉnh theo database và chiến lược fanout.)

```mermaid
erDiagram
  USERS ||--|| PROFILES : has
  USERS ||--o{ POSTS : creates
  USERS ||--o{ FOLLOWS : follows
  USERS ||--o{ LIKES : likes
  USERS ||--o{ REPOSTS : reposts
  POSTS ||--o{ POSTS : replies_to
  POSTS ||--o{ POST_HASHTAGS : tagged_with
  HASHTAGS ||--o{ POST_HASHTAGS : maps
  USERS ||--o{ NOTIFICATIONS : receives
  USERS ||--o{ FEED_ITEMS : owns
  CONVERSATIONS ||--o{ CONVERSATION_MEMBERS : includes
  USERS ||--o{ CONVERSATION_MEMBERS : joins
  CONVERSATIONS ||--o{ MESSAGES : has
  USERS ||--o{ MESSAGES : sends

  USERS {
    bigint user_id PK
    varchar handle
    varchar email
    timestamptz created_at
    smallint status
  }

  PROFILES {
    bigint user_id PK,FK
    varchar display_name
    text bio
    varchar avatar_url
    boolean is_private
    jsonb topics
  }

  POSTS {
    bigint post_id PK
    bigint author_id FK
    bigint reply_to_post_id FK
    bigint root_post_id
    text content
    timestamptz created_at
    timestamptz edited_at
    smallint visibility
  }

  FOLLOWS {
    bigint follower_id FK
    bigint followee_id FK
    timestamptz created_at
    PK "follower_id,followee_id"
  }

  LIKES {
    bigint user_id FK
    bigint post_id FK
    timestamptz created_at
    PK "user_id,post_id"
  }

  REPOSTS {
    bigint user_id FK
    bigint post_id FK
    boolean is_quote
    text quote_text
    timestamptz created_at
    PK "user_id,post_id,is_quote"
  }

  HASHTAGS {
    bigint hashtag_id PK
    varchar tag_text
    bigint usage_count
  }

  POST_HASHTAGS {
    bigint post_id FK
    bigint hashtag_id FK
    PK "post_id,hashtag_id"
  }

  FEED_ITEMS {
    bigint owner_id FK
    bigint post_id FK
    timestamptz ranked_at
    double score
    PK "owner_id,post_id"
  }

  NOTIFICATIONS {
    bigint notif_id PK
    bigint recipient_id FK
    varchar type
    jsonb payload
    timestamptz created_at
    timestamptz read_at
  }

  CONVERSATIONS {
    bigint convo_id PK
    smallint type
    timestamptz created_at
  }

  CONVERSATION_MEMBERS {
    bigint convo_id FK
    bigint user_id FK
    timestamptz joined_at
    PK "convo_id,user_id"
  }

  MESSAGES {
    bigint msg_id PK
    bigint convo_id FK
    bigint sender_id FK
    text content
    timestamptz created_at
  }
```

### Sample schema gợi ý

Nếu dùng RDBMS (PostgreSQL), bạn có thể bắt đầu với transaction rõ ràng cho “write path”. PostgreSQL duy trì nhất quán bằng mô hình MVCC (mỗi statement thấy một “snapshot”), giúp concurrency tốt. citeturn17search28

Ví dụ DDL rút gọn (mang tính minh họa):

```sql
CREATE TABLE users (
  user_id      BIGINT PRIMARY KEY,
  handle       VARCHAR(32) UNIQUE NOT NULL,
  email        VARCHAR(255) UNIQUE,
  status       SMALLINT NOT NULL DEFAULT 1,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE posts (
  post_id          BIGINT PRIMARY KEY,
  author_id        BIGINT NOT NULL REFERENCES users(user_id),
  reply_to_post_id BIGINT NULL REFERENCES posts(post_id),
  root_post_id     BIGINT NULL,
  content          TEXT NOT NULL,
  visibility       SMALLINT NOT NULL DEFAULT 0,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  edited_at        TIMESTAMPTZ NULL
);

CREATE TABLE follows (
  follower_id BIGINT NOT NULL REFERENCES users(user_id),
  followee_id BIGINT NOT NULL REFERENCES users(user_id),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (follower_id, followee_id)
);

CREATE TABLE feed_items (
  owner_id   BIGINT NOT NULL REFERENCES users(user_id),
  post_id    BIGINT NOT NULL REFERENCES posts(post_id),
  score      DOUBLE PRECISION NOT NULL,
  ranked_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (owner_id, post_id)
);
```

### Chiến lược tạo feed và ranking

**Ba chiến lược nền tảng:**

1) **Fan-out on write (push model):** khi một user đăng bài, hệ thống đẩy “feed item” vào inbox/timeline của follower. Ưu: read nhanh; nhược: write amplification (đặc biệt “celebrity problem”).  
2) **Fan-out on read (pull model):** khi user mở feed, hệ thống truy vấn bài của các followee rồi merge/sort. Ưu: write rẻ; nhược: read nặng và khó đạt latency thấp.  
3) **Hybrid:** fanout-on-write cho đa số tài khoản, fanout-on-read hoặc “selective fanout” cho tài khoản siêu lớn; kết hợp cache và precompute.

Các hệ thống lớn thường chọn hybrid. Dấu hiệu: bài nói chuyện “Timelines at Scale” của Twitter mô tả thách thức fanout và tài khoản follower lớn (trong các tài liệu công khai về timeline). citeturn11search19 Ở Meta, TAO và memcache scaling cho thấy họ tối ưu đọc cực mạnh với cache/layer riêng cho social graph. citeturn11search0turn11search1

**Ranking/personalization:**  
Facebook mô tả News Feed ranking như bài toán ML ở quy mô hàng tỷ người, nhằm tránh feed “ngập nội dung không liên quan” và dự đoán mức độ phù hợp. citeturn10search3 Với X, các repo thuật toán gợi ý cho thấy For You feed thường trộn nội dung “in-network” (từ follow) và “out-of-network” (khám phá) rồi xếp hạng bằng model. citeturn10search0turn10search1

**Nhóm tín hiệu (signals) nên cân nhắc (privacy-aware):**
- Affinity: mức tương tác giữa viewer và author (reply, DM, xem profile, dwell time).  
- Content features: chủ đề/hashtag, embeddings, media type, độ mới (recency).  
- Graph features: follow edges, mutuals, community membership.  
- Safety features: spam score, toxicity score, reputation, user blocks.  
- Constraints: diversity, freshness, dedup, “don’t break the thread”.

### Mermaid flowchart cho feed generation (hybrid)

Ví dụ luồng kết hợp “fanout + ranking + cache + search index”:

```mermaid
flowchart TD
  A[User tạo Post] --> B[Post Service ghi DB]
  B --> C[Emit Event: PostCreated]
  C --> D[(Kafka/PubSub Topic)]
  D --> E[Fanout Worker]
  E --> F{Author là celebrity?}
  F -->|Không| G[Inbox Fanout: ghi feed_items cho followers]
  F -->|Có| H[Chỉ ghi author timeline + cache key]
  G --> I[Notification Worker]
  H --> I
  D --> J[Index Worker -> Search Engine]
  D --> K[Feature/Signal Logger]

  L[User mở Home Feed] --> M[Feed API]
  M --> N{Cache hit?}
  N -->|Có| O[Trả feed từ Redis/Cache]
  N -->|Không| P[Hydrate: lấy feed_items + join posts/authors]
  P --> Q[Ranking/Mixer]
  Q --> R[Write-through cache]
  R --> O
```

Luồng này phản ánh tư duy event-driven để tách các tác vụ: fanout/notification/indexing, phù hợp khuyến nghị “publish-subscribe + lưu bền vững + xử lý stream” mà Kafka mô tả. citeturn17search2

## Lựa chọn công nghệ và thiết kế API/Frontend

### Backend tech stack: lựa chọn và trade-offs

Không có “stack chuẩn” cho mọi quy mô; nhưng bạn có thể chọn theo các trục: (1) social graph & transactional writes, (2) feed read optimization, (3) search & discovery, (4) streaming/events, (5) ML/ranking.

**Bảng so sánh nhanh (định tính) cho các khối chính:**

| Khối | Lựa chọn | Ưu điểm | Nhược điểm | Khi phù hợp |
|---|---|---|---|---|
| Transactional DB | PostgreSQL | SQL mạnh, transaction, MVCC giúp concurrency/snapshot. citeturn17search28 | Scale ngang phức tạp (sharding); viết nhiều bảng quan hệ có thể nóng | MVP → giai đoạn tăng trưởng vừa |
| Cache | Redis | Phổ biến cho cache/queues/leaderboards; có doc & pattern phong phú. citeturn17search1turn17search17 | Độ bền dữ liệu phụ thuộc cấu hình; dễ “cache stampede” nếu sai | Feed cache, session, rate-limit, counters |
| Event bus | Kafka | Publish/subscribe, lưu bền vững, xử lý stream; hợp event-driven. citeturn17search2 | Vận hành phức tạp; cost cao hơn ở giai đoạn sớm | Fanout, notifications, analytics events |
| Search | Elasticsearch/OpenSearch | Near real-time search, doc searchable trong ~1s theo mô tả Elastic. citeturn17search3 | Cần tuning, cost index/storage; consistency eventual | Search posts/users/hashtags, trending queries |
| Object storage + CDN | S3-compatible + CloudFront | CDN giảm tải origin và giảm latency nhờ edge caching. citeturn18search1 | Egress cost; invalidation; cache key phức tạp | Ảnh/video, static assets, previews |
| Edge compute | Lambda@Edge / Workers | Chạy code gần user, tùy biến response; Lambda@Edge tích hợp CloudFront. citeturn18search2turn18search3 | Hạn chế runtime/quan sát; debugging khó | Auth at edge, A/B, lightweight rewrites |

**ML infra (khi vào giai đoạn 6–12 tháng):**  
- Offline training pipeline (Spark/Ray), model registry, feature store, and online inference service.  
- Bạn có thể bắt đầu bằng heuristic ranking → logistic regression → DNN/transformer. Facebook nhấn mạnh News Feed ranking được “powered by machine learning”, với thách thức thiết kế hệ thống cá nhân hóa ở quy mô lớn. citeturn10search3  
- Nếu muốn “mở” như fediverse/ActivityPub, cần thêm gateway & pipeline mapping hoạt động (activity) sang nội bộ. citeturn19search0turn19search1

### Thiết kế API: REST vs GraphQL và chuẩn hóa

- **REST + OpenAPI:** OpenAPI định nghĩa mô tả giao diện HTTP API độc lập ngôn ngữ, giúp tooling và hợp đồng API rõ ràng. citeturn16search5  
- **GraphQL:** Spec mô tả GraphQL như query language và execution engine cho client-server, xuất phát từ Facebook (2012) và là chuẩn mở. citeturn16search2  
- Thực tế mạng xã hội thường dùng **hybrid**: REST cho write operations (POST/DELETE), GraphQL cho read/hydration (feed/profile), hoặc “BFF layer” gói nhiều dịch vụ.

**Rate limits & lỗi tiêu chuẩn:** HTTP 429 “Too Many Requests” được chuẩn hóa trong RFC 6585; response có thể kèm Retry-After. citeturn16search4turn16search0 Điều này rất phù hợp cho chống abuse (spam đăng bài, brute-force login, quét search).

### Frontend: Web, mobile native, PWA

- **Mobile native (iOS/Android):** tối ưu push notifications, camera/upload, hiệu năng scroll feed, offline cache.  
- **Web app:** cần SEO (public profile/post), dễ chia sẻ link, embed. Threads rất chú trọng web experience (custom feeds, liked/saved posts, sharing) và chuyển domain Threads.net → Threads.com để dễ truy cập. citeturn6search24  
- **PWA:** Service Workers là nền tảng cho offline/background operation; MDN mô tả service worker kiểm soát trang và cache resources để hoạt động offline. citeturn16search7turn16search3  
Khuyến nghị thực tế: MVP nên ưu tiên **mobile + web tối giản**; PWA là tùy chọn nếu team nhỏ nhưng muốn “có app-like experience” nhanh.

## Bảo mật, quyền riêng tư, kiểm duyệt, vận hành, chi phí và lộ trình

### Bảo mật và chống abuse (security-by-design)

**Baseline security controls** nên tham chiếu OWASP Top 10 (tài liệu nâng cao nhận thức rủi ro web) citeturn14search0 và ASVS (khung yêu cầu kiểm thử/đảm bảo an ninh ứng dụng). citeturn14search5 Các nhóm kiểm soát quan trọng cho mạng xã hội:

- **Identity & session:** MFA/Passkeys; chống credential stuffing; device/session management. NIST SP 800-63-4 mô tả hướng dẫn về identity proofing, authentication và federation. citeturn14search30  
- **Transport security:** TLS 1.3 (RFC 8446) để chống nghe lén/sửa đổi/gia mạo. citeturn14search3  
- **API abuse prevention:** rate limiting (429), WAF rules, bot detection, signed URLs cho media. citeturn16search4turn16search0  
- **Graph abuse:** follow spam, like spam, reply spam; cần scoring + hạn chế hành vi. Meta mô tả họ dùng rate limits như “speed limits” để hạn chế bot thực hiện nhiều hành động nhanh. citeturn1search13  
- **DM abuse:** anti-spam DM, message requests, hạn chế gửi hàng loạt; (nếu E2EE) cần cơ chế báo cáo phù hợp (client-side signals).  
- **Dữ liệu nhạy cảm:** mã hóa at rest (KMS), phân quyền nội bộ, audit logs, tách môi trường.

### Quyền riêng tư và tuân thủ pháp lý (GDPR, COPPA)

Vì vùng triển khai chưa xác định, báo cáo đề xuất coi GDPR/COPPA như “baseline tốt”:

- **GDPR:** Regulation (EU) 2016/679 đặt nguyên tắc xử lý dữ liệu cá nhân và quyền của chủ thể dữ liệu. citeturn13search0 Thực tế triển khai nên bám các nguyên tắc như lawfulness/fairness/transparency, data minimization, purpose limitation… (được mô tả tại Điều 5). citeturn13search2turn13search0  
- **COPPA:** 16 CFR Part 312 áp dụng cho thu thập/sử dụng/tiết lộ thông tin cá nhân từ trẻ em dưới 13 tuổi. citeturn13search1 FAQ của FTC nêu rõ nghĩa vụ: privacy policy, notice, verifiable parental consent (trừ ngoại lệ), quyền truy cập/xóa, bảo mật, retention tối thiểu… citeturn13search3

**Hệ quả thiết kế rất cụ thể:**
- Data retention policy theo loại dữ liệu (posts, logs, IP, device).  
- Right to delete/export: cần pipeline “delete by user_id” xuyên qua DB, search index, cache, object storage.  
- Age gating: nếu có nguy cơ under-13, cần flows xin consent (COPPA) hoặc chặn/giới hạn; đồng thời tránh thu thập quá mức.

### Kiểm duyệt nội dung và “governance”

Bạn nên thiết kế “moderation stack” như một sản phẩm độc lập gồm:
- **Policy engine:** taxonomy vi phạm, quyết định action (remove, reduce distribution, label, lock account). Meta mô tả chiến lược “remove, reduce, inform” và cơ chế enforcement kết hợp AI + human review. citeturn1search3turn1search13  
- **Detection:** ML classifiers (spam/toxicity/CSAM), matching (hashing), hành vi (velocity, graph anomalies).  
- **User reporting & appeals:** workflow có SLA, audit trail.  
- **Transparency:** báo cáo định kỳ (nội bộ và/hoặc công khai tuỳ chiến lược).

Nếu bạn định hỗ trợ **ActivityPub/fediverse**, độ khó tăng vì liên thông xuyên máy chủ: Threads cho phép người dùng (18+, public profile) bật chia sẻ sang ActivityPub servers; người ở server khác có thể follow/like/reply/repost. citeturn19search1turn19search0 Điều này đòi hỏi:
- Mapping identity & activity;  
- Xử lý khác biệt chính sách giữa “instance”;  
- Chữ ký/đảm bảo tính xác thực trong federation (không chỉ “một DB nội bộ”).

### Vận hành: CI/CD, quan sát hệ thống, monitoring

Khung kiến trúc cloud nên cân bằng theo các “pillars” như AWS Well-Architected: operational excellence, security, reliability, performance efficiency, cost optimization, sustainability. citeturn12search1

- **Deploy:** Kubernetes là lựa chọn phổ biến; readiness/liveness/startup probes giúp kubelet biết khi nào restart/route traffic. citeturn15search3  
- **Observability:** OpenTelemetry cung cấp spec và tooling vendor-neutral cho telemetry. citeturn15search6turn15search2  
- **SRE practices:** đặt SLO, tracking error budgets theo Google SRE. citeturn12search0

### Bảng trade-off chi phí và kế hoạch scale (định tính + điểm tập trung)

| Tầng quy mô | Kiến trúc khuyến nghị | Cost drivers chính | Rủi ro chính | Cách “mua” hiệu năng rẻ |
|---|---|---|---|---|
| MVP (≤200k MAU) | Modular monolith + Redis + managed Postgres + search nhỏ | Search cluster, CDN egress, push notifications | over-engineering microservices; thiếu moderation | Cache feed, giảm join nặng; object storage+CDN cho media. CloudFront caching giảm load origin/latency. citeturn18search1 |
| Growth (200k–2M MAU) | Tách services: Content, Graph, Feed, Notif; Kafka/PubSub | Kafka vận hành; write amplification fanout; search index | celebrity problem; spam tăng | Hybrid fanout; batch + stream indexing. Kafka phù hợp pub/sub + lưu bền vững. citeturn17search2 |
| Scale (≥2M MAU) | Multi-region active-active một phần; edge compute; ranking ML | Multi-region replication; data egress; ML inference | consistency/pháp lý; incident blast radius | Edge compute cho auth/headers; precompute ranking; cache hierarchy. Lambda@Edge cho logic gần user. citeturn18search2 |

### MVP và roadmap 3–6–12 tháng (milestones và vai trò team)

**MVP (phải demo được product loop “đọc–đăng–tương tác–theo dõi”):**
- Đăng ký/đăng nhập; profile cơ bản  
- Follow model (một chiều), private account + follow request (tuỳ)  
- Post (text + link), reply, like, repost/quote  
- Following feed (chronological hoặc simple scoring) + cache  
- Search accounts + hashtag tối giản (có thể chỉ accounts ở MVP)  
- Notifications in-app (reply/like/follow)  
- Moderation tối thiểu: report, block/mute, rate limits (429) citeturn16search4turn16search0  
- Observability tối thiểu: logging, metrics, tracing (OpenTelemetry SDK + collector) citeturn15search6turn15search2

**Roadmap 3 tháng (PMF-ready alpha/beta):**
- Feed service v1: hydration tối ưu, cache, pagination ổn định  
- Media upload + CDN (ảnh/video)  
- Search posts/hashtags với Elasticsearch/OpenSearch (NRT) citeturn17search3  
- Anti-spam v1 (velocity limits, device fingerprints, basic ML)  
- CI/CD: rolling updates, readiness/liveness probes chuẩn citeturn15search3  
- Team tối thiểu: 1 PM, 1 designer, 3 backend, 2 mobile, 1 web, 1 SRE/DevOps (part-time), 1 data/ML (part-time), 1 trust&safety (ops)

**Roadmap 6 tháng (public launch + tăng trưởng):**
- Hybrid feed: thêm For You/discovery đơn giản (heuristic)  
- Notifications push, realtime channel (WebSocket) cho DM/notifications citeturn12search2  
- Creator tools & analytics v1 (post insights, follower growth)  
- Moderation v2: policy engine, queue review, appeals SLA; transparency metrics  
- Split services theo domain nếu monolith đạt “ngưỡng đau” (theo trade-offs microservices) citeturn15search1turn15search0

**Roadmap 12 tháng (scale + differentiation):**
- Ranking ML v1 (retrieval + ranker), feature store (online/offline)  
- Trending/topics + communities (tương tự hướng Threads “Communities”/topic tags) citeturn6search19  
- Verification/anti-impersonation (có thể subscription kiểu Meta Verified hoặc enterprise verification) citeturn6news36turn6search7  
- Multi-region DR/HA; edge caching/edge compute cho login & media routing citeturn18search1turn18search2  
- (Tuỳ chọn) Fediverse/ActivityPub gateway nếu muốn “open social”: tham chiếu ActivityPub W3C và kinh nghiệm Threads federation. citeturn19search0turn19search1

**Gợi ý vai trò mở rộng khi scale:**
- Data engineer + ML engineer + ranking engineer (2–4 người)  
- Trust & Safety engineering + policy ops + moderation tooling (3–6 người)  
- Infra/SRE (2–4 người)  
- Security engineer (1–2 người)  
- Legal/privacy (tư vấn) vì GDPR/COPPA yêu cầu quy trình và tài liệu chuẩn. citeturn13search0turn13search1turn13search3