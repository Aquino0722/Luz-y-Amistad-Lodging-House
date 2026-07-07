# Conventions (project memory)

This file is **memory**, not enforcement. Authoritative rules live in `.rules/code-conventions.md`. This file only records project-specific notes not covered there.

## Product stance
- Don't sell rooms. Sell the experience.
- Custom UI everywhere on the public site. shadcn only inside `/app/(admin)/*`.
- Motion is cinematic, never decorative. Follow `.skills/cinematic-motion/SKILL.md`.

## Folder stance
- Public site: `/app/(site)/...`.
- Admin: `/app/(admin)/...` (own layout, shadcn-allowed).
- API surface: Route Handlers in `/app/api/...` for webhooks and idempotency-sensitive endpoints; Server Actions for form mutations.

## Data stance
- Client Supabase TS directly; no ORM layer (see ADR `0001`).
- All public writes through RPC `SECURITY DEFINER` with locks. Never trust app-side reads for availability.
- Zod at both edges (form widget + server).

## Names
- Files: `kebab-case.ts`; components `PascalCase.tsx`; hooks `useThing.ts`; RPC `snake_case` in SQL, `camelCase` wrapper in TS.
- Server Components by default; `'use client'` only for interactivity, motion, or state.

## Anything that should be enforced
Belongs in `.rules/`. Don't sneak rules into prose here.