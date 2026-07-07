# `.rules/analytics.md`

> **Single source of truth for:** the executable analytics checklist (taxonomy, payloads, funnels, privacy).
> **Does NOT own:** the event taxonomy definition (`.skills/product-analytics/SKILL.md`) or idempotency-key hashing (`.skills/idempotency-concurrency/SKILL.md`).
> **Authoritative adjacent documents:** `.decisions/0009-analytics-taxonomy.md`, `.skills/product-analytics/SKILL.md`, `.blueprints/analytics-event.ts.bp`.

Applies to: any task adding or modifying tracking instrumentation, funnels, or product-event emissions.

## Event names
- [ ] Every event name comes from the canonical TS taxonomy enum (see `.skills/product-analytics/SKILL.md`).
- [ ] No raw string event names in application code. String literals are forbidden outside the enum scope.
- [ ] Adding a new event ⇒ the enum is updated in the same change.

## Payloads
- [ ] No PII in payloads: no names, emails, phones, raw idempotency keys.
- [ ] The `idempotency_key_hash` (SHA-256, truncated, salted with deployment secret) may be used to correlate retries — never the raw key.
- [ ] Payloads are typed (a TS type per event in the taxonomy).

## Funnels
- [ ] Reservation funnel emits `reservation_step` with `{ step, status }` at every page/step change.
- [ ] Final `reservation_submit` carries `status` matching the RPC result enum.
- [ ] Retries emit `reservation_retry` with the same idempotency-key hash.

## Privacy
- [ ] Analytics scripts load only after consent where required by the deployed region.
- [ ] No third-party cookies without consent.
- [ ] Event payloads do not include `document.referrer` raw when it could contain PII from query params.

## Derived KPIs
- [ ] Business KPIs (request-per-day, package-view-to-reservation rate, retry rate, abandonment-by-step) are derived from raw events — do not emit derived KPIs as separate events.

## Veto
`quality-guardian` blocks Done on any failing applicable item. See ADR `0009` for *why*.