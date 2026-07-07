# Playbook — Wire analytics

## Goal
Instrument the public site with provider-neutral analytics, respecting taxonomy and privacy.

## Owner
`experience-engineer` (instrumentation) + `platform-engineer` (provider adapter, consent boundary).

## Before starting
- Read `.skills/product-analytics/SKILL.md`.
- Read `.rules/analytics.md`.
- Choose a provider (Plausible, PostHog, Vercel Analytics, GA4). Record choice in an ADR if not already decided.

## Steps
1. **Set up taxonomy files.**
   - `src/lib/analytics/taxonomy.ts` — canonical `EventName` enum.
   - `src/lib/analytics/events.ts` — typed payload map.
   - `src/lib/analytics/emitter.ts` — `track(name, payload)`.

2. **Create provider adapter.**
   - `src/lib/analytics/providers/<provider>.ts`.
   - Maps canonical event names to provider schema.
   - Respects privacy contract (no PII).
   - SSR no-op.

3. **Implement consent gate (if required).**
   - Show a consent banner for non-essential analytics where region requires it.
   - Analytics adapter is registered only after consent for non-essential tracking.

4. **Instrument CTAs.**
   - Wrap CTA component to emit `cta_click` with placement/label/variant.
   - Verify against `.patterns/cta.md`.

5. **Instrument gallery.**
   - Emit `gallery_open`, `gallery_next`, `gallery_prev`, `gallery_close` with slot key.
   - See `.patterns/gallery.md`.

6. **Instrument reservation funnel.**
   - `reservation_step` on every step change.
   - `reservation_submit` on final submit, with hashed idempotency key.
   - `reservation_retry` on retry click.
   - See `.patterns/reservation-flow.md`.

7. **Instrument page views.**
   - `package_view` on package detail visible.
   - `experience_view` on experience detail visible.
   - Use IntersectionObserver with threshold 0.5, fire once.

8. **Instrument scroll depth.**
   - Emit `scroll_depth_reached` at 25%, 50%, 75%, 90% of the homepage and key pages.
   - Throttled; fire once per section per session.

9. **Test.**
   - Events reach the provider dashboard with correct names.
   - No PII appears in payloads.
   - `reservation_retry` correlates with `reservation_submit` via `idempotencyKeyHash`.
   - Reduced-motion / consent preferences do not break analytics.

## Gates
- [ ] `analytics.md`: event names from taxonomy only, no raw strings, no PII, key hashing.
- [ ] `security.md`: no secrets in adapter code, no PII in logs.
- [ ] `performance-cwv.md`: analytics does not block main thread; dynamic import if heavy.

## Done
`quality-guardian` signs off.