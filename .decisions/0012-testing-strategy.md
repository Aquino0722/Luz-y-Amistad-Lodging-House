# ADR 0012 — Testing strategy

## Context
Availability, idempotency, RLS, and reservation correctness are safety-critical. Without a declared testing strategy, each agent will choose its own tools and locations, and concurrency guarantees will remain unverified.

## Decision
Adopt a three-layer testing strategy:

1. **Unit tests** — pure functions, Zod schemas, format helpers, taxonomy enums. Tool: **Vitest**.
2. **Integration tests** — Server Actions, Route Handlers, RPC wrappers against a local Supabase instance or test schema. Tool: **Vitest** with `node` environment.
3. **End-to-end / concurrency tests** — critical for the reservation RPC and RLS policies. Tool: **Playwright** for user flows; a dedicated **concurrency stress script** (Node/TS) that fires simultaneous overlapping reservation requests and asserts exactly one succeeds.

All tests live under `/tests`:
- `/tests/unit/`
- `/tests/integration/`
- `/tests/e2e/`
- `/tests/concurrency/`

## Non-negotiable test coverage
- Every RLS policy has a SQL assertion test run as `anon`, `authenticated`, and `admin`.
- The reservation RPC has a concurrency test proving no double booking under simultaneous overlapping requests.
- Every public write endpoint has a test for idempotency (retry returns same response, no duplicate).
- Every Zod schema has at least one failure-case test.

## What we do NOT test
- Visual regression (out of scope until brand is stable).
- Performance benchmarks in CI (CWV targets are enforced by pattern, not measured in CI today).

## Consequences
- `quality-guardian` can require test evidence for data/auth/availability tasks.
- Agents have one place to add tests; no per-folder test sprawl.
- Concurrency tests must run against a real Postgres (local Supabase) because SQLite does not reproduce row-locking semantics.

## How-to home
`.rules/testing.md` + `.playbooks/add-concurrency-test.md` (to be added when first RPC ships).