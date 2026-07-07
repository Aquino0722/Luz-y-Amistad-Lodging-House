# Project memory — `.context/`

Shared memory for all agents. Read before any design or domain task.

## Files

- `project-brief.md` — what the product is, who it serves, the experience it sells, the non-negotiable stance.
- `glossary.md` — domain terms (package, room, experience, service) with precise definitions.
- `conventions.md` — code conventions summary. Authoritative rules live in `.rules/code-conventions.md`; this file points there and adds project-specific notes.

## Conventions

- Each file in `.context/` is a single source for one topic. Do not split a topic across files; do not duplicate a topic that already has a home elsewhere.
- `.context/` is **memory**, not **rules**. If something must be enforced, it belongs in `.rules/`. If something must be explained as a decision, it belongs in `.decisions/`.