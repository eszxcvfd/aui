# Non-Functional Requirements

### Performance

- **NFR01:** Following Feed load time p95 < 400ms cho user có ≤500 follows
- **NFR02:** Post/reply write acknowledgment p95 < 500ms
- **NFR03:** Bài đăng mới xuất hiện trong Following Feed của followers trong ≤30 giây (eventual consistency)
- **NFR04:** Trang public post (SSR) Time to First Byte (TTFB) < 600ms
- **NFR05:** First Contentful Paint (FCP) < 1.5s trên kết nối 4G Vietnamese mobile
- **NFR06:** Largest Contentful Paint (LCP) < 2.5s — Core Web Vitals Green Zone
- **NFR07:** Search results xuất hiện trong < 1s cho queries phổ biến

### Security

- **NFR08:** Tất cả data truyền qua HTTPS; HSTS enforced với min-age 1 năm
- **NFR09:** Password hash bằng bcrypt (cost factor ≥12); không bao giờ lưu plaintext
- **NFR10:** JWT access token expire sau 15 phút; refresh token expire sau 30 ngày với rotation
- **NFR11:** Rate limiting: post creation ≤10/h, reply ≤30/h, follow ≤50/ngày, login attempts ≤10/h per IP
- **NFR12:** Input sanitization chống XSS áp dụng cho tất cả user-generated content trước khi render
- **NFR13:** CSRF protection áp dụng cho tất cả state-changing endpoints
- **NFR14:** Moderator và Admin actions được log với timestamp, actor ID, và action detail

### Scalability

- **NFR15:** Kiến trúc hỗ trợ 500 concurrent active users ở MVP không có performance degradation
- **NFR16:** System có thể scale horizontal đến 10.000 concurrent users không cần rewrite kiến trúc
- **NFR17:** Database schema hỗ trợ 1 triệu posts và 100.000 users không cần migration phức tạp
- **NFR18:** Feed fanout không bị bottleneck khi user có ≤5.000 followers (async queue acceptable)

### Reliability

- **NFR19:** Uptime SLA: 99.5% cho read path trong MVP; 99.9% target ở Growth phase
- **NFR20:** Planned downtime (deployments) ≤15 phút/tuần; zero-downtime deployments là target ở Growth phase
- **NFR21:** Daily automated backup; point-in-time recovery giữ lại 7 ngày
- **NFR22:** Report vi phạm xử lý trong <24h ở giai đoạn đầu; <4h ở tháng 6

### Accessibility

- **NFR23:** Giao diện tuân thủ WCAG 2.1 Level AA cho MVP
- **NFR24:** Tất cả chức năng cốt lõi (đọc, viết, reply, follow) có thể thực hiện bằng keyboard-only
- **NFR25:** Hỗ trợ tiếng Việt đầy đủ: Unicode normalization, font rendering, input method compatibility

### Privacy

- **NFR26:** User có thể export toàn bộ dữ liệu của mình trong vòng 48h kể từ yêu cầu
- **NFR27:** User có thể xóa tài khoản và toàn bộ dữ liệu cá nhân trong vòng 30 ngày
- **NFR28:** Dữ liệu analytics không bao gồm PII; IP address được anonymized trước khi lưu
