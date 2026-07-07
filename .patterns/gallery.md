# Pattern — Gallery

## Purpose
A meditation on the lodge through imagery. Lets the visitor *tour the place* without leaving the page. Not a grid of thumbnails; a curated visual rhythm.

## Structure
- A scrollable narrative with varied aspect ratios, alternating full-bleed (`--container-bleed`) and inset (`--container-content`) shots.
- Optional lightbox overlay (`--elevation-overlay`) opened by `gallery_open` analytics event.
- Each image slot has alt text from the manifest slot spec.
- Lazy-loaded with native lazy + `next/image` `sizes` heuristic. Priority only on the first image when it is the LCP.

## Constraints
- No masonry without a labelled semantic list underneath (screen readers must read the gallery as a list of figures).
- Lazy-loading is required for everything past the first viewport.
- Lightbox keyboard navigation: Esc closes, ◀ ▶ navigate, focus returns to the originating thumbnail on close.
- Reduced-motion: cross-dissolves only, no entrance choreography.

## Common mistakes
- Uniform grid of identical aspect ratios — reads as catalog, not gallery.
- Empty/hardcoded alt strings — i18n + manifest violation.
- Lightbox that doesn't return focus — accessibility failure.
- Heavyweight motion on every image entrance — break INP.

## Reuse guidelines
- Variants: **storytelling gallery** (homepage hero narrative), **package gallery** (within a package's media section), **experience gallery** (within experience detail). Same shape, different scoped alt namespace and analytics context.
- Consumes `.skills/media-manifest`, `.skills/cinematic-motion` (reveal portion), `.rules/accessibility.md` (focus management), `.rules/performance-cwv.md`.