# `.agents/subagents/` — Project subagent definitions

Five subagents. Each file defines:
- **Role** — what this agent is responsible for.
- **Boundaries** — what it does NOT do.
- **Context** — what it loads.
- **Handoffs** — who it collaborates with.
- **Sign-off contract** — whether it can declare Done alone or needs `quality-guardian`.

The orchestrator (lead-architect) is the default entry point for any brief that touches multiple domains. Specialists are direct-entry for narrow briefs that scope clearly to one domain.

## Files
- `lead-architect.md`
- `experience-engineer.md`
- `platform-engineer.md`
- `admin-engineer.md`
- `quality-guardian.md`

Only `quality-guardian` has veto. See `AGENTS.md` §4.