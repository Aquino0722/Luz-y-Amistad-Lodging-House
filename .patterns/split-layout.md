# Pattern — Split layout

## Purpose
Alternate visual and textual beats across a long scroll. Create storytelling rhythm by pairing prose with imagery — the most-used shape on inner pages.

## Structure
- Two-column on `--bp-lg`+: one column media (image, gallery slot, short video), one column text (eyebrow + heading + body + optional CTA).
- Single column under `--bp-lg`. Image first or text first per beat; alternate across the page for rhythm.
- Vertical alignment center; generous `--space-2xl` between adjacent splits.

## Constraints
- No 3-column splits. The third "column" kills quiet-luxury legibility.
- Media side obeys `.patterns/gallery.md` for alt/lazy/z-index.
- Text side obeys typographic hierarchy: eyebrow → display heading → body; no body text in display serif.
- When the media side is a video, audio is off by default with an explicit toggle.

## Common mistakes
- Tight spacing between splits — loses the calm pacing.
- Both columns fighting for attention (animated media + animated text + parallax) — attention overload.
- Using display serif for body — small-size readability collapse.
- Static media not styled against the page — looks pasted, not composed.

## Reuse guidelines
- Variants: **media-left**, **media-right**, **full-bleed-pair** (the media extends to the viewport edge with text in `--container-content`).
- The most reusable pattern on the site. Consumes `.design/tokens/{spacing,typography,motion}.md`, `.skills/cinematic-motion` (per-beat reveal), `.skills/brand-system`.