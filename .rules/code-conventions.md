# `.rules/code-conventions.md`

> **Single source of truth for:** naming, component boundaries, import order, and code-style rules.
> **Does NOT own:** security rules (`.rules/security.md`), testing rules (`.rules/testing.md`), or env validation (`.rules/env-validation.md`).
> **Authoritative adjacent documents:** `.rules/security.md`, `.rules/testing.md`, `.rules/env-validation.md`, `.blueprints/supabase-server-client.ts.bp`.

Applies to: all source code in the repo.

## Files and names
- [ ] Files: `kebab-case.ts`; components `PascalCase.tsx`; hooks `useThing.ts`.
- [ ] RPC SQL functions `snake_case`; TS wrappers `camelCase`.
- [ ] One default export per module file where possible; named exports otherwise — no mixing without reason.
- [ ] No `index.ts` barrel re-exports unless the folder is a true public API boundary.

## Components
- [ ] Server Components by default.
- [ ] `'use client'` directive only at the top of files that genuinely need state, events, motion, or browser APIs.
- [ ] No client-only logic imported into a Server Component (read the import graph).
- [ ] No `'use client'` boundary covering a whole page when only a leaf needs it — push the boundary down.

## Imports
- [ ] Import order: external → alias `@/` → relative. Within a group, alphabetical.
- [ ] No circular imports between modules.
- [ ] No importing from `app/(admin)/*` into `app/(site)/*` or vice versa.

## Data
- [ ] All public writes through RPC `SECURITY DEFINER` (ADR `0002`).
- [ ] All inputs validated with Zod at the server boundary (ADR rule in `.rules/security.md`).
- [ ] Supabase server client created through a single shared helper module; no per-file client construction.

## Styling
- [ ] Tailwind classes only; no inline `style={{}}` for non-dynamic values.
- [ ] Design tokens referenced through Tailwind theme keys (driven by `.design/tokens/`).
- [ ] No `!important` in component code without a one-line reason comment.

## Comments
- [ ] **No explanatory comments unless explicitly requested by the user.** Names and structure should explain the code.
- [ ] Where a non-obvious decision is encoded in code, link to the ADR instead of restating it.

## Veto
`quality-guardian` blocks Done on any failing applicable item.