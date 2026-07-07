# Pattern — Hero

## Purpose
The home page's first beat. Tran sports the visitor into the Sacred Valley and the lodge's stance *before* reading. Sells the experience, not the room.

## Structure
- Scene plane: full-bleed drone-approach video (or poster), `--elevation-scene`.
- Overlay text plane: eyebrow label + display headline + a single primary CTA. Read from the bottom-left third (golden composition).
- Scroll plane: anchored to ScrollTrigger; scrolling scales the scene slightly (subtle), reveals the next section over it (pinned transition).
- Accessibility strip: ambient audio toggle (off by default) and reduced-motion fallback to a static poster image.

## Constraints
- No more than two text elements + one CTA on the overlay.
- No autoplay with audio.
- Hero height min 80vh desktop, 70vh mobile.
- Hero text contrast ≥ 4.5:1 over the video at any frame; use `--hero-overlay` scrim with adaptive opacity.
- The hero's motion language follows `.skills/cinematic-motion/SKILL.md` precisely.

## Common mistakes
- Cramming four beats (eyebrow + headline + subhead + two CTAs) — kills calm.
- Heavy midload animations on first paint — ruins LCP.
- Default CSS easings on reveals — too weak.
- Forgetting the `prefers-reduced-motion` static fallback.
- Hardcoded video path — bypasses the media_manifest (violates `.rules/media-placeholders.md`).

## Reuse guidelines
- The hero is a single pattern; it is not repeated across pages. Inner pages use `split-layout.md` for their header beats.
- Consumes `.design/tokens/{color,motion,typography,z-index}.md`, `.skills/brand-system`, `.skills/cinematic-motion`, `.skills/media-manifest`.
- Variants tolerated: "drone-approach" (default), "deer-on-balcony" (peaceful still poster with subtle Ken Burns for stays landing pages if video unavailable). A new variant requires an ADR.