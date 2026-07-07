# `.rules/motion-discipline.md`

> **Single source of truth for:** the executable motion-discipline checklist (reduced-motion, GPU-only, purpose, touch).
> **Does NOT own:** the cinematic motion language (`.skills/cinematic-motion/SKILL.md`) or token values (`.design/tokens/motion.md`).
> **Authoritative adjacent documents:** `.skills/cinematic-motion/SKILL.md`, `.design/tokens/motion.md`, `.rules/accessibility.md`.

Applies to: any task adding or modifying UI motion (CSS transitions, GSAP, Motion/Framer, Lenis).

## Reduced motion
- [ ] Motion respects `prefers-reduced-motion: reduce`.
- [ ] Under reduced motion: **no transform-based motion** (no translate, scale, rotate, perspective, parallax). Opacity and color transitions remain where they aid comprehension.
- [ ] A reduced-motion path is exercised in tests or by manual verification (toggle the OS/browser setting).
- [ ] GSAP/Motion timelines are conditionally built / not built based on the user's preference (do not always build and then "disable" — skip creation entirely).

## Performance
- [ ] Only `transform` and `opacity` are animated for property-level transitions. No animating `width`, `height`, `padding`, `margin`, `top`, `left`.
- [ ] Long-running scroll-driven timelines use `ScrollTrigger.update` scoping; no per-frame layout reads.
- [ ] Motion libraries are dynamically imported on the client; they do not sit in the global bundle of a static marketing page.
- [ ] Lenis is gated: only on devices with `hover` and `pointer: fine` unless explicitly decided otherwise (ADR-worthy).

## Purpose
- [ ] Every animation answers a *why*. If the answer is "looks cool" and the element is seen frequently, it should not animate. (See `.skills/cinematic-motion/SKILL.md`.)
- [ ] No transform-origin `center` on popovers; they originate from their trigger. (Modals are exempt.)
- [ ] Keyboard-initiated actions (e.g. opening a command palette) do not animate.

## Touch and pointer
- [ ] Hover animations are gated behind `@media (hover: hover) and (pointer: fine)`.
- [ ] Drag interactions include multi-touch protection and pointer-capture semantics (see `.skills/cinematic-motion/SKILL.md`).

## Veto
`quality-guardian` blocks Done on any failing applicable item. See ADRs `0007`, `0010`, skill `cinematic-motion`.