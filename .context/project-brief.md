# Project Brief — Luz y Amistad Lodging House

## What it is
A premium eco-lodge in Calca, Valle Sagrado, Cusco, Perú. Private rooms, organic gardens, relaxation, disconnection, architecture in dialogue with the Sacred Valley.

## What it sells
Not rooms. An **experience**: tranquility, nature, warmth, Andean elegance, deep disconnection from the everyday. The site must transport the visitor emotionally **before** they arrive physically.

## Audience
- International travelers visiting Cusco / Valle Sagrado (majority).
- Couples and families seeking disconnection.
- Digital nomads.
- Premium-experience travelers.
- Wellness and Andean-culture travelers.

## Business model
Rooms are sold as **packages**, each combining:
- one room (or room category),
- one or more experiences/activities,
- one or more services.

See `.context/glossary.md` for precise definitions of package/room/experience/service.

## Visual direction (philosophy, not specifics)
Tranquil, natural, warm, organic. Luxurious without feeling expensive. Elegant without feeling corporate. Custom, never SaaS, never generic dashboard. References live in `.design/refs/`. Brand specifics live in `.skills/brand-system/SKILL.md`.

## Stack
Closed. See `AGENTS.md` §2 and `.decisions/0001-no-separate-backend.md`.

## Non-negotiable posture
- Architecture over speed. Maintainability over cleverness. Security/idempotency/concurrency by design, not by patch.
- Visual work advances now using clearly-replaceable placeholders. See `.decisions/0005-media-placeholder-manifest.md`.
- The owner edits content without touching code; structural entities come from pre-modeled templates. See `.decisions/0006-admin-content-vs-structural-split.md`.

## Languages
Initially one language (Spanish-first). Architecture is i18n-ready but routing is not yet localized. Migration path in `.decisions/0008-i18n-readiness.md` (variation 8a).