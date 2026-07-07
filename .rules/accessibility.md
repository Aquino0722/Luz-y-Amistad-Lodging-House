# `.rules/accessibility.md`

> **Single source of truth for:** the executable accessibility checklist (WCAG AA, semantics, motion, touch).
> **Does NOT own:** the detailed cinematic motion language (`.skills/cinematic-motion/SKILL.md`) or i18n mechanics (`.rules/i18n.md`).
> **Authoritative adjacent documents:** `.skills/cinematic-motion/SKILL.md`, `.rules/motion-discipline.md`, `.rules/i18n.md`.

Applies to: any task producing user-facing UI on the public site or the admin.

## WCAG AA baseline
- [ ] Color contrast ≥ 4.5:1 for body text, ≥ 3:1 for UI components and large text.
- [ ] Focus indicators are visible and not removed (`:focus-visible` styling is preserved).
- [ ] All interactive elements are reachable and operable by keyboard; tab order matches visual order.
- [ ] No keyboard trap; Esc closes overlays; focus returns to trigger when overlay closes.

## Semantics
- [ ] Use native elements (button, link, dialog, list) where possible.
- [ ] Headings form a coherent outline (one h1 per page; levels do not skip).
- [ ] Form inputs have associated `<label>` (or `aria-label` / `aria-labelledby`); errors are linked via `aria-describedby`.
- [ ] Status messages use `role="status"` or `aria-live` appropriately.

## Motion
- [ ] Motion respects `prefers-reduced-motion: reduce` (see `.rules/motion-discipline.md`): no transform-based motion under reduce; opacity/color transitions remain.
- [ ] No autoplay of media with audio without an explicit user control.
- [ ] No content that flashes > 3 times per second.

## Touch and pointer
- [ ] Hit targets ≥ 44×44 px on touch-primarily surfaces.
- [ ] Hover-only interactions are gated behind `@media (hover: hover) and (pointer: fine)`.

## Language and i18n
- [ ] `<html lang>` is set.
- [ ] Alts and aria-labels come from the media manifest or translation helper (see `.rules/i18n.md`).

## Veto
`quality-guardian` blocks Done on any failing applicable item. Public-site failures are higher priority than admin failures (owner is a single trained user); both still must pass AA where reasonable.