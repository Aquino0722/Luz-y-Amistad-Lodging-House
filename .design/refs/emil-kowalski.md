# Reference — Emil Kowalski

## Strengths
- Component-level polish: the unseen details (origin-aware popovers, scale-on-press, interruptible transitions).
- Decision framework for *whether* to animate, before *how*.
- Spring physics used where physics is the point (drag, momentum), not where crispness is.
- Sonner-style loved-component principles: friction-free API, great defaults, invisible handling of edge cases.

## Principles
1. Ask "should this animate?" before "how should it animate?"
2. Easing is a function of purpose (ease-out for entries, ease-in-out for movement, ease for color).
3. Use custom curves; built-in CSS easings are too weak.
4. UI animations stay under 300ms; slower feels sluggish.
5. Build cohesive systems, not piecemeal nice touches.

## What NOT to copy
- The SaaS-flavored default aesthetic — Kowalski's *principles* are universal, but many of his examples are dashboards/tools.
- Anything pasted from his demos verbatim — copy the *thinking*, not the snippet.

## How to adapt to Luz y Amistad
- The installed `.agents/skills/emil-design-eng` skill is the canonical home for these principles.
- `.skills/cinematic-motion/SKILL.md` overlays Kowalski's decision framework with the project's scroll storytelling language; the two are complementary, not overlapping (cinematic-motion = *the project's voice*; emil-design-eng = *universal micro-interaction rigor*).
- `.rules/motion-discipline.md` references the easing/duration table from the emil skill rather than duplicating it.