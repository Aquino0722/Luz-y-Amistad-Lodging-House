# `.design/` — Design system source

This directory owns the **philosophy and source of truth** for the project's design system: curated references (principles, not copies) and design tokens (semantic values consumed by Tailwind v4 and motion code).

## Structure
- `index.md` — this file.
- `principles.md` — the design manifesto of the project (one page).
- `refs/` — curated design references with a uniform brief (`0001` lists the set).
- `tokens/` — design token source files (see `0010-design-tokens-layer.md`).

## How this fits the system
- `AGENTS.md` points here. ADRs in `.decisions/` justify each layer's existence.
- `.skills/brand-system`, `.skills/luxury-hospitality-ui`, and `.skills/cinematic-motion` **consume** `.design/refs/` and `.design/tokens/`. They do not restate them.
- `.rules/accessibility.md`, `.rules/performance-cwv.md`, `.rules/motion-discipline.md` verify that consumers respect tokens and motion language. They do not redefine them.

## Editing
- Adjust tokens here when values change. **Never** bypass tokens by inserting raw numbers in components.
- Add a reference only by amending `0011-design-refs-curation.md` and adding a `refs/*.md` brief following the four-section template.
- `principles.md` should be ≤ 1 page. Anything longer has outgrown this location and should live in a skill.