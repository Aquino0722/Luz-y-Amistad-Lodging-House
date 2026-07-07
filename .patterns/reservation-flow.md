# Pattern — Reservation flow

## Purpose
Move a visitor from "considering a package" to "sending a booking request" with **zero ambiguity** and **zero duplicate submissions**. Premium clarity, not minimal.

## Structure
- **Step 1 — Package**: reviewed. Visitor clicks "Reservar" → opens stepped modal (or dedicated route) with package context carried forward.
- **Step 2 — Dates**: pick check-in / check-out. Real availability shown is **advisory**; the source of truth is the RPC (ADR `0002`).
- **Step 3 — Guests & units**: number of guests, units (rooms) requested.
- **Step 4 — Guest info**: name, email, phone, optional notes. Zod-validated client-side and **server-side**.
- **Step 5 — Confirm**: summary, idempotency key generated, single submit button. Disabled after first click; retries use the **same idempotency key** persisted in `sessionStorage`.
- **Result**: status surface — `created`, `unavailable`, `duplicate` (silently equals `created`), `conflict`.

## Constraints
- Exactly one submit. Retries carry the same key (ADR `0003`).
- Every step emits `reservation_step` with `{ step, status }` (`.rules/analytics.md`).
- The submit endpoint is a Server Action (or Route Handler) that calls the public RPC (`.skills/supabase-reservations/SKILL.md`).
- The server **never** trusts client-side availability reads for the actual booking decision.
- The modal closes by Esc with focus returned to the originating CTA.
- Rate-limited on the public endpoint (`.rules/security.md`).

## Common mistakes
- Reading inventory in the client and "deciding" availability client-side — race condition.
- Generating a new idempotency key on each retry — defeats the dedup.
- Skipping the "step" analytics events — funnels unmeasurable.
- Optimistic UI that *confirms* before the RPC returns — can lie to the user.
- Not handling the `duplicate` status as success — confuses users on retries.

## Reuse guidelines
- Variant: **inline stepped modal** (default), **dedicated page** (lower-priority alternative for very long flows). Inline preferred.
- Consumes `.skills/supabase-reservations/SKILL.md`, `.skills/idempotency-concurrency/SKILL.md`, `.rules/concurrency-idempotency.md`, `.rules/analytics.md`, `.rules/accessibility.md` (focus + Esc), `.skills/hospitality-copywriting/SKILL.md`.