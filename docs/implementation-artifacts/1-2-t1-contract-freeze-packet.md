# Story 1.2 Schema Contract Freeze Packet (bd-3kl.1.2 -> bd-3kl.1.5)

Date: 2026-03-06
Story: `docs/implementation-artifacts/1-2-database-schema-initial-migration.md`
Parent Bead: `bd-3kl.1`

## Scope
This packet freezes the remaining T1 contract artifacts required before schema implementation:
- `bd-3kl.1.2` enum catalog + lifecycle semantics
- `bd-3kl.1.3` soft-delete inclusion/exclusion matrix
- `bd-3kl.1.4` FR/NFR to model responsibility map
- `bd-3kl.1.5` FR33 block-user decision record

## 1) Enum Catalog & Lifecycle Semantics (`bd-3kl.1.2`)

| Enum | Values (SCREAMING_SNAKE_CASE) | Lifecycle / Semantic Notes | Primary Consumers |
|---|---|---|---|
| `UserRole` | `USER`, `MODERATOR`, `ADMIN` | Role escalation/revocation is admin-driven (`FR39`) and action-layer RBAC validates hierarchy at runtime. | `User` |
| `NotificationType` | `REPLY`, `FOLLOW`, `LIKE` | Mirrors in-app notification categories required by `FR27-FR30`. Additional types can be additive later. | `Notification` |
| `ReportStatus` | `PENDING`, `IN_REVIEW`, `RESOLVED`, `DISMISSED` | Moderation queue starts at `PENDING`; transitions are moderator-driven (`FR34-FR36`). | `Report` |
| `AppealStatus` | `PENDING`, `APPROVED`, `REJECTED` | Appeals originate as `PENDING`; terminal states support `FR38` auditability. | `Appeal` |
| `ReportReason` | `SPAM`, `HARASSMENT`, `HATE_SPEECH`, `MISINFORMATION`, `NSFW`, `SELF_HARM`, `OTHER` | Structured reasons for moderation analytics and policy handling (`FR32`, `NFR14`). | `Report` |

## 2) Soft-Delete Policy Matrix (`bd-3kl.1.3`)

| Model | `deletedAt` Required? | Basis |
|---|---|---|
| `User` | Yes | Story AC1 + AGENTS soft-delete contract |
| `Account` | No | Story AC1 explicit exclusion |
| `Session` | No | Story AC1 explicit exclusion |
| `Post` | Yes | Story AC1 + FR08-FR11 |
| `Reply` | Yes | Story AC1 + FR12-FR13 |
| `Follow` | Yes | Story AC1 + FR22-FR25 |
| `Like` | Yes | Story AC1 + FR14 |
| `Tag` | Yes | Story AC1 list includes Tag in schema contract |
| `PostTag` | Yes | Story AC1 list includes PostTag in schema contract |
| `FeedItem` | Yes | Story AC1 + feed fanout architecture |
| `Notification` | Yes | Story AC1 + FR27-FR31 |
| `Report` | Yes | Story AC1 + FR32-FR36 |
| `ModerationLog` | No | Story AC1 explicit exclusion; immutable audit log |
| `Appeal` | Yes | Story AC1 + FR38 |
| `Block` (decision from T1.5) | Yes | FR33 safety requirement + consistency with user-generated relationship entities |

## 3) FR/NFR -> Model Responsibility Map (`bd-3kl.1.4`)

| Requirement Scope | Primary Models | Notes |
|---|---|---|
| FR02-FR07, FR39, FR41, FR43 | `User`, `Account`, `Session` | Identity, auth linkage, role/suspension foundations |
| FR08-FR15 | `Post`, `Reply`, `Like`, `Tag`, `PostTag` | Core content, threading, interaction |
| FR16-FR21 | `FeedItem`, `Post`, `Follow`, `Tag`, `PostTag` | Chronological following feed + topic/discovery foundations |
| FR22-FR26 | `Follow`, `User` | Social graph edges and profile graph exposure |
| FR27-FR31 | `Notification` | In-app notification event storage and read lifecycle |
| FR32-FR38 | `Report`, `ModerationLog`, `Appeal`, `Block` | Trust/safety workflow + audit + user isolation |
| FR42 | (action-layer + Redis ratelimit), schema support from `User`/content models | No dedicated rate-limit table required in Story 1.2 |
| NFR01-NFR07, NFR17-NFR18 | `FeedItem`, `Notification`, edge/join models | Achieved via index/constraint design in T6 |
| NFR14 | `ModerationLog`, `Report`, `Appeal` | Action traceability and moderation evidence |
| NFR26-NFR27 | soft-delete-capable user/content models | Enables delayed hard-delete and export/delete workflows |

## 4) FR33 Decision Gate (`bd-3kl.1.5`)

### Decision
Include a `Block` model in Story 1.2 schema now (not deferred).

### Rationale
1. FR33 is a core safety requirement, not optional backlog hygiene.
2. Adding block relations later would cause avoidable migration churn in user/feed/content logic.
3. Early modeling reduces risk of policy bypass in downstream implementations.

### Contract for Downstream Tasks
1. `Block` uses directional relationship semantics (`blockerId`, `blockeeId`) with composite uniqueness.
2. `Block` follows soft-delete convention (`deletedAt`) for consistency with graph entities.
3. Self-block prevention is action-layer validation (not DB check constraint in this story).
4. Feed/content query logic in future stories must incorporate block isolation rules.

## 5) Completion Signal
T1 contract inputs are now frozen and consumable for Story 1.2 schema implementation wave (`T2+`).
