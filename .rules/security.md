# `.rules/security.md`

> **Single source of truth for:** the executable security checklist (RLS, validation, secrets, uploads, rate-limiting, PII-free logs).
> **Does NOT own:** generic concurrency/idempotency patterns (`.rules/concurrency-idempotency.md`), env-var validation (`.rules/env-validation.md`), or testing strategy (`.rules/testing.md`).
> **Authoritative adjacent documents:** `.decisions/0004-rls-roles-single-lodge.md`, `.rules/concurrency-idempotency.md`, `.rules/env-validation.md`, `.blueprints/zod-schema.ts.bp`, `.blueprints/route-handler.ts.bp`.

Applies to: any task touching Supabase, Route Handlers, Server Actions, RLS, uploads, or auth.

## RLS
- [ ] Every new table has `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`.
- [ ] Every new table has at least one explicit policy (deny-by-default means nothing is accessible without one).
- [ ] A test SQL script asserts the policy behavior for `anon` and `admin` (pass for intended, fail for unintended).
- [ ] No policy accidentally grants `admin`-only writes to `anon` (verify by attempting the operation as anon).
- [ ] Frequently-mutated state (inventory, reservations) is written only by `SECURITY DEFINER` RPCs. Direct mutation policies deny `anon`/`authenticated`.

## Validation
- [ ] Every input accepted from a client passes a Zod schema in the **server** Route Handler or Server Action, regardless of any client validation.
- [ ] Schemas are shared (same source file imported on client and server) where feasible, not duplicated.
- [ ] Numeric ranges, string lengths, and enum values are explicit (no `z.any()`, no `z.string().optional().default(...)` chains that swallow errors).

## Secrets
- [ ] No tokens, service keys, passwords, or PII live in source.
- [ ] `.env*` files are gitignored; only `.env.example` is committed with non-secret placeholders.
- [ ] No secrets logged. No PII logged. When correlating, prefer hashes or opaque IDs.
- [ ] Supabase URLs/keys come from Vercel env vars per environment (no hard-coded production values).

## Uploads
- [ ] File uploads validate MIME by **magic bytes**, not extension.
- [ ] File size is enforced.
- [ ] Where dimensions matter (hero video, gallery photos) minimum dimensions are enforced before storage.
- [ ] Allowed MIME list is explicit and minimal.

## Public form abuse
- [ ] Public write endpoints (reservation request, contact) have rate limiting or an equivalent abuse control.
- [ ] Idempotency key is required on these endpoints (see `.rules/concurrency-idempotency.md`).

## Logs
- [ ] No guest name, email, phone, or token in any `logger.*` call.
- [ ] Structured log fields only — no templated strings interpolating PII.

## Veto
`quality-guardian` must mark every applicable item pass or `n/a` with a reason for any task touching data/auth. Failing items block "Done" status.