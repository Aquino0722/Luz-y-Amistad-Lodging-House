# `.decisions/` — Architecture Decision Records

Short-form ADRs. Each one answers: **Context · Decision · Consequences · Alternatives**. ADRs explain *why*, not *how*. The *how* lives in skills (`/.skills/`) and rules (`/.rules/`).

## Format
- One file per decision, numbered `NNNN-slug.md`.
- Immutable once merged. If a decision is reversed, add a new ADR that supersedes it and link from the old one.
- Keep under ~150 lines. Anything longer belongs in a skill or playbook.

## Index of current decisions
1. `0001-no-separate-backend.md` — Next.js + Route Handlers/Server Actions, no Nest/.NET.
2. `0002-availability-concurrency.md` — Postgres RPC owns availability, not app reads.
3. `0003-idempotency-patterns.md` — Idempotency keys on every public write.
4. `0004-rls-roles-single-lodge.md` — JWT claim, three roles, deny-by-default RLS.
5. `0005-media-placeholder-manifest.md` — TS manifest + replaceable placeholders.
6. `0006-admin-content-vs-structural-split.md` — Edit content vs instantiate templates.
7. `0007-shadcn-admin-only.md` — shadcn confined to `/app/(admin)/*`.
8. `0008-i18n-readiness.md` — Architecture i18n-ready, launching one language (variation 8a).
9. `0009-analytics-taxonomy.md` — Provider-neutral event taxonomy.
10. `0010-design-tokens-layer.md` — Tokens own `.design/tokens/`, Tailwind consumes them.
11. `0011-design-refs-curation.md` — Why these design references, not others.
12. `0012-testing-strategy.md` — Three-layer testing strategy; concurrency tests required.
13. `0013-environment-validation.md` — Boot-time Zod schema; fail-fast on invalid/missing env vars.
14. `0014-image-optimization-strategy.md` — `next/image` primary, Supabase transforms secondary, placeholder workflow.

## How to add an ADR
1. Don't silently diverge from defaults. Write the ADR **before** acting.
2. `lead-architect` reviews.
3. Records of exceptions are part of the system; they are not deleted once resolved.