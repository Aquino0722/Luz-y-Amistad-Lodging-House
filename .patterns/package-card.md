# Pattern — Package card

## Purpose
A single package's compressed identity, used in pricing cards, search results (future), homepage highlights, and related-packages rails. The atom from which `pricing-cards.md` composes.

## Structure
- Container: `--container-content` width when full; card `--radius-lg`, `--shadow-sm` resting → `--shadow-md` hover.
- Stack: eyebrow (template name) → display heading (package name) → short description → price block → inclusions (3-item preview + "see all") → primary CTA.
- Media: a single hero image slot from the manifest; aspect ratio `4:3`.

## Constraints
- The "see all inclusions" expands inline (no full-page jump) on click — never duplicates the package page.
- CTA emits `cta_click` with `placement: 'package-card'` and `label: <slug>`.
- Card click is **not** a CTA — only the button is. The card itself is not focusable as a whole; the heading and CTA are.
- Price uses `formatCurrency` (`.rules/i18n.md`).

## Common mistakes
- Whole-card click target with nested buttons — accessibility violation.
- Hover-scale > 1.01 — feels cheap.
- "from" price with no currency symbol — clarity loss.
- Eyebrow wrapping into the headline due to lack of spacing.

## Reuse guidelines
- Variants: **compact** (homepage rail), **standard** (pricing-cards), **wide** (dedicated row).
- Single source of truth for package presentation; `pricing-cards.md` references this contract.
- Consumes `.design/tokens/{radius,shadows,spacing,motion}.md`, `.skills/brand-system`, `.skills/hospitality-copywriting`, `.rules/i18n.md`, `.rules/analytics.md`, `.skills/media-manifest` (image slot).