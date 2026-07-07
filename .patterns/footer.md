# Pattern — Footer

## Purpose
Quietly conclude the page: contact, location, social links, language declaration, and a final invitation. Never a corporate sitemap dump.

## Structure
- Top band: a single warm invitation sentence in display serif.
- Middle band: three columns — Contact (phone, email, WhatsApp), Visit (address, Google Maps link, hours), Follow (social links).
- Bottom band: copyright, hosting credit, locale indicator, privacy link.
- Background: `--color-leaf-900` (deep canopy) with `--color-canvas` text — the page's only intentional dark band.

## Constraints
- No giant CTA banner above footer — destroys quietness. CTAs belong in-section.
- Links emit `cta_click` with `placement: 'footer'`.
- Social icons labelled with `aria-label` (translated); no plain icon-only without label.
- Address marked up with `PostalAddress` in JSON-LD on the homepage (`LodgingBusiness` — see `.rules/seo.md`).

## Common mistakes
- Cramming newsletter signup with shame popup — wrong voice.
- Six-column link wall — corporate-sitemap-pattern.
- Icons without aria-label — accessibility failure.
- Phone/email as text without `tel:` / `mailto:` — friction.

## Reuse guidelines
- Single instance on the public site. Variants: none.
- Consumes `.design/tokens/{color,spacing,typography}.md`, `.skills/brand-system`, `.skills/hospitality-copywriting`, `.rules/seo.md`, `.rules/analytics.md`.