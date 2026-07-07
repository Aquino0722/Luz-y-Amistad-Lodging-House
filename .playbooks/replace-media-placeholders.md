# Playbook — Replace media placeholders with real assets

## Goal
Swap placeholder media for final, real assets without touching component code.

## Owner
`experience-engineer` coordinates; may involve the owner via admin panel.

## Before starting
- Read `.skills/media-manifest/SKILL.md` and `.decisions/0005-media-placeholder-manifest.md`.
- Read `.rules/media-placeholders.md`.

## Steps
1. **Receive the asset.**
   - Compare against the slot spec (dimensions, aspect ratio, max weight, format, duration for video).
   - Reject with spec mismatch notes if it doesn't match.

2. **Process the asset.**
   - Optimize images to AVIF/WebP.
   - Compress video to the target spec (≤8 MB for hero, per slot).
   - Generate poster image for hero video.

3. **Upload to Supabase Storage or `/public/media/`.**
   - Public-facing assets: `public-media` bucket or `/public/media/real/`.
   - Use consistent path naming, e.g. `/media/real/hero-drone.webm`.

4. **Update the manifest.**
   - Change `src` to the final path.
   - Set `isPlaceholder: false`.
   - Keep the spec intact.
   - **Do not change component code.** If the animation timing is off, the placeholder was not spec-matched or the manifest spec needs updating (ADR-worthy).

5. **Update alt text if needed.**
   - If the real asset changes meaning, update the `altKey` translation in the namespace, not a literal in the component.

6. **Verify.**
   - Check all breakpoints.
   - Re-run reduced-motion fallback.
   - Re-check LCP/CLS.
   - Confirm the `isPlaceholder` count decreased by exactly the number of replaced assets.

7. **Archive or remove old placeholder.**
   - Remove from `/public/media/placeholders/` once no longer referenced.

## Gates
- [ ] `media-placeholders.md`: spec match, manifest update only, no component src literals.
- [ ] `performance-cwv.md`: new assets do not regress LCP/CLS.
- [ ] `accessibility.md`: alt text updated if meaning changed.

## Done
`quality-guardian` signs off for public-site impact; admin-only media swaps may be lower priority but still follow the same spec discipline.