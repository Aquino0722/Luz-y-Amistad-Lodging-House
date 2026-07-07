# Playbook — Build packages system

## Goal
Build the public packages catalog (homepage pricing + dedicated packages page + package detail page), plus the underlying structural templates.

## Owner
`experience-engineer` (public UI) + `platform-engineer` (data model, RPC, RLS) + `admin-engineer` (admin content editing forms).

## Before starting
- Read `.patterns/pricing-cards.md`, `.patterns/package-card.md`, `.patterns/split-layout.md`, `.patterns/experience-detail.md`.
- Read `.skills/brand-system`, `.skills/luxury-hospitality-ui`, `.skills/hospitality-copywriting`, `.skills/admin-content-model`.
- Read `.rules/seo.md`, `.rules/i18n.md`, `.rules/media-placeholders.md`, `.rules/analytics.md`, `.rules/security.md`.

## Steps
1. **Model the structural entities.**
   - `package_templates`: slug, default room category, allowed experiences, allowed services.
   - `packages`: instance of a template, with overrides (price, dates, availability units).
   - `rooms`, `experiences`, `services`: structural catalogs.
   - Add RLS policies per `.blueprints/rls-policy.sql.bp`.

2. **Model content rows.**
   - `packages_content`: locale, title, description, SEO fields, published, version.
   - Follow `.blueprints/admin-content-row.sql.bp` for optimistic locking.

3. **Create package-card component.**
   - Follow `.patterns/package-card.md`.
   - Consumes manifest slot for hero image.
   - Emits `package_view` on view, `cta_click` on reserve.

4. **Create pricing-cards section.**
   - Follow `.patterns/pricing-cards.md`.
   - Render homepage subset (max 3 cards) and catalog page grid.
   - Ensure price uses `formatCurrency` helper.

5. **Create package detail page.**
   - Hero split-layout, description, inclusions list, experiences/services rail.
   - JSON-LD `Product`/`Offer` structured data per `.rules/seo.md`.
   - CTA opens reservation flow with `packageId` pre-filled.

6. **Create admin forms.**
   - List packages (shadcn table).
   - Edit content form (title, description, SEO, published flag) with optimistic locking.
   - Instantiate package form (choose template → create instance → edit content).
   - Do not allow creating new template kinds here (ADR `0006`).

7. **SEO and i18n.**
   - Metadata via Next.js Metadata API; keys from translation namespace.
   - Canonical URL, OG image from manifest `og` slot.

## Gates
- [ ] `security.md`: RLS enabled on all new tables; admin-only mutation policies.
- [ ] `i18n.md`: no string literals in JSX; metadata translated.
- [ ] `media-placeholders.md`: package images via manifest.
- [ ] `analytics.md`: `package_view` and `cta_click` taxonomy respected.
- [ ] `seo.md`: JSON-LD and metadata present.

## Done
`quality-guardian` signs off.