---
name: supabase-reservations
---

# Skill — Supabase Reservations

> **Single source of truth for:** reservation-specific domain model (tables, RPC contract, status lifecycle, RLS model for reservations/inventory).
> **Does NOT own:** the generic idempotency/optimistic-locking patterns — those are defined in `.skills/idempotency-concurrency/SKILL.md` and referenced here.
> **Authoritative adjacent documents:** `.decisions/0002-availability-concurrency.md`, `.decisions/0003-idempotency-patterns.md`, `.decisions/0004-rls-roles-single-lodge.md`, `.rules/concurrency-idempotency.md`, `.rules/security.md`, `.blueprints/rpc-availability.sql.bp`, `.blueprints/rls-policy.sql.bp`.

This skill defines the server-side patterns for availability, reservations, RLS, and the Supabase Auth role model. It is the *how* behind ADRs `0002`, `0003`, and `0004`. For the generic idempotency/optimistic-locking architecture, see `.skills/idempotency-concurrency/SKILL.md`.

## Domain shape
- **Packages** are the sellable units. Each maps to inventory rows (`package_inventory`) keyed by `(package_id, date)`.
- **Rooms / experiences / services** are composable pieces that make up a package. They are not booked directly by the public.
- **Reservations** are **requests** from visitors; today the system records intent and decrements availability. Payment is out of scope.

## The availability RPC
The core architectural rule (ADR `0002`): **availability is decided only by Postgres**. The application never reads inventory and writes back. All public booking attempts go through a single RPC:

- `SECURITY DEFINER` PL/pgSQL function.
- Acquires `SELECT ... FOR UPDATE` locks on every `package_inventory` row in the requested date range **before** decrementing.
- Locks rows in **deterministic order** (`date ASC`) to avoid deadlocks between overlapping requests.
- Checks `idempotency_keys` at the top with `FOR UPDATE` to prevent duplicate submissions.
- Returns a status enum (`created`, `unavailable`, `duplicate`, `conflict`, `invalid`) instead of throwing for business outcomes.

The concrete scaffold is in `.blueprints/rpc-availability.sql.bp`.

## RLS model
The system is **single-lodge, not multi-tenant** (ADR `0004`).

### Roles
Three static roles in the JWT claim `user_role`:
- `anon` — reads only published content.
- `authenticated` — reserved for guest portal futures; deny-by-default today.
- `admin` — full content + inventory access.

### Policy rules
- RLS is enabled on **every table**, deny-by-default.
- `packages`, `experiences`, `services`, `blog_posts`, `site_content`: `anon` SELECT on `published = true`; admin full access.
- `package_inventory` and `reservations`: no public access. Admin SELECT via explicit policy. All writes go through the RPC.
- `idempotency_keys`, `webhook_events`: no public policy; only the RPC/owner reads.

The policy scaffold is in `.blueprints/rls-policy.sql.bp`.

## Setting the admin role
The `user_role = 'admin'` claim is written to Supabase Auth's `raw_app_meta_data` by a trigger (`auth.users`). Owner onboarding is manual; there is no public "become admin" path.

## Reservation status lifecycle
The RPC creates a reservation with status `pending`. Future statuses (after owner review) include `confirmed`, `declined`, `cancelled`. Status transitions are also RPC-only to keep audit safety.

## The `version` column
`package_inventory` carries a `version` column. Admin edits use optimistic locking as defined in `.skills/idempotency-concurrency/SKILL.md` (the canonical source for the pattern). The concrete application in this domain is in `.blueprints/admin-content-row.sql.bp`.

## Testing the contract
Every new table or policy requires a SQL assertion test that runs as `anon`, `authenticated`, and `admin`:
- `anon` can read published rows.
- `anon` cannot update/delete any row.
- `authenticated` without `user_role = 'admin'` is denied by default.
- `admin` can full-CRUD content tables.
- `anon` cannot mutate inventory directly.
- Two overlapping reservation RPC calls produce exactly one `created` and one `unavailable`.

## Anti-patterns
- Reading inventory in the app and then writing.
- Using `raw_user_meta_data` instead of `raw_app_meta_data` for role claim (clients can modify user metadata).
- Granting direct `UPDATE` on `package_inventory` to `admin` instead of routing through the RPC (version check skipped).
- Returning exceptions for business outcomes; always return the status enum.

## Combines with
- `.skills/idempotency-concurrency/SKILL.md` (idempotency + optimistic locking)
- `.decisions/0002-availability-concurrency.md`, `0003-idempotency-patterns.md`, `0004-rls-roles-single-lodge.md`
- `.rules/security.md`, `.rules/concurrency-idempotency.md`
- `.blueprints/rpc-availability.sql.bp`, `.blueprints/rls-policy.sql.bp`
- `.patterns/reservation-flow.md` (consumer of the RPC)

## One insistence
If a feature reads `available_units` from the client or server to "decide" whether a reservation can proceed, it is wrong. The decision lives in the RPC.