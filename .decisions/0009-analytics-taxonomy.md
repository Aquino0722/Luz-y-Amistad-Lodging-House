# ADR 0009 — Analytics taxonomy, provider-neutral

## Context
If every feature invents its own event names, the analytics layer rots before it bears fruit. Decision-making requires consistent funnels and KPIs. The provider (Vercel Analytics, Plausible, PostHog, GA4) may change; the taxonomy should not.

## Decision
Define a **project-owned, provider-neutral event taxonomy**. Providers are pluggable adapters; the taxonomy is canonical.

### Naming convention
Verbs and nouns in `verb_noun` form (`cta_click`, `gallery_open`, `reservation_submit`, `scroll_depth_reached`). Names live in a TS enum (single source) referenced from instrumentation calls; raw string event names are forbidden outside this enum.

### Required taxonomy groups (initial)
- **Engagement**: `cta_click` (with `placement`, `label`, `variant`), `gallery_open`, `gallery_next`, `gallery_prev`, `gallery_close`, `scroll_depth_reached` (with `section`, `percent`).
- **Reservation funnel**: `reservation_step` (with `step`, `status`), `reservation_submit` (with `idempotency_key_hash`, `status`), `reservation_retry`.
- **Package/experience views**: `package_view` (with `slug`, `placement`), `experience_view`.
- **Business KPIs** are derived, not raw events: request-per-day, package-view-to-reservation rate, reservation-retry rate, abandonment-by-step.

### Privacy contract
- No PII in analytics payloads — names, emails, phone numbers never appear.
- The idempotency key hash (not the key itself) may be used to correlate retries to the same intent.
- Session cookies (if any) require explicit consent before non-essential analytics fire.

### Adding events
- New event ⇒ update the taxonomy enum + `.rules/analytics.md` checklist.
- Ad-hoc event names are forbidden; `quality-guardian` rejects them at review.

## Consequences
- Switching providers is a one-adapter change.
- Funnels remain comparable across releases.
- Analytics is part of the design contract for any tracked feature.

## Alternatives considered
- **Ad-hoc events.** Rejected (rot).
- **Provider-specific schema (e.g. GA4原生 events).** Locks the project to one vendor. Rejected.

## How-to home
`.skills/product-analytics/SKILL.md` + `.blueprints/analytics-event.ts.bp`. Verification: `.rules/analytics.md`.