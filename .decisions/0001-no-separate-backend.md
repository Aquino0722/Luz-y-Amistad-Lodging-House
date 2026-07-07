# ADR 0001 — No separate backend

## Context
The product needs: a public marketing site, a reservation request flow, an admin panel for a non-technical owner, and atomic inventory management. The team works through AI coding agents (Claude Code, Cursor, OpenCode). Bandwidth is finite; context per task matters.

## Decision
Implement **everything** inside Next.js (App Router) on Vercel:
- Public UI as Server Components by default.
- API surface as Route Handlers (`/app/api/...`) and Server Actions.
- Supabase (Postgres, Auth, Storage) as the only persistence/auth/storage layer, consumed via the JS/TS SDK from the Next.js server.
- No Node/Nest/.NET service. No separate backend language.

## Consequences
- One deploy target (Vercel), one language (TS), one runtime contract.
- AI agents carry one mental model: less duplication, faster task ramp-up.
- Concurrency is solved in Postgres (RPC + locking), not by server language choice — see ADR `0002`.
- If a heavyweight background process ever appears (e.g. a dedicated WhatsApp service), add a **small Node-sidecar** reusing the same TS contracts. Never a different-language backend.

## Alternatives considered
- **Separate NestJS API.** Adds a second codebase, second deploy, second language mental model, and zero additional capability beyond what Vercel Functions + Server Actions provide for this domain. Rejected.
- **.NET backend.** Worse TS/Supabase tooling; introduces a second language for AI agents. Rejected.
- **Separate Node service even today.** Premature modularization rejected; revisit if a concrete need Vercel cannot meet emerges.