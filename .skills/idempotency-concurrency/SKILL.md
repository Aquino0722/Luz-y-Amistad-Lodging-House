---
name: idempotency-concurrency
---

# Skill — Idempotency & Concurrency

> **Single source of truth for:** the generic patterns of idempotency keys, optimistic locking, and webhook deduplication in this project.
> **Does NOT own:** reservation-specific table shapes, RLS policies, or the reservation status lifecycle — those live in `.skills/supabase-reservations/SKILL.md`.
> **Authoritative adjacent documents:** `.decisions/0002-availability-concurrency.md`, `.decisions/0003-idempotency-patterns.md`, `.rules/concurrency-idempotency.md`, `.blueprints/rpc-availability.sql.bp`, `.blueprints/admin-content-row.sql.bp`.

This skill is the **canonical home** for the cross-cutting patterns of safe writes. The reservation-specific application of these patterns is in `.skills/supabase-reservations/SKILL.md`.

## Idempotency keys
A write that creates or mutates state is identified by a **client-provided idempotency key** (`idempotencyKey`).

### Client-side generation
- Generate with `crypto.randomUUID()` at the start of the user intent (e.g. form load).
- Persist in `sessionStorage` for the life of the intent. Reloading the page uses the **same** key.
- Submit the same key across retries, double-clicks, and network re-sends.

### Server-side gate
The server-side gate is the **first** thing the RPC does:
1. `SELECT response_id, response_payload FROM idempotency_keys WHERE key = $key FOR UPDATE`.
2. If found, return the cached payload. No business logic runs again.
3. If not found, process the request, then insert the key + payload.

The `FOR UPDATE` guarantees that two concurrent requests with the same key serialize safely; only one processes, the other waits and gets the cached result.

### Key TTL
- Default `expires_at = now() + interval '24 hours'`.
- After expiration the same key can be reused cleanly for a new logical operation.
- Periodic pruning removes expired rows.

### Response cache shape
Cache the entire `response_payload` so retries return the exact same response:
```json
{ "status": "created", "reservationId": "..." }
```
For duplicates, the client receives the same shape as the original success and treats it as success.

## Optimistic locking
For shared mutable state with multiple concurrent editors (inventory, content rows, package pricing), use a `version` column.

### Update pattern
```sql
UPDATE table
SET col = $1, version = version + 1
WHERE id = $id AND version = $expectedVersion;
-- App checks rowCount. 0 rows => conflict.
```

### UX pattern
- Admin UI shows the current version.
- On submit, send the expected version.
- On conflict response: display a clear message — "Another edit occurred. Reload to see changes and retry."
- **Never** silently overwrite.

## Webhook deduplication (future)
Webhook providers (payments, WhatsApp, email transactional) may deliver the same event more than once.

### Pattern
- Maintain `webhook_events(provider TEXT, event_id TEXT, ...)` with a unique constraint.
- In the webhook handler:
  ```sql
  INSERT INTO webhook_events(provider, event_id, ...)
  VALUES ($provider, $eventId, ...)
  ON CONFLICT (provider, event_id) DO NOTHING
  RETURNING (xmax = 0) AS is_new;
  ```
- If `is_new` is false, ack immediately without processing.
- Order: dedup check **before** any side effect.

## Relationship to reservation RPC
The reservation RPC combines all three concepts:
- `idempotency_keys` gate first.
- `package_inventory` locked with `FOR UPDATE` in deterministic order.
- `version` on inventory for admin optimistic-locking UX.

## Anti-patterns
- Trusting the absence of a key to mean "new operation". Missing key = validation error.
- Generating a new idempotency key on retry. Defeats the purpose.
- Using optimistic locking without surfacing conflicts to the UI.
- "Upsert" style idempotency without a response cache — still creates side effects on retry.
- Webhook processing before dedup check.

## Combines with
- `.skills/supabase-reservations/SKILL.md` (reservation-specific RPC)
- `.decisions/0002-availability-concurrency.md`, `0003-idempotency-patterns.md`
- `.rules/concurrency-idempotency.md`
- `.blueprints/rpc-availability.sql.bp`, `.blueprints/admin-content-row.sql.bp`
- `.patterns/reservation-flow.md`

## One insistence
A retry must feel **indistinguishable** from the original request: same result, same outcome, no duplicate side effect. If it is not, the idempotency design is broken.