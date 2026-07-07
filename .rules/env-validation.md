# `.rules/env-validation.md`

> **Single source of truth for:** the executable env-var validation checklist.
> **Does NOT own:** the boot-time schema implementation (`.blueprints/env.ts.bp`) or security rules about secrets (`.rules/security.md`).
> **Authoritative adjacent documents:** `.decisions/0013-environment-validation.md`, `.blueprints/env.ts.bp`, `.rules/security.md`.

Applies to: any task introducing a new environment variable, secret, or server-only configuration.

## Philosophy
The server must refuse to boot if its required environment is invalid or incomplete. Fail fast, fail loud, fail structured.

## Required checks
- [ ] Every required env var is declared in the boot-time Zod schema (`/src/lib/env.ts` via `.blueprints/env.ts.bp`).
- [ ] Every required env var has a corresponding entry in `.env.example` with a placeholder, never a real value.
- [ ] Server-only secrets are never referenced from client code or `NEXT_PUBLIC_*` variables.
- [ ] The schema validates shape (URL format, minimum length, UUID where applicable), not just presence.
- [ ] Missing or invalid required vars cause the process to exit on boot with a clear, structured error.
- [ ] Optional provider-specific secrets (analytics, rate-limit KV) are validated only when that provider adapter is registered.

## Consequences of violation
- Direct `process.env.X` reads outside the validated schema are forbidden.
- No empty-string defaults for required secrets.
- No late validation ("first use"). Validation runs at import/boot time.

## Veto
`quality-guardian` blocks Done on any task that introduces an env var without adding it to the schema, `.env.example`, and the relevant blueprint/ADR. See ADR `0013-environment-validation.md`.