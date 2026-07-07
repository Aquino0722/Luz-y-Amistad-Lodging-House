---
name: cinematic-motion
---

# Skill — Cinematic Motion

> **Single source of truth for:** the project's cinematic motion language — pacing, sequencing, reveals, transitions, Lenis usage, motion accessibility.
> **Does NOT own:** GSAP/Motion/Lenis API tutorials (external skills), raw token values (`.design/tokens/motion.md`), brand visual identity (`.skills/brand-system/SKILL.md`), or component contracts (`.patterns/`).
> **Authoritative adjacent documents:** `.design/tokens/motion.md`, `.rules/motion-discipline.md`, external skills (`gsap-react`, `gsap-scrolltrigger`, `framer-motion-animator`, `emil-design-eng`).

This skill defines the **project's motion language**. It does not teach GSAP, Motion, Lenis — those APIs are covered by the external skills (`gsap-react`, `gsap-scrolltrigger`, `gsap-framer-scroll-animation`, `framer-motion-animator`). Read those for *how*; read this for *why, when, and what kind*.

## The motion language
Motion in this project is **cinematic**, meaning:
- Each scroll is a **sequence**, not a vector.
- Each section is a **shot**, not a card.
- Each transition is a **cut**, not a slide.
- Motion explains or transports — never decorates.

This is influenced by `studio-freight.md` (editorial motion-led), `olivier-larose.md` (scroll-as-film), and `apple.md` (motion economy). It is *not* Kowalski-tinged by default — Kowalski's component-level rigor (in `emil-design-eng`) governs micro-interactions; this skill governs macro-narrative.

## When to animate (the decision framework)
Before animating, answer in order:
1. **How often is it seen?** 100+/day → never animate. Tens/day → reduce drastically. Occasional → standard. Rare → cinematic allowed.
2. **What is its purpose?** Spatial consistency, state indication, explanation, feedback, preventing jarring changes — yes. "Looks cool" alone — no.
3. **What easing?** Entry → ease-out. On-screen movement → ease-in-out. Color → ease. Constant motion → linear (rare).
4. **How fast?** UI under 300ms. Cinematic 700ms+. Slow beats 1200ms+ only when deliberate.

(These rules inherit from `emil-design-eng`; this skill overlays the **cinematic** cases.)

## Pacing, sequencing, rhythm
The homepage is a **film**, not a brochure. Beats:
1. **Hero approach** — drone pushes into the lodge (cinematic, ~18s visual total but scroll-paced).
2. **Pause / arrival** — the visitor lands; a beat of stillness (no motion here is intentional).
3. **The place** — wide typography over imagery; parallax subtle, reveals gentle.
4. **The people** — guides surface; staggered.
5. **The experiences** — alternating media + text (`split-layout.md`); reveals on enter.
6. **The packages** — clarity beat; minimal motion, maximum legibility.
7. **Close** — footer invitation, no scroll-scrub; static.

Pacing is the silence *between* the notes. Restraint here is the project's voice.

## Scroll storytelling
- Pin the hero for **one shot**, then unpin and let the page breathe. Do not over-pin; multiple pins break the rhythm and hurt performance.
- Scrub one timeline at a time. Two simultaneous scrubs (parallax + scale + fade) is the limit; three is noise.
- Use `ScrollTrigger.matchMedia` to disable pinning/scrub on touch where appropriate.

## Parallax philosophy
- Parallax is **depth**, not decoration. It earns its place when it implies a viewer moving through a scene.
- Limit to **two** parallax layers (foreground + background) per shot. Three becomes carnival.
- Parallax magnitude: subtitles visible shift only. If the background shifts more than 15% of its height, it's too much.
- Under `prefers-reduced-motion: reduce`: parallax is fully disabled. No transforms.

## Reveal philosophy
- Reveal **the next thing**, not "a thing happened". Reveals answer "what's coming", not "look at me".
- Reveal methods (in order of preference):
  1. **clip-path reveal** — clean, GPU-friendly, no scale artifact.
  2. **opacity + small translateY** — classic; fails only when over-eased.
  3. **scale + opacity** — only for true entrance scenes (modal, drawer); never for scroll reveals.
- Reveal duration: `--dur-cinematic` (700ms). Faster = jittery. Slower = sluggish.
- Reveal stagger: `--stagger-base` (60ms) for cards; `--stagger-tight` (30ms) for lists/rows; `--stagger-cinematic` (120ms) for hero sequence shots.
- Reveals fire **once**. Re-revealing on every scroll-back is carnival.

## Transition principles
- **Matched cuts** — when one shot ends and another begins, the visual continuity is preserved (e.g. an image exits as the next enters from the same direction).
- **State-to-state**: short (`--dur-base`) and `--ease-out` for enter, `--ease-in-out` for movement, `--ease-color` for color.
- **Page-to-page** in App Router: the new page enters with a fade (`--dur-base`, `--ease-out`); no transform unless the page is a clear sub-page of a context (e.g. opening a package page from a package card → its main image can morph-scale, but only if the SPA shell supports it without a full navigation).

## Lenis usage
- Lenis provides **smoothing**, not a different scroll experience. The default scroll should remain legible; Lenis only adds polish.
- Recommended settings: `lerp: 0.1`, `smoothWheel: true`. Avoid `smoothTouch: true` — touch inertia fights the user.
- Under `prefers-reduced-motion: reduce`: do not enable Lenis at all.
- Pause Lenis during overlays (modals, drawers) so the underlying page does not drift behind.
- GSAP ScrollTrigger must be told about Lenis via `scrollerProxy` or `lenis.on('scroll', ScrollTrigger.update)` integration — per the external `gsap-scrolltrigger` skill.

## Motion accessibility
- `prefers-reduced-motion: reduce`: **no transform-based motion**, no parallax, no scale reveals, no pin. Opacity and color transitions remain (`--dur-base` max).
- Do not build the timeline then "disable" it — **don't create it** for the reduced-motion path. Building and disabling wastes work and risks jank.
- Reduced-motion path is tested (manual toggle of OS/browser setting) before sign-off.
- Avoid WCAG-violating motion: nothing flashes >3 times/sec; nothing auto-plays with audio.

## When NOT to animate
- Keyboard-initiated actions (command palette open, tab navigation): never animate.
- High-frequency UI surfaces (every dropdown, every toolbar button): minimize or remove.
- Anything where the answer to "should this animate?" is just "it looks cool".
- Loading spinners: faster spin = perceived faster. A 600ms slow spinner feels slower than a 200ms one.
- Anything that causes the layout to reflow.

## The performance contract
- Animate `transform` and `opacity` only (per `.rules/motion-discipline.md`).
- Code-split motion libraries (`next/dynamic`) per `.rules/performance-cwv.md`.
- No layout reads inside `gsap.ticker` loops.
- No keyframes for interruptible UI — use transitions or WAAPI for interruptibility.

## Combines with
- External skills: `gsap-react`, `gsap-scrolltrigger`, `gsap-framer-scroll-animation`, `framer-motion-animator`, `emil-design-eng` (the micro-interaction half).
- `.design/tokens/motion.md` — the canonical durations and easings.
- `.rules/motion-discipline.md` — what to verify before sign-off.
- `.patterns/hero.md`, `.patterns/gallery.md`, `.patterns/split-layout.md` — where cinematic motion lives.