# ADR 0013 — Environment validation (fail-fast)

## Context
The project depends on several environment variables (Supabase URL/keys, site URL, analytics secrets). Missing or invalid env vars discovered at runtime cause cryptic failures. The frontend is never a security boundary, but the server must refuse to boot if its required secrets are absent or malformed.

## Decision
Use a single **boot-time env schema** (Zod) that validates `process.env` when the server starts. If validation fails, the process exits immediately with a clear, structured error message.

### Required variables (production)
- `NEXT_PUBLIC_SUPABASE_URL` — valid HTTPS URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — non-empty, min length.
- `SUPABASE_SERVICE_ROLE_KEY` — non-empty; must differ from anon key.
- `NEXT_PUBLIC_SITE_URL` — valid URL.
- `IDEMPOTENCY_SALT` — random string used to hash idempotency keys for analytics; min 32 chars.

### Optional variables
- Analytics provider secrets (only if that adapter is registered).
- Rate-limit Redis/KV URL (only if that adapter is registered).

### Schema behavior
- Runs in `next.config.js` or a top-level `/src/lib/env.ts` imported by server-only modules.
- `NEXT_PUBLIC_*` vars are validated for shape only (presence, URL format). Their secrecy is not required.
- Server-only keys are validated for presence and that they do not appear in client bundles.
- No defaults for required production secrets. Missing === crash.

## Consequences
- Production boot failures are explicit and fast.
- No runtime "undefined is not a string" errors caused by missing env vars.
- Adds one more file to update when a new secret is introduced.

## Anti-patterns
- Reading `process.env.X` directly throughout the codebase.
- Providing empty-string defaults.
- Validating env vars only when they are first used.

## How-to home
`.rules/env-validation.md` + `.blueprints/env.ts.bp`.