# ADR 0008 — i18n-ready architecture, single language at launch (variation 8a)

## Context
The audience includes international travelers, but Spanish is the natural first language of the lodge and its owner. Launching two languages today is premature. **Not** preparing for i18n today, however, guarantees an expensive refactor later (strings embedded in JSX, hardcoded alt text, locale-naive date/currency formatting).

## Decision
Adopt **variation 8a**: prepare the architecture, do **not** yet localize routing.

### Required from day one (zero-cost habits)
- **No string literals in presentation JSX.** Strings go through translation helpers (`t('namespace.key')`) or through the content/media manifest. Even if only one language exists, the indirection is in place.
- **No hardcoded `alt`/`aria-label`.** They come from the media manifest or the translation helper.
- **No `Date.toLocaleString` / `Number.toLocaleString` direct calls** in components. Use project helpers `formatDate`, `formatCurrency` that wrap Intl and are locale-aware.
- **Content stored locale-aware in the content model** (ADR `0006`): translatable columns (or a translations table) ready to hold a second locale, today filled only with the default.
- **JSON-LD and metadata API use the same helpers** for localized values.

### Deferred (the actual localization switch)
- `[locale]` routing segment and `middleware.ts` detection.
- Adding a second language dictionary.
- hreflang tags and sitemap per locale.

### Migration path (low-risk when triggered)
1. Wrap the public site tree under `/app/(site)/[locale]/...` (Next.js allows the segment to be implicit today via a passthrough default).
2. Add `middleware.ts` to detect and rewrite locale.
3. Populate `en` translations in the content tables.
4. Wire hreflang + localized sitemap.

Because strings, alts, and formatting are already indirection-based, step 1-2 are mechanical and step 3-4 are content work, not code rewrites.

## Consequences
- Slight upfront discipline (writing `t('hero.title')` instead of `"<h1>Luz y Amistad</h1>"`).
- Migration to a second language is days, not weeks.
- No early `[locale]` segment means cleaner URLs today (`/packages/vip`, not `/es/packages/vip`).

## Alternatives considered
- **Variation 8b: localized routing today.** Adds middleware and a `[locale]` segment now for no immediate benefit. Rejected.
- **No i18n preparation.** Creates an unavoidable large refactor later. Rejected.
- **Hardcoded English-first.** Wrong for the lodge's voice and the owner. Rejected.

## How-to home
`.rules/i18n.md` + `.blueprints/i18n-namespace.ts.bp`. Verification: `.rules/i18n.md` checklist.