# `.design/tokens/` — Source of truth

This folder owns the canonical tokens. A derived bridge emits:
- `src/styles/tokens.css` — `@theme` block consumed by Tailwind v4.
- `src/styles/tokens.ts` — typed const object consumed by motion/server/JSON-LD code.

Editing the bridge directly is forbidden. Edit the source files here; regenerate (or, in early stages, hand-sync) the bridge files.

## Files
- `color.md` — palette and semantic roles.
- `typography.md` — type scale, families, weights, line heights.
- `spacing.md` — spacing scale and usage intent.
- `radius.md` — corner radii and where each is used.
- `shadows.md` — shadow tokens.
- `elevation.md` — elevation/z separation.
- `motion.md` — durations and easings; the source for cinematic-motion compatibility.
- `breakpoints.md` — viewport breakpoints.
- `containers.md` — container widths.
- `z-index.md` — z-index scale.

## Conventions
- Each token has a name, value, and **intent** (when to use it).
- Raw values in components bypass tokens and are forbidden — enforced by `.rules/code-conventions.md`.
- Tokens are namespaced: `--color-*`, `--space-*`, `--ease-*`, `--dur-*`, `--z-*`, etc.
- Brand-specific tokens (palette) live here, not in `brand-system/SKILL.md`. The skill *interprets* the palette semantically; the values live here.