---
name: product-analytics
---

# Skill — Product Analytics

> **Single source of truth for:** the provider-neutral event taxonomy and analytics architecture.
> **Does NOT own:** provider implementation details, UI instrumentation patterns (`.patterns/`), or the idempotency-key hashing mechanism (`.skills/idempotency-concurrency/SKILL.md`).
> **Authoritative adjacent documents:** `.decisions/0009-analytics-taxonomy.md`, `.rules/analytics.md`, `.blueprints/analytics-event.ts.bp`, `.skills/idempotency-concurrency/SKILL.md`.

This skill defines the **provider-neutral analytics architecture** for the project. It does not implement a provider (Vercel Analytics, Plausible, PostHog, GA4); it defines the taxonomy and contracts that any provider must honor. See ADR `0009-analytics-taxonomy.md` and `.rules/analytics.md`.

## Design principle
Provider adapters are replaceable; the taxonomy is canonical. If we switch from Plausible to PostHog, only the adapter changes. Funnels, reports, and naming stay consistent.

## Event naming convention
- Format: `verb_noun` (snake_case).
- Use **actions**, not page names or labels, as verbs.

Canonical names (single source of truth in the codebase):
- `cta_click`
- `gallery_open`, `gallery_next`, `gallery_prev`, `gallery_close`
- `scroll_depth_reached`
- `reservation_step`
- `reservation_submit`
- `reservation_retry`
- `package_view`
- `experience_view`

No ad-hoc event names outside this list. Adding one requires updating the enum and this skill.

## Event taxonomy groups

### Engagement
| Event | Payload |
|---|---|
| `cta_click` | `{ placement: string, label: string, variant: string }` |
| `gallery_open` | `{ slotKey: string }` |
| `gallery_next` | `{ slotKey: string }` |
| `gallery_prev` | `{ slotKey: string }` |
| `gallery_close` | `{ slotKey: string }` |
| `scroll_depth_reached` | `{ section: string, percent: 25 \| 50 \| 75 \| 90 }` |

### Reservation funnel
| Event | Payload |
|---|---|
| `reservation_step` | `{ step: 'dates' \| 'guests' \| 'info' \| 'confirm', status: 'viewed' \| 'completed' \| 'abandoned' }` |
| `reservation_submit` | `{ idempotencyKeyHash: string, status: 'created' \| 'unavailable' \| 'duplicate' \| 'conflict' }` |
| `reservation_retry` | `{ idempotencyKeyHash: string }` |

### Content discovery
| Event | Payload |
|---|---|
| `package_view` | `{ slug: string, placement: 'homepage' \| 'packages' \| 'related' }` |
| `experience_view` | `{ slug: string, placement: 'experience-page' \| 'package-detail' \| 'homepage' }` |

## Funnels
The canonical funnels (KPIs derived from events):
1. **Visit → Package View**: sessions that hit a package page.
2. **Package View → Reservation Start**: package page → `reservation_step(step: 'dates')`.
3. **Reservation Start → Submit**: reach the confirm step and submit.
4. **Submit Success Rate**: `reservation_submit(status: 'created')` / all `reservation_submit`.
5. **Retry Rate**: `reservation_retry` / `reservation_submit`.
6. **Gallery Engagement**: page sessions with ≥1 `gallery_open`.

## Privacy contract
- **No PII in payloads.** Names, emails, phones, raw idempotency keys never appear.
- `idempotencyKeyHash` is used to correlate retries. Compute it as SHA-256 of the key + deployment secret, truncated to 16 chars. Never send the raw key.
- **No third-party cookies or fingerprinting** before explicit consent where required by the deployed region.
- `document.referrer` is not attached to events without sanitizing query params that could contain PII.

## Provider adapter contract
A provider adapter is a function `(name: EventName, payload: object) => void | Promise<void>`. It:
- Receives the canonical event name.
- Maps it to the provider's own schema if necessary.
- Respects the privacy contract (filters PII before sending).
- Queues / batches events gracefully if the provider requires it.
- Is a no-op during SSR.

## Implementation placement
- Taxonomy enum: `src/lib/analytics/taxonomy.ts`.
- Typed payloads: `src/lib/analytics/events.ts`.
- Emitter: `src/lib/analytics/emitter.ts`.
- Provider adapters: `src/lib/analytics/providers/<provider>.ts`.

## Anti-patterns
- Raw string event names in components.
- Tracking every mouse movement or scroll pixel.
- Sending PII to analytics providers.
- Emitting derived KPIs as separate events.
- Ad-hoc event names invented per feature without taxonomy update.

## Combines with
- `.decisions/0009-analytics-taxonomy.md`
- `.rules/analytics.md`
- `.blueprints/analytics-event.ts.bp`
- `.patterns/cta.md`, `.patterns/gallery.md`, `.patterns/reservation-flow.md` (primary instrumentation points)
- `.skills/idempotency-concurrency` (key hashing for retry correlation)

## One insistence
If an event name is not in the canonical taxonomy, it does not ship. Analytics is a design contract, not an afterthought.