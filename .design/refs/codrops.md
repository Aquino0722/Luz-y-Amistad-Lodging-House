# Reference — Codrops

## Strengths
- A living library of experimental interaction patterns and shaders.
- High craft in motion, SVG, and digital craftsmanship.
- Demonstrates *what is possible* — a vocabulary for unusual UI.

## Principles
1. Experimentation expands the design vocabulary.
2. tutorials that *show working code* teach faster than abstract principles.
3. Craft is a learnable practice.

## What NOT to copy
- Specific Codrops demos wholesale — they are pedagogical artifacts, not production patterns.
- Patterns that prioritize display of technique over user value.
- Anything that compromises Core Web Vitals or accessibility for the sake of effect.

## How to adapt to Luz y Amistad
- Codrops is a *vocabulary source*, not a *component source*. If a motion pattern from Codrops looks promising, decompose its principle into `.skills/cinematic-motion/SKILL.md`, then evaluate against `.rules/motion-discipline.md` before approving.
- Never paste Codrops code into the project. The principle is canonized in our skill; the implementation is ours.
- `quality-guardian` treats any Codrops-derived pattern as suspect until demonstrated to pass `.rules/performance-cwv.md` and `.rules/accessibility.md`.