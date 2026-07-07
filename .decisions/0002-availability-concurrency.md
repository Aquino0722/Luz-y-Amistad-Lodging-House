# ADR 0002 — Availability is owned by Postgres

## Context
Inventory (units per package per date) is the most contention-sensitive resource in the system. Two visitors selecting overlapping ranges must never both succeed in decrementing the same inventory below zero. App-side read-then-write is racy regardless of how clever the server code becomes.

## Decision
Availability is decided **only** by Postgres, via RPC functions written in PL/pgSQL, marked `SECURITY DEFINER`, executing inside a single transaction that:
1. acquires row-level `FOR UPDATE` locks on every inventory row in the requested range **before** any mutation;
2. locks rows in **deterministic order** (date asc) to avoid deadlocks between overlapping requests;
3. performs the atomic check-and-decrement only after all locks are held;
4. writes an audit record and returns a stable status enum.

Direct `UPDATE`/`SELECT ... FOR UPDATE` from app code on `package_inventory` is forbidden. RLS denies direct access to `anon`/`authenticated`; only the RPC mutates the table.

Admin edits of inventory use **optimistic locking** (`version` column): `UPDATE ... WHERE id = $1 AND version = $2`. Zero rows affected ⇒ conflict surfaced to UI, not silent overwrite.

## Consequences
- Double bookings are impossible at the storage layer, not by app convention.
- Animals survive app crashes, retries, and double-clicks; the DB is the source of truth.
- Latency: one round trip to the RPC per booking attempt. Acceptable; reservations are not hot path.
- All inventory tests must include **concurrency tests** (two simultaneous requests for overlapping ranges assert exactly one succeeds).

## Alternatives considered
- **App-level mutex / single-flight.** Survives only one process; fails across Vercel serverless instances; rejected.
- **Read availability, write if available (no locks).** Classic race; rejected.
- **Optimistic decrement with rollback on detection.** Adds complexity and a retry loop without solving the race; rejected.
- **Select ... FOR UPDATE from app code.** Bypasses RLS-by-RPC contract; rejected as default practice.

## How-to home
`.skills/supabase-reservations/SKILL.md` + `.blueprints/rpc-availability.sql.bp`. Verification: `.rules/concurrency-idempotency.md`.