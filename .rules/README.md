# `.rules/` — Executable checklists

Each file in `.rules/` is an **actionable checklist** that `quality-guardian` runs before declaring a task *Done*. They are not essays. They are not tutorials. They are contracts.

## How to use
- Every checklist item is binary (pass / fail).
- If an item does not apply to the task, mark it `n/a` with a one-line reason. Do not silently skip.
- A rule fails the task iff the failing item is **applicable** and cannot be fixed before merge.

## Files
- `security.md` — RLS, secrets, validation duplication, PII in logs.
- `concurrency-idempotency.md` — RPC locking, idempotency keys, optimistic locking, webhook dedup.
- `media-placeholders.md` — Manifest discipline, placeholder spec, brand-respecting placeholders.
- `performance-cwv.md` — Core Web Vitals, `next/image`, `next/font`, code-split motion, RSC default.
- `accessibility.md` — WCAG AA, focus, motion-reduce, contrast, semantics.
- `seo.md` — Metadata API, sitemap, robots, JSON-LD, hreflang readiness.
- `code-conventions.md` — Naming, Server vs Client components, import order, RPC patterns.
- `i18n.md` — No string literals in JSX, helpers for date/currency, alt from manifest.
- `analytics.md` — Event names from taxonomy only, privacy contract, funnels wired.
- `motion-discipline.md` — Motion respects reduced-motion, no transform under reduce, GPU-friendly.
- `testing.md` — Required test coverage for data/auth/availability and framework locations.
- `env-validation.md` — Boot-time env-var schema, `.env.example` sync, fail-fast behavior.

## Cross-cutting
When a rule references a skill (e.g. `.rules/accessibility.md` → `.skills/cinematic-motion/SKILL.md`), the skill teaches *how*; the rule says *what to verify*. Do not duplicate the *how* inside the rule.

## Adding a rule
Rules are added when a verification contract is reusable across multiple tasks, not for one-off concerns. One-off concerns belong in a playbook step or a code review comment.