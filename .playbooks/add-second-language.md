# Playbook — Add second language

## Goal
Activate localized routing (variation 8b from ADR `0008`) and add an English translation layer.

## Owner
`lead-architect` (coordination) + `experience-engineer` (routing + UI) + `admin-engineer` (content forms) + `platform-engineer` (content schema if needed).

## Before starting
- Read `.decisions/0008-i18n-readiness.md`.
- Read `.rules/i18n.md` and `.rules/seo.md`.
- Confirm the site has no remaining string literals in JSX (run grep).

## Steps
1. **Wrap routes in `[locale]`.**
   - Move `/app/(site)/...` under `/app/(site)/[locale]/...`.
   - Add `middleware.ts` to detect/rewrite locale (default `es`).

2. **Update manifest alt keys.**
   - Ensure all `altKey` values have English translations.

3. **Add `en` dictionaries.**
   - For every namespace in `src/i18n/namespaces/`, add `en` object.
   - Translate with the same warm, unhurried, non-corporate voice (`.skills/hospitality-copywriting`).

4. **Create format helpers.**
   - `formatDate(value, { locale })`
   - `formatCurrency(value, { currency })`
   - Helpers read the locale from context.

5. **Update metadata / JSON-LD.**
   - Metadata API emits language-specific title/description.
   - JSON-LD values translated.
   - `lang` attribute set correctly.

6. **Add hreflang and localized sitemap.**
   - `app/sitemap.ts` emits per-locale URLs.
   - hreflang tags in metadata.

7. **Update admin content forms.**
   - Each content row allows editing `es` and `en`.
   - UI to switch locale tab.
   - Publishing per locale independently.

8. **SEO verification.**
   - `/en/*` returns 200 with `<html lang="en">`.
   - `/es/*` continues to work.
   - No duplicate content without canonical/hreflang.

## Gates
- [ ] `i18n.md`: zero string literals in JSX; helpers used for dates/currency; alt keys translated.
- [ ] `seo.md`: hreflang, canonical, localized sitemap.
- [ ] `security.md`: no locale-based RLS bypass.

## Done
`quality-guardian` signs off.