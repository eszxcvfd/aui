# Web App Specific Requirements

### Project-Type Overview

aui là một **Web App thuần browser-first** — không có mobile native app trong MVP.

- Target users (tech, product, startup professionals) dùng desktop nhiều; web đủ cho MVP validation
- Giảm complexity và chi phí; mobile app là Growth phase (Phase 2)
- Web responsive đáp ứng mobile browsing trong giai đoạn đầu

**Stack approach:** SPA (Single Page Application) với Server-Side Rendering cho public pages; responsive mobile web.

### Technical Architecture Considerations

**Authentication Model:**

- Email + password là primary (tách biệt khỏi existing social identity)
- Google OAuth là secondary option (giảm friction đăng ký)
- JWT-based session; refresh token với sliding window
- Không có social login via Facebook/TikTok (mâu thuẫn với positioning)

**Feed Architecture:**

- **Following feed:** Server-side fanout — khi user A post, push vào inbox của followers; p95 delivery ≤10s
- **Topic feed:** Pull-model — query posts by topic tag; không cần real-time ngặt nghèo
- **No recommendation engine trong MVP** — chronological is the algorithm
- **Pagination:** Cursor-based (để hỗ trợ chronological feed ổn định)

**Content Model:**

- Post: text (markdown-lite: bold, italic, link, code block); max ~5.000 ký tự
- Reply: nested thread; hiển thị depth rõ ràng; max 3 levels deep trong MVP
- Like: single reaction (đơn giản)
- Topic tag: free-form, auto-suggest từ existing tags; max 3 tags/post

**Real-time Requirements (MVP):**

- Notification: WebSocket hoặc Server-Sent Events cho in-app notifications
- Post/reply delivery to feed: eventual consistency là ok (được phép lag < 30s)
- Typing indicators: **không cần** (không có DM trong MVP)

**Search & Discovery:**

- Full-text search cho posts: PostgreSQL full-text search là đủ cho MVP
- User search: by username/display name
- Topic browsing: dedicated topic page với paginated post list

### Frontend Considerations

**Rendering Strategy:**

- Public post pages: SSR (Next.js) → SEO-indexable; mỗi bài có unique shareable URL
- Logged-in feed: Client-side rendering → fast navigation
- Mobile responsive: breakpoint tại 768px; full feature trên mobile web

**Performance Targets:**

- First Contentful Paint (FCP) < 1.5s trên 4G Vietnamese mobile
- Largest Contentful Paint (LCP) < 2.5s
- Core Web Vitals Green Zone cho SEO benefit

**Accessibility:**

- WCAG 2.1 AA cho MVP (keyboard navigation, screen reader basic support)
- Tiếng Việt: Unicode full support, proper font rendering

### Implementation Considerations

**Hosting & Infrastructure:**

- Cloud-native; single region Singapore cho latency tối VN users
- Database: PostgreSQL (social graph, posts, users); Redis (feed cache, sessions)
- CDN cho static assets
- Object storage (S3-compatible) sẵn sàng cho media Phase 2 dù MVP chưa có media upload

**Security:**

- HTTPS everywhere; HSTS; CSRF protection
- Rate limiting: post creation (10/giờ), reply (30/giờ), follow (50/ngày)
- Content moderation: basic profanity filter + report system; human review queue

**Scalability Design (MVP → Growth path):**

- Database: read replicas từ ngày 1 (tách read/write)
- Application: stateless → horizontal scaling dễ dàng
- Async job queue (BullMQ hoặc Celery) cho: notification delivery, email, topic feed population
- Thiết kế chịu 500 concurrent active users ở MVP; scale đến 10.000 mà không cần rewrite

---
