# ADR 0010 — Design tokens layer own `.design/tokens/`

## Context
Tailwind v4's `@theme` directive is excellent for resolving design tokens into utilities. But tokens are not only a Tailwind concern. Motion code (GSAP/Motion easings, durations), server-side code (rarely: token-aware JSON-LD), documentation, and future non-Tailwind consumers all need to read the same values without dragging Tailwind config.

## Decision
A dedicated `.design/tokens/` directory owns the canonical tokens, one category per file:
`color`, `typography`, `spacing`, `radius`, `shadows`, `elevation`, `motion`, `breakpoints`, `containers`, `z-index`.

Each token file documents the **why** (semantic intent), the **value(s)**, and the **consumption rules** (e.g. "use `--space-md` for default card padding").

A single generated bridge emits two artifacts for consumption:
- `src/styles/tokens.css` — `@theme` block consumed by Tailwind v4.
- `src/styles/tokens.ts` — typed const object consumed by motion/server code.

The token source (`.design/tokens/*.md`) is the source of truth; the bridge files are committed but marked as derived. Editing the bridge directly is forbidden.

## Consequences
- A new token is added in one place semantically, then surfaces everywhere.
- Motion easings and CSS transitions share the same source → consistent temporal language (see `.skills/cinematic-motion/SKILL.md`).
- Documentation lives with the token, lowering drift.
- One extra generation/commit step; accepted.

## Alternatives considered
- **Tailwind config only.** Couples all consumers to Tailwind; motion/server code can't read it cleanly. Rejected.
- **CSS variables only, no docs.** Loses semantic rationale; team drifts. Rejected.
- **Style Dictionary / external tool.** Adds build tooling for too little gain at this scale. Noted as future option if tokens multiply.

## How-to home
`.design/tokens/` (source) + `src/styles/tokens.{css,ts}` (bridge). Verification: `quality-guardian` checks token references resolve against `.design/tokens/`.