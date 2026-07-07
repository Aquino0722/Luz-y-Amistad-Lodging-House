# `.rules/seo.md`

> **Single source of truth for:** the executable SEO checklist (metadata, structured data, sitemap, robots).
> **Does NOT own:** i18n mechanics (`.rules/i18n.md`) or media manifest ownership (`.skills/media-manifest/SKILL.md`).
> **Authoritative adjacent documents:** `.decisions/0008-i18n-readiness.md`, `.rules/i18n.md`, `.skills/media-manifest/SKILL.md`.

Applies to: any task producing or modifying public pages, metadata, structured data, sitemap, robots.

## Metadata
- [ ] Every public page exports a Metadata object via the Next.js Metadata API (no raw `<title>` / `<meta>` tags in JSX).
- [ ] Title + description are non-empty and locale-aware (via `.rules/i18n.md`).
- [ ] Canonical URL is set per page.
- [ ] Open Graph and Twitter card images consume the media manifest (no hardcoded paths).
- [ ] robots meta distinguishes indexable / noindex surfaces (admin is noindex).

## Structured data
- [ ] Homepage includes `LodgingBusiness` JSON-LD (name, address, geo, telephone, priceRange, image).
- [ ] Package pages include `Product` / `Offer` JSON-LD where appropriate.
- [ ] Blog posts include `Article` JSON-LD when the blog exists.
- [ ] No PII in JSON-LD. Use the project's `formatDate` for date fields.

## Sitemap & robots
- [ ] `app/sitemap.ts` enumerates public pages; admin routes excluded.
- [ ] `app/robots.ts` allows public, disallows admin and API.
- [ ] Sitemap URLs match canonical URLs emitted per page.

## i18n readiness
- [ ] Today: single `<html lang="es">` reflects the launching locale.
- [ ] When ADR `0008` activates localized routing: hreflang tags and per-locale sitemaps are wired.

## Performance overlap
- [ ] No preloading wars: only one priority image per page (the LCP element) — coordinate with `.rules/performance-cwv.md`.

## Veto
`quality-guardian` blocks Done on any failing applicable item.