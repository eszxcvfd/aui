# Project Scoping & Phased Development

### MVP Strategy & Philosophy

**MVP Approach:** *Experience MVP* — mục tiêu không phải launch sớm nhất, mà **tạo ra đúng cảm giác** mà aui muốn mang lại ngay từ ngày đầu. Nếu core loop (viết → nhận phản hồi sâu → kết nối) không hoạt động, không có gì để scale.

**Nguyên tắc scope:**

- Nếu một feature không trực tiếp hỗ trợ ít nhất một trong 5 journeys đã map → defer
- Nếu một feature có thể làm thủ công ban đầu → làm thủ công trước
- Nếu một feature tốn >2 tuần dev một mình → chia nhỏ hoặc defer

**Resource Requirements (MVP team):**

- 1 full-stack developer (hoặc 1 FE + 1 BE)
- 1 designer (part-time hoặc founder)
- 1 community manager (seed users đầu tiên)
- Timeline: 8–12 tuần build → soft launch

### MVP Feature Set (Phase 1)

**Core User Journeys được hỗ trợ:**

- ✅ Journey 1: Depth Seeker — Success Path (full support)
- ✅ Journey 2: Depth Seeker — Recovery/Edge Case (partial: topic promotion logic đơn giản)
- ✅ Journey 3: Community Builder (full support)
- ✅ Journey 4: Signal Seeker / Power Reader (full support)
- ⚠️ Journey 5: Moderator (basic: manual moderation dashboard đủ ở Month 1)

**Must-Have Capabilities:**

| Capability | Justified by Journey | Có thể defer? |
| --- | --- | --- |
| Auth (email + Google OAuth) | Tất cả journeys | ❌ Không |
| Long-form post (text + markdown-lite) | Journey 1, 3 | ❌ Không |
| Reply chain (nested, depth ≤3) | Journey 1, 2 | ❌ Không — core differentiator |
| Follow / Unfollow | Tất cả journeys | ❌ Không |
| Following feed (chronological) | Journey 1, 4 | ❌ Không — core differentiator |
| Topic tag + Topic feed | Journey 2, 4 | ❌ Không — discovery backbone |
| In-app notifications | Journey 1, 3 | ❌ Không — retention mechanism |
| Profile page + public post URL | Journey 3 | ❌ Không — shareable content |
| Like (single) | Journey 1, 4 | ✅ Effort thấp, giữ lại |
| Report post | Journey 5 | ❌ Không — cần ngay cả ở MVP nhỏ |
| Basic moderator queue | Journey 5 | ✅ Spreadsheet + manual review đủ Month 1 |

**Intentionally excluded from MVP:** DM/messaging, video/audio, paid features, creator analytics, mobile native app, advanced notification settings.

*Chi tiết features theo journey mapping: xem mục MVP Feature Set phía trên.*

### Risk Mitigation Strategy

**Technical Risks:**

| Risk | Mitigation |
| --- | --- |
| Feed fanout chậm khi user nhiều follower | Async fanout; cap MVP logic; chấp nhận delay <30s |
| Full-text search performance | PostgreSQL FTS đủ <100k posts; migrate Elasticsearch khi cần |
| Real-time notification bottleneck | Server-Sent Events (simpler WSS) cho MVP |

**Market Risks:**

| Risk | Mitigation |
| --- | --- |
| Cold start: không đủ content hấp dẫn user mới | Seeded launch: 50–100 invited creators viết trước khi public |
| Wrong niche: target không phải tech/product community | Gate 1 validation sớm; <100 active users sau 6 tuần → revisit positioning |
| Competitor copy model | Defensibility đến từ community, không phải feature |

**Resource Risks:**

| Risk | Mitigation |
| --- | --- |
| Chỉ có 1 developer | Cut scope: remove topic promotion logic; moderator là manual |
| Runway cạn trước PMF | Minimal burn (no paid ads, no large team); target PMF trong <$10k spend |

---
