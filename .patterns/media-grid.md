# Pattern — Media grid

## Purpose
Display a coherent set of imagery (room photos, experience gallery, lodge tour) in a structured but warm grid. Less narrative than the gallery pattern; more focused on a single subject.

## Structure
- Asymmetric grid (12-col base) with images of varying spans, e.g. `[8,4] / [4,8] / [6,6]`. Avoid uniform tiles.
- Each tile: `next/image` with `sizes` reflecting the column span.
- Optional hover lift (`--shadow-md`, `--dur-fast` ease-out, scale `1.01` — never more).
- Tap / click opens the relevant lightbox (per `gallery.md`).

## Constraints
- Grid must remain a single semantic `<ul>`/`<ol>` of figures for screen reader legibility (`<figure>` + `<figcaption>`).
- No tiles with empty alts — `.rules/i18n.md`.
- Hover lift gated behind `@media (hover: hover) and (pointer: fine)`.
- Required reduced-motion: lifts collapse to no transform.

## Common mistakes
- Symmetric grid (3×3 identical) — reads as catalog, not curated.
- Heavy entrance choreography on every tile — INP pain.
- Missing `<figcaption>` — accessibility and warmth loss.
- `sizes` omitted — `next/image` cannot pick the right source.

## Reuse guidelines
- Variants: **room grid** (one room, multiple angles), **experience grid** (a trek's stations), **lodge intro grid** (overview). Same shape; different scope.
- Consumes `.skills/media-manifest`, `.design/tokens/{spacing,motion,shadows}.md`, `.patterns/gallery.md` (for lightbox contract), `.rules/accessibility.md`.