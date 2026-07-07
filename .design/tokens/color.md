# Color tokens

> Source of truth. Tailwind `@theme` consumes via the bridge. `brand-system/SKILL.md` interprets these semantically.

## Palette families

### Organic greens (foliage)
- `--color-leaf-900: #14250f` deepest shadow under canopy
- `--color-leaf-700: #1f3d18` primary deep green — body text on light backgrounds, hero overlays
- `--color-leaf-500: #3a6b2c` mid foliage — primary accent (CTA on light), brand chroma
- `--color-leaf-300: #7ba66a` foliage highlight — interactive hover state
- `--color-leaf-100: #e8efd2` soft sage wash — backgrounds for calm sections

### Clay terracotta (warmth, pots, earth)
- `--color-clay-900: #3d1f12`
- `--color-clay-700: #6b3a22`
- `--color-clay-500: #b5663f` secondary accent — warm complementary to leaf
- `--color-clay-300: #d59070`
- `--color-clay-100: #f3e1d3`

### Warm wood (architecture, framing)
- `--color-wood-900: #2a1b10`
- `--color-wood-700: #4a3322`
- `--color-wood-500: #7a5a3a` tertiary accent, framing, dividers
- `--color-wood-300: #b59a78`

### Warm neutrals (canvas, stone, sand)
- `--color-canvas: #f6f1ea` primary background — warm cream, never SaaS white
- `--color-canvas-raised: #fbf6ef` raised surface
- `--color-stone-700: #544a3e` secondary body text
- `--color-stone-500: #7c7160` muted/placeholder text
- `--color-stone-300: #b4a899` borders and dividers
- `--color-ink: #1c1812` near-black for headings (warm, not zinc)

## Semantic roles
- `--bg-page: var(--color-canvas)` default page background
- `--bg-raised: var(--color-canvas-raised)` cards, panels
- `--fg-strong: var(--color-ink)` headings
- `--fg-body: var(--color-stone-700)` body text
- `--fg-muted: var(--color-stone-500)` metadata, captions
- `--accent: var(--color-leaf-500)` primary brand accent
- `--accent-warm: var(--color-clay-500)` warm accent
- `--divider: var(--color-stone-300)`
- `--cta-primary-bg: var(--color-leaf-500)` reservation CTA on light backgrounds
- `--cta-primary-fg: var(--color-canvas)`
- `--hero-overlay: rgba(20, 37, 15, 0.42)` readable text over hero imagery

## Intent
- The page never feels SaaS-gray. Body background is warm canvas.
- Accents are predominantly green (the experience is nature-first); clay is used sparingly for warmth (CTA states, key highlights), never as the primary surface.
- Hero overlays use a deep-leaf tint, not black.
- Dark mode (if shipped) inverts canvas to a warm dark (`--color-leaf-900` family) — not zinc/slate. Spec in a future ADR.

## Anti
- Don't use cool grays, blues, or system palette defaults.
- Don't introduce a sixth color family without an ADR.