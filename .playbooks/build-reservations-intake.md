# Playbook — Build reservations intake

## Goal
Implement the reservation request flow: public form, server action, availability RPC, idempotency, and admin reservation list.

## Owner
`platform-engineer` (RPC, RLS, Server Action) + `experience-engineer` (reservation UI) + `admin-engineer` (admin reservation list).

## Before starting
- Read `.patterns/reservation-flow.md`.
- Read `.skills/supabase-reservations/SKILL.md`, `.skills/idempotency-concurrency/SKILL.md`.
- Read `.rules/concurrency-idempotency.md`, `.rules/security.md`, `.rules/analytics.md`, `.rules/accessibility.md`.

## Steps
1. **Create inventory and reservation tables.**
   - `package_inventory(package_id, date, available_units, version)`.
   - `reservations(id, package_id, check_in, check_out, units, guest, status, created_at)`.
   - RLS: no direct public access; admin SELECT only (`.blueprints/rls-policy.sql.bp`).

2. **Create the availability RPC.**
   - Copy `.blueprints/rpc-availability.sql.bp` and adapt table names.
   - For the locking/idempotency mechanism, follow `.skills/idempotency-concurrency/SKILL.md` (canonical source).
   - Return `{ status, reservation_id? }`.

3. **Create the Zod schema.**
   - Copy `.blueprints/zod-schema.ts.bp`.
   - Import from both client form and Server Action.

4. **Create the Server Action.**
   - Copy `.blueprints/server-action.ts.bp`.
   - Call `request_reservation` RPC with the parsed payload.
   - Return typed `ReservationResult`.

5. **Build the reservation UI.**
   - Stepped modal (dates → guests → guest info → confirm).
   - Each step emits `reservation_step`.
   - Generate idempotency key on form load; persist in `sessionStorage`.
   - Disable submit button after first click; retries use same key.
   - Surface `created`, `unavailable`, `conflict` states clearly.

6. **Add rate limiting.**
   - Apply per-IP rate limit on the Server Action / Route Handler.

7. **Add analytics.**
   - `reservation_step`, `reservation_submit`, `reservation_retry` per taxonomy.

8. **Build admin reservation list.**
   - Read-only list for owner; update status via RPC (not direct table UPDATE).
   - No PII in logs.

9. **Test concurrency.**
   - Run two simultaneous overlapping reservation requests; assert exactly one succeeds.

## Gates
- [ ] `concurrency-idempotency.md`: FOR UPDATE, deterministic order, idempotency key gate, version locking on admin inventory edits.
- [ ] `security.md`: rate limit, server-side Zod, no PII in logs, RLS deny-by-default.
- [ ] `analytics.md`: reservation funnel events from taxonomy.
- [ ] `accessibility.md`: focus management in modal, keyboard navigation.

## Done
`quality-guardian` signs off.