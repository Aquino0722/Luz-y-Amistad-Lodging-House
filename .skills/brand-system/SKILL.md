---
name: brand-system
---

# Skill — Brand System (Luz y Amistad)

> **Single source of truth for:** this lodge's visual identity — palette interpretation, photography direction, on-brand/off-brand catalog.
> **Does NOT own:** raw token values (`.design/tokens/`), the generic philosophy of luxury hospitality UI (`.skills/luxury-hospitality-ui/SKILL.md`), copy voice (`.skills/hospitality-copywriting/SKILL.md`), or motion language (`.skills/cinematic-motion/SKILL.md`).
> **Authoritative adjacent documents:** `.design/tokens/color.md`, `.design/principles.md`, `.skills/luxury-hospitality-ui/SKILL.md`, `.skills/hospitality-copywriting/SKILL.md`, `.skills/cinematic-motion/SKILL.md`.

This skill encodes the lodge's **visual identity** and the editorial discipline behind it. Tokens (the actual values) live in `.design/tokens/`; this skill interprets them and gives the do/don't contract.

## What this skill is, and isn't
- It **is**: how to apply the palette, what surfaces exist, how brand voice reads in visual choices, what is on-brand vs off-brand.
- It is **not**: a CSS file, a Tailwind config, a copy of a reference, or a tutorial.

## Palette interpretation
The palette is `.design/tokens/color.md`. The palette's *meaning* is here.

- **Leaf greens** are the primary brand chroma. They carry the emotional core: the lodge is *in* foliage, not adjacent to it. Use leaf on the primary CTA, on hero scrim text, on selected-state nav.
- **Clay terracotta** is *warmth and substance*. Use it sparingly to add warmth where leaf alone feels too cool — warmer text accent on leaf-dark backgrounds, a CTA hover, a price-marker pill. Never as a primary surface or shell; never on more than ~10% of visible brand-chroma real estate.
- **Warm wood** is architectural. It frames (cards, dividers, footer dark band) — never leads.
- **Canvas / stone** are the breathing room. There is always more canvas than brand chroma; quiet luxury needs air.

### Compositions to favour
- Hero: leaf scrim over full-bleed imagery, clay micro-accent (eyebrow or label), canvas nowhere visible at the hero beat.
- Card: canvas surface, leaf heading, leaf CTA, clay accent only when needed (e.g. highlighted package).
- Dark band (footer): leaf-900 background, canvas text, clay small accents (links, separator dots).

### What to never do with palette
- Don't put leaf-500 on leaf-700 (low contrast, muddy).
- Don't place clay-500 over clay-100 (insufficient hierarchy).
- Don't pile all four families onto one surface.
- Don't use any "Tailwind palette" color outside the families here. No parent-`blue-500` by accident.

## Voice ↔ visual
Brand voice (see `.skills/hospitality-copywriting/SKILL.md`) drives visual choices. Warmth in copy = warmth in composition. If a copy moment is intimate/quiet, the layout must give it air (more `--space-xl` around, lighter accent). Energetic moments are **rare**; they earn a clay accent.

## Photography direction
Photography is the brand's spine (per `.design/principles.md`). Direct shoots via the media manifest spec. Photography preferences:
- light: golden hour, dawn/dusk, never harsh midday (per `aman-resorts.md` ref).
- subject: the place in landscape; hands in frame; human imperfection allowed (per `habitas.md`).
- framing: a hand at a doorway; a dog at the threshold; partial views, never all-revealing wide-shots.
- avoid: stock-lodge catalog shots of empty rooms with crisp studio light.

## Anti-pattern catalog (off-brand)
- SaaS-gray surfaces, cool-blue accents, neutral-zinc shadows.
- Display serif used as body text or under `--text-2xl`.
- Heavy drop shadows on hero imagery — let the photograph carry depth.
- "Most Popular" pill on pricing cards — wrong register entirely.
- Newsletter banner before footer — breaks the warm close.
- Corporate sitemap wall in the footer.
- Eyebrow labels longer than 3 words.
- ANYTHING that reads like a template the visitor has seen 50 times.

## How this skill combines with others
- For motion: see `.skills/cinematic-motion/SKILL.md` — motion is a *brand utterance* and reads consistently with this skill.
- For luxury composure: see `.skills/luxury-hospitality-ui/SKILL.md`.
- For copywriting voice: see `.skills/hospitality-copywriting/SKILL.md`.
- For verifiable contracts: see `.rules/accessibility.md`, `.rules/i18n.md`, `.rules/media-placeholders.md`, `.rules/performance-cwv.md`.

## One insistence
**The visitor should not be able to name a single component library while looking at the site.** If they can, this skill failed.