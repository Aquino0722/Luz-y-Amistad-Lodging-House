# `.skills/` — Custom project skills

This folder holds the project's **proprietary knowledge**. It is separate from `.agents/skills/` (externally-installed skills tracked by `skills-lock.json`) to allow the system to be portable and not be overwritten by skill-registry updates.

## Difference from other layers
- Skills here teach *language and philosophy*. The *values* (tokens, palettes) live in `.design/tokens/`; skills *interpret* them.
- Skills here reference `.rules/*` for verification, never restate rules.
- Skills here reference `.patterns/*` for component contracts, never duplicate them.

## How to consume
A subagent loads the skill by reading the SKILL.md. Skills are invoked by `opencode`'s skill system; they are not imported into source code.

## Skills list
- `brand-system` — the lodge's visual identity (palette interpretation, voice, do/don't).
- `luxury-hospitality-ui` — philosophy of premium hospitality UI (composition, whitespace, photography, premium interactions).
- `cinematic-motion` — the project's motion language; uses GSAP/Motion/Lenis skills externally for APIs.
- `media-manifest` — the placeholder-to-real media architecture and discipline.
- `supabase-reservations` — Postgres RPC patterns for availability + RLS.
- `idempotency-concurrency` — idempotency keys, optimistic locking, webhook dedup.
- `hospitality-copywriting` — the project's brand voice and microcopy.
- `admin-content-model` — content-vs-structural split, optimistic-locking UX, uploads.
- `product-analytics` — provider-neutral event taxonomy.

## Path convention
Each skill lives at `.skills/<skill-name>/SKILL.md`. Additional reference files inside the skill's folder are allowed when they are large (excluded templates).

## Anti
- A skill is never a tutorial dump. It is a *language* for the project.
- A skill never duplicates a rule or pattern; it links to it.
- A skill's code snippets are illustrative; production scaffolds live in `.blueprints/`.