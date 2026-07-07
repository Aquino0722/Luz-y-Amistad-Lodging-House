# `.rules/testing.md`

> **Single source of truth for:** the executable testing checklist and test-location/framework rules.
> **Does NOT own:** the generic concurrency/idempotency patterns being tested (`.skills/idempotency-concurrency/SKILL.md`) or security rules (`.rules/security.md`).
> **Authoritative adjacent documents:** `.decisions/0012-testing-strategy.md`, `.skills/idempotency-concurrency/SKILL.md`, `.rules/security.md`, `.rules/concurrency-idempotency.md`.

Applies to: any task touching data models, RPCs, Server Actions, Route Handlers, RLS policies, Zod schemas, or format helpers.

## Philosophy
Tests are not a separate phase. They are part of the safety boundary for the same code. A data or auth change without a test is incomplete.

## Required coverage
- [ ] **RLS policy tests**: every new table has SQL assertions run as `anon`, `authenticated` (no admin claim), and `admin`. Assertions prove intended access succeeds and unintended access fails.
- [ ] **Concurrency tests**: every RPC that locks inventory (or any shared mutable state) has a stress test firing simultaneous requests and asserting the expected serial outcome.
- [ ] **Idempotency tests**: every public write endpoint has a retry test proving the same payload with the same key returns the same result and produces no duplicate side effect.
- [ ] **Zod schema tests**: every shared schema has at least one failure-case test (invalid shape, out-of-range, missing idempotency key).
- [ ] **Server Action / Route Handler tests**: public endpoints return correct status codes and payloads for valid, invalid, duplicate, and rate-limited inputs.

## Test locations
- Unit tests: `/tests/unit/`
- Integration tests: `/tests/integration/`
- E2E tests: `/tests/e2e/`
- Concurrency tests: `/tests/concurrency/`

## Framework
- Unit + integration: **Vitest**.
- E2E: **Playwright**.
- Concurrency: Node/TS script against a real Postgres (local Supabase) because SQLite does not reproduce row-locking semantics.

## What does NOT need a test
- Purely presentational components (verified by `.rules/accessibility.md`, `.rules/motion-discipline.md`, `.rules/performance-cwv.md`).
- Static marketing copy (verified by `.rules/i18n.md`).

## Veto
`quality-guardian` blocks Done on any data/auth/availability task that lacks the required test coverage. See ADR `0012-testing-strategy.md`.