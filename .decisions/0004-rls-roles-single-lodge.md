# ADR 0004 — RLS, three roles, deny-by-default

## Context
The lodge is **single-tenant**: one lodge, one owner, internal staff at most. There is no multi-lodge SaaS scenario on a foreseeable horizon. We still need a clean auth boundary between anonymous visitors, the public catalog, and the admin who can mutate state.

## Decision
Three roles, expressed as a JWT claim `user_role` set in Supabase Auth `raw_app_meta_data` by a post-confirmation trigger (owner onboarding is manual via admin SQL, not self-service):

| Role | Reads | Writes |
|---|---|---|
| `anon` | All **published** content (packages, experiences, services, blog posts, contact, social). No inventory internals, no reservation rows, no admin content. | Reservation creation **only** via the public RPC (which itself holds `user_role`-independent brokerage). |
| `authenticated` | Reserved for guest portal futures. Today: **deny-by-default**. | None today. |
| `admin` | Everything. | CRUD on content, packages, experiences, services, blog, SEO, site content, inventory, and reservation status. |

RLS is **enabled on every table, deny-by-default**, with explicit policies added only where access is intended. "Lookup" tables are not exempt. Frequently-mutated state (inventory, reservations) is written exclusively by `SECURITY DEFINER` RPCs; the tables themselves carry admin-only policies.

Storage buckets follow the same model: `public-media` (read public, write admin only) and `admin-uploads` (admin only), with MIME/size/dimension rules enforced at the app boundary and re-verified in Storage.

## Consequences
- Even a leaked anon key cannot mutate inventory: only the RPC can, and the RPC enforces availability rules internally.
- All new tables require an explicit policy (and a test) before merge — see `.rules/security.md`.
- Adding a 4th role is a one-line trigger change + policy updates; no schema migration.

## Alternatives considered
- **Multi-tenant schema with `tenant_id`.** Premature for a single lodge; adds complexity to every query. Rejected.
- **Auth-by-app-only, no RLS.** The app is never the sole barrier; see ADR `0001` spirit. Rejected.
- **More than three roles today.** No. We add roles only when a real boundary appears.

## How-to home
`.skills/supabase-reservations/SKILL.md` (RLS chapter) + `.blueprints/rls-policy.sql.bp`. Verification: `.rules/security.md`.