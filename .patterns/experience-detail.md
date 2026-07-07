# Pattern — Experience detail

## Purpose
Present a single curated experience (a trek, a ceremony, a cooking class) as a small story: what it is, who leads it, what it includes, and which packages include it.

## Structure
- Lead beat: split layout (`split-layout.md`) — full image left, eyebrow + display heading + a single paragraph + the guide's name right.
- Beats: 2-3 supporting paragraphs alternating with media, per `split-layout.md`.
- Practical block: duration, group size, location, difficulty, language.
- Related packages rail: cards (per `package-card.md`) of packages that include this experience.

## Constraints
- Guide name is a real person (per `habitas.md` reference — community-led). If not yet known, the field is omitted until attributed — never "anonymous guide".
- The "which packages include this" links are two-way: package page also lists the experience.
- Practical block uses obvious microcopy, not icons-only.
- `experience_view` is emitted on visible-on-scroll (intersection threshold 0.5).

## Common mistakes
- Anonymous guide copy — flattens warmth.
- Icons-only practical block — internationalization friction.
- No "which packages include this" — orphan experience with no booking path.
- Hard-coded practical-block labels — break i18n.

## Reuse guidelines
- Variants: **standard** (default experience detail page), **inline** (within a package page when an experience is a sub-presentation).
- Consumes `.patterns/split-layout.md`, `.patterns/package-card.md`, `.skills/hospitality-copywriting`, `.skills/brand-system`, `.rules/i18n.md`, `.rules/analytics.md`.