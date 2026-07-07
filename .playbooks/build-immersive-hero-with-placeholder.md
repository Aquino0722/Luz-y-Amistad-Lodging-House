# Playbook — Build immersive hero with placeholder

## Goal
Build the homepage hero with drone-approach scroll animation, using a placeholder video that respects the media manifest and brand. No real video required.

## Owner
`experience-engineer` (primary), with `platform-engineer` only if a server-side manifest fetch is needed.

## Before starting
- Read `.patterns/hero.md`.
- Read `.skills/cinematic-motion/SKILL.md` (hero sequencing) and `.skills/media-manifest/SKILL.md`.
- Read `.rules/motion-discipline.md`, `.rules/performance-cwv.md`, `.rules/accessibility.md`, `.rules/media-placeholders.md`, `.rules/i18n.md`.

## Steps
1. **Declare the manifest slot.**
   - Add `hero.drone` to `src/media/manifest.ts` following `.blueprints/media-slot.ts.bp`.
   - Spec: 1920×1080, 16:9, ≤8 MB, formats mp4/webm, duration ~18 s.
   - `isPlaceholder: true`.
   - `altKey` from the translation namespace (no literal).

2. **Create placeholder asset.**
   - Generate or obtain a free-license webm/mp4 clip matching the spec.
   - If no video is available, use a brand-colored canvas sequence or a still poster fallback.
   - Place at `/public/media/placeholders/hero-drone-placeholder.webm`.

3. **Build the hero component.**
   - Create a Client Component (because scroll-driven animation).
   - Consume the slot via the manifest. No hardcoded `src`.
   - Structure: scene plane (video), overlay plane (eyebrow + heading + CTA), scroll plane (ScrollTrigger pin + scrub).
   - Use Lenis integration with ScrollTrigger (per cinematic-motion skill and external gsap-scrolltrigger skill).
   - Add reduced-motion static poster path.

4. **Wire text content.**
   - Add `hero.*` keys to the translation namespace (`.blueprints/i18n-namespace.ts.bp`).
   - No literal strings in JSX.

5. **Add CTA and tracking.**
   - Primary CTA scrolls to the packages section or opens reservation flow.
   - Emit `cta_click` with placement `'hero'` and variant `'primary'` per `.skills/product-analytics/SKILL.md`.

6. **Test.**
   - Toggle OS reduced motion: hero should fall back to static poster, no transform-based motion.
   - Test on mid-tier mobile: no jank during scroll scrub.
   - Verify LCP target (per `.rules/performance-cwv.md`).

## Gates (do not skip)
- [ ] `media-placeholders.md`: slot declared, component consumes manifest, no hardcoded src.
- [ ] `motion-discipline.md`: reduced-motion path exists, GPU-only transforms.
- [ ] `accessibility.md`: focus management, visible focus, no autoplay audio.
- [ ] `performance-cwv.md`: LCP ≤ 2.5 s, motion libs dynamically imported.
- [ ] `i18n.md`: no string literals in JSX.

## Done
`quality-guardian` signs off before marking task Done.