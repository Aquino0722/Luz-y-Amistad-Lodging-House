# `.patterns/` — Reusable UI pattern contracts

Each pattern is an **architectural contract**, not code. It defines the *purpose*, *structure*, *constraints*, *common mistakes*, and *reuse guidelines* of a UI shape the project uses more than once.

## Relationship to other layers
- `.skills/*` teach *philosophy and language* (brand, luxury, motion).
- `.patterns/*` specify *component contracts* (what shape, what limits, what mistakes).
- `.playbooks/*` sequence *how to build* something using multiple patterns and skills.
- `.blueprints/*` are *code scaffolds* pasted into a concrete implementation.

A pattern does not duplicate a skill's content; it references it.

## Pattern template
Every file follows the same five sections:
1. **Purpose** — what experience problem this pattern solves.
2. **Structure** — the anatomy (slots, regions, hierarchy) — without code.
3. **Constraints** — what it must not do.
4. **Common mistakes** — top ways this pattern gets ruined.
5. **Reuse guidelines** — when to instantiate, which variants are acceptable, which tokens/skills it consumes.

## Files
- `hero.md`
- `gallery.md`
- `cta.md`
- `reservation-flow.md`
- `pricing-cards.md`
- `split-layout.md`
- `media-grid.md`
- `footer.md`
- `navigation.md`
- `package-card.md`
- `experience-detail.md`