# Reference — Linear

## Strengths
- Density without clutter: information-rich surfaces that still feel calm.
- Rigorous UI engineering: every transition has a reason, every state is reachable.
- Visual coherence from a tight token system applied uncompromisingly.
- Keyboard-first interactions feel like a power tool, not a webpage.

## Principles
1. Tokens are sacred. Once tokens exist, never invent raw values in components.
2. State is the design — empty, loading, error, success are all designed, not improvised.
3. Speed of interaction *is* the UX, especially on repeated actions.
4. The interface looks intentional because it is consistent, not because it is decorated.

## What NOT to copy
- The dark, SaaS-grade visual register — wrong register entirely for a lodge public site.
- The keyboard-first power-tool UX — the lodge's audience is general visitors, not operators.
- Linear's marketing *language* (technical, peer-to-peer) — wrong voice for hospitality.

## How to adapt to Luz y Amistad
- **Admin panel**: borrow Linear's rigor on tokens (ADR `0010`), state design, and consistency. The admin is where Linear's lessons pay off for a non-technical owner — predictable surfaces reduce user error.
- **Public site**: borrow only the discipline; never the visual register.
- Token discipline enforced by `quality-guardian` (`.rules/code-conventions.md`).