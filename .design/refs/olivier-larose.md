# Reference — Olivier Larose

## Strengths
- Scroll-driven narrative with three-dimensional staging: depth, parallax, camera-like movement.
- Use of WebGL/shaders selectively — never as decoration.
- Strong sense of *scene* over *page*.
- Smooth in/outs, camera framing, and matched-cut transitions.

## Principles
1. Treat a long scroll as a film sequence — each section is a shot.
2. Depth hints (parallax, scale) should serve composition, not display library features.
3. Matched transitions — never visually "stack" unrelated shots.
4. Performance is non-negotiable; WebGL respects reduced-motion and device limits.

## What NOT to copy
- Shader-heavy scenes that require dedicated engineering beyond what this project needs.
- Auteur-grade motion that fights the legibility of a hospitality call-to-action.
- Long pre-loaders — unacceptable on a marketing site.

## How to adapt to Luz y Amistad
- Hero is staged as a sequence: drone approach → settle → reveal → CTA. Pacing documented in `.skills/cinematic-motion/SKILL.md`.
- Parallax is subtle, narrative, and reduced-motion-aware. Physics-driven where it helps; otherwise cut.
- WebGL is **not** the default; considered only for hero if motion-in-CSS is insufficient, and then behind a feature flag with a reduced-motion fallback.