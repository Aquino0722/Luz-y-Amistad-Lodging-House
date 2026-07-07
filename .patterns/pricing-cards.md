# Pattern — Pricing cards

## Purpose
Display multiple packages side-by-side so the visitor can compare at a glance. Highlight warmth and all-inclusive inclusions, not corporate-tier comparison.

## Structure
- 2-4 cards in a row on `--container-wide`, collapsing to a single column under `--bp-md`.
- Each card: package eyebrow (template name), display name, hero image, short description, price (formatted with `formatCurrency`), "what's included" list (experiences + services), primary CTA.
- One variant may be marked "highlighted" (brand-bordered, no SaaS "Most Popular" pill — use brand eyebrow `Recomendado` instead).

## Constraints
- No tiered "Basic / Pro / Enterprise" SaaS framing — packages are experiences, not feature grids.
- Price is shown with currency and per-unit semantics ("desde S/. 1,200 / noche · 2 noches mínimas").
- Inclusions are explicit and named (named experience, named service), not abstract (not "Premium amenities").
- CTA on each card emits `cta_click` with `placement: 'pricing-card'` and `label: <package-slug>`.

## Common mistakes
- Abstract "what's included" with no named experiences — destroys trust and warmth.
- "Most popular" SaaS pill — wrong register.
- Hidden fees — anti-luxury (ADR from `airbnb-luxe.md` reference).
- Hover skew / 3D flip animation — gimmicky; mildly lifting with `--shadow-md` is enough.

## Reuse guidelines
- Variants: **homepage pricing trio** (top-3 packages), **all-packages grid** (catalog page).
- Consumes `.design/tokens/{spacing,radius,shadows}.md`, `.skills/brand-system`, `.skills/hospitality-copywriting`, `.rules/i18n.md`, `.rules/analytics.md`. Link to `package-card.md` for the inner card contract.