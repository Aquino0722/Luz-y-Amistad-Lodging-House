# ADR 0003 — Idempotency keys on every public write

## Context
Double clicks, network retries, and page reloads on submit are common. Any write that creates or mutates state can accidentally produce duplicates. Future integrations (payments, webhooks, email transactional) will deliver the same logical event multiple times.

## Decision
Every public write operation carries an **idempotency key**:
- Generated client-side (`crypto.randomUUID()`), persisted in `sessionStorage` for the life of the form's intent so that reload = same intent = same key.
- Validated server-side (Zod: required, non-empty, length-bounded).
- Passed to the RPC. The RPC's **first** action is checking a dedicated `idempotency_keys` table via `SELECT ... FOR UPDATE`: if the key exists, return the cached response and do no further work.
- On success or business failure, the key + response payload is stored; subsequent retries replay the same response, never re-execute.
- Keys have a short TTL (default 24h) and are keyed naturally so the same key is reusable cleanly afterward.

Future webhooks (payments, WhatsApp, email) reuse the same pattern with a `webhook_events(provider, event_id)` natural key: `INSERT ... ON CONFLICT DO NOTHING RETURNING (xmax = 0)` distinguishes new from duplicate; duplicates ack without reprocessing.

## Consequences
- Double-submit is structurally impossible; UX can freely offer retry buttons.
- Analytics can correlate retries to a single logical intent via a **hash** of the key (never the key itself).
- Slight storage cost for the keys table; pruned by TTL.
- Server Action / Route Handler signatures are slightly heavier; tradeoff is worth it.

## Alternatives considered
- **Server-generated UUIDs only.** Cannot dedupe client retries (each request asks for a new UUID). Rejected.
- **Surrogate "request_hash" of the body.** Fails when two legitimately-different-but-similar payloads exist; brittle for repeated identical bookings by the same guest. Rejected as the primary mechanism (acceptable as a secondary signal).
- **Frontend disabling the submit button.** UX-only; not a safety boundary. Rejected as sole protection.

## How-to home
`.skills/idempotency-concurrency/SKILL.md` + `.blueprints/rpc-availability.sql.bp`. Verification: `.rules/concurrency-idempotency.md`.