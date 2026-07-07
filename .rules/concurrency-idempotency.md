# `.rules/concurrency-idempotency.md`

> **Single source of truth for:** the executable checklist that verifies concurrency and idempotency behavior.
> **Does NOT own:** the generic pattern definitions — those live in `.skills/idempotency-concurrency/SKILL.md`.
> **Authoritative adjacent documents:** `.skills/idempotency-concurrency/SKILL.md`, `.skills/supabase-reservations/SKILL.md`, `.decisions/0002-availability-concurrency.md`, `.decisions/0003-idempotency-patterns.md`.

Applies to: any task touching inventory, reservations, writes via Route Handlers / Server Actions, future webhooks, admin mutations of shared state.

## Availability RPC (reservations and any future decrement operation)
- [ ] The mutating function is `SECURITY DEFINER` PL/pgSQL (not a TS Transaction in the app).
- [ ] Every inventory row in the requested range is locked with `SELECT ... FOR UPDATE` **before** any mutation.
- [ ] Locks are acquired in **deterministic order** (date asc, or stable id asc) to prevent deadlocks between overlapping requests.
- [ ] The function returns a stable status (e.g. `created | unavailable | duplicate | conflict`) — never throws for business failures.
- [ ] No `UPDATE` of inventory from app code; only the RPC mutates the table.
- [ ] Concurrency is covered by a test: two simultaneous requests for the same overlapping range must produce exactly one `created` and one `unavailable`.

## Idempotency
- [ ] Every public write carries an idempotency key (Zod-validated, required, non-empty, length-bounded).
- [ ] The RPC's **first** action is checking the `idempotency_keys` table with `SELECT ... FOR UPDATE`.
- [ ] On existing key: the cached `response_payload` is returned, no further work runs.
- [ ] On new key: the request is processed and the key + payload is stored **within the same transaction** as the business mutation.
- [ ] Keys have a TTL (`expires_at`); duplicates after TTL are treated as new logical operations.
- [ ] The server never trusts the absence of a client key; missing key = validation error, not a silent new operation.

## Optimistic locking (admin mutations)
- [ ] Admin `UPDATE` on shared-state rows (inventory, content with concurrent editors) includes `AND version = $n` in the `WHERE` clause.
- [ ] Zero rows affected ⇒ conflict surfaced to UI as "another edit occurred; reload". No silent overwrite.
- [ ] `version` increments on every successful update.

## Webhook dedup (future)
- [ ] Webhook handlers store `(provider, event_id)` with a unique constraint.
- [ ] Re-delivery of the same event id is acked without reprocessing.
- [ ] Order-of-operations: dedup check **before** any side effect.

## Veto
`quality-guardian` blocks Done on any failing applicable item. See ADRs `0002` and `0003` for *why*.