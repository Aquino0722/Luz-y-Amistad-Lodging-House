# `.blueprints/` — Code scaffolds

Concrete, copy-paste-ready scaffolds. Each `.bp` file is **representative code** that satisfies one or more rules in `.rules/` and one or more patterns/ADRs. They are not full implementations; they are starting points that an agent fills in with project specifics.

## Naming
- `*.bp` suffix marks a blueprint (not a live file). Importing a blueprint means **copying** its content into `src/...` and adapting it; never importing the `.bp` file itself.

## How to use
1. Read the relevant pattern (`.patterns/`) or skill (`.skills/`) to know **what** you are building.
2. Copy the blueprint as a starting file under `src/...`.
3. Replace project placeholders (`PKG`, `domain`, etc.) and extend.
4. Run the applicable `.rules/*` checklist on the result.
5. `quality-guardian` signs off before Done.

## Files
- `route-handler.ts.bp` — public write Route Handler with Zod + idempotency key + rate-limit hook.
- `server-action.ts.bp` — form mutation Server Action with Zod + RPC wrapper.
- `rpc-availability.sql.bp` — `request_reservation` PL/pgSQL function (FOR UPDATE + idempotency gate).
- `rls-policy.sql.bp` — deny-by-default RLS policy template per role.
- `zod-schema.ts.bp` — Zod schema shared between client and server.
- `media-slot.ts.bp` — manifest slot type + an example slot.
- `admin-content-row.sql.bp` — content row with optimistic-locking `version`.
- `analytics-event.ts.bp` — typed event emitter hook honoring the taxonomy enum.
- `i18n-namespace.ts.bp` — translation namespace structure for i18n helpers.
- `supabase-server-client.ts.bp` — single shared Supabase server client (SSR-safe cookie handling).
- `env.ts.bp` — boot-time Zod env-var schema with fail-fast behavior.
- `rate-limit.ts.bp` — rate-limit adapter contract + in-memory fallback (not for production).
- `media-component.tsx.bp` — example media component consuming a `MediaSlot` with reduced-motion fallback.
- `format-currency.ts.bp` — `formatCurrency` and `formatDate` helpers wrapping `Intl`.
- `use-t.ts.bp` — minimal type-safe translation hook for the single-language launch.

## Anti
- Blueprints are not authoritative **rules**. A blueprint that diverges from a rule is a bug to fix in the blueprint, not a license to bypass the rule.
- Blueprints are not a substitute for skills/patterns. Without reading the skill, the blueprint's *why* is invisible and the agent may misuse it.