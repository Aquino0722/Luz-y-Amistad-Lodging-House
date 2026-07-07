---
name: hospitality-copywriting
---

# Skill — Hospitality Copywriting

> **Single source of truth for:** the project's brand voice, tone, and microcopy rules.
> **Does NOT own:** i18n mechanics (`.rules/i18n.md`, `.blueprints/i18n-namespace.ts.bp`, `.blueprints/use-t.ts.bp`), visual brand identity (`.skills/brand-system/SKILL.md`), or luxury composition philosophy (`.skills/luxury-hospitality-ui/SKILL.md`).
> **Authoritative adjacent documents:** `.rules/i18n.md`, `.blueprints/i18n-namespace.ts.bp`, `.blueprints/use-t.ts.bp`, `.skills/brand-system/SKILL.md`, `.skills/luxury-hospitality-ui/SKILL.md`.

This skill defines the project's **brand voice**. It is not a translation skill — i18n mechanics live in `.rules/i18n.md` and `.blueprints/i18n-namespace.ts.bp`. This skill defines *what* the brand says and *how* it sounds.

## Voice (the one-line rule)

**Cálido, cierto, sin prisa, sin corporativo.**

Warm, certain, unhurried, non-corporate.

The lodge speaks like a good host, not like a brand manager. It invites; it does not sell. It describes; it does not hype.

## Qualities

### 1. Warm
Use second person, "tú" or "usted" forms, depending on the target locale. Spanish-first default uses "usted" for reservation formality, "tú" for lighter marketing prose. Pick one per namespace and stay consistent.
- "Tu habitación está lista" (marketing)
- "Sus fechas quedan reservadas" (formal reservation confirmation)

### 2. Certain
No hedging, no over-apology, no tentative language. A luxury lodge knows what it offers.
- ❌ "Esperamos que disfrutes tu estadía."
- ✅ "Disfrutarás la quietud del valle desde la primera mañana."

### 3. Unhurried
Short sentences. Breath. Information is paced.
- ❌ "Luz y Amistad es un eco-lodge premium ubicado en el Valle Sagrado de Cusco que ofrece habitaciones privadas, jardines orgánicos y actividades diseñadas para viajeros internacionales, parejas y familias."
- ✅ "En el Valle Sagrado, Luz y Amistad es una casa de campo andina. Habitaciones privadas. Jardines orgánicos. Días que se mueven despacio."

### 4. Non-corporate
No mission statements, no "we are committed to excellence", no buzzwords.
Forbidden words: *experiencia inolvidable, paraíso, excelencia, servicio de clase mundial, lujo sin igual, escape perfecto, hospitality experience, bespoke, curated* (unless describing a real activity with a guide).

## Namespace conventions
Translation namespaces organize copy by feature. Each namespace is a bounded voice register:
- `hero` — slow, immersive, one strong claim.
- `nav` — minimal, utilitarian.
- `package` — descriptive, specific, transparent about inclusions.
- `experience` — narrative, guide-led, sense-driven.
- `reservation` — clear, respectful, reassuring (state visibility).
- `footer` — warm closing.
- `admin` — plain, helpful, non-marketing.

## Microcopy rules

### Buttons
- Verb + object.
  - ✅ "Reservar paquete"
  - ✅ "Ver galería"
  - ✅ "Enviar solicitud"
- Never:
  - ❌ "Click here"
  - ❌ "Learn more"
  - ❌ "Submit"

### Eyebrows
- Uppercase, tracking wide, short.
  - ✅ "VALLE SAGRADO"
  - ✅ "TU HABITACIÓN"
- Never longer than 3 words.

### Pricing
- Show currency and unit. Use "desde" only when there is genuinely a range.
  - ✅ "Desde S/. 1,200 / noche · 2 noches mínimas"
  - ✅ "S/. 3,600 por estadía de 3 noches"
- Never:
  - ❌ "From $999" alone
  - ❌ "$" without locale context (project uses PEN/S/. as primary)

### Empty / error states
- Sound like a host, not a system.
  - ✅ "Todavía no hay disponibilidad para esas fechas. Te invitamos a elegir otras."
  - ❌ "No results found."

## Storytelling arc
Marketing pages follow this emotional order:
1. **Place** — the valley, the light, the silence.
2. **People** — the hosts, the guides, the community.
3. **Experiences** — what happens there.
4. **Rooms** — where you rest.
5. **Path** — how to arrive.

The arc mirrors the visual arc in `.skills/cinematic-motion/SKILL.md`.

## Anti-patterns
- Feature grids with icons and corporate bullets.
- Testimonial carousels.
- "Why choose us" sections.
- Capitalizing every word in headings — sentence case preferred.
- Generic superlatives.
- Describing a room as "luxurious" — show it through materials, light, and quiet.

## Multilingual note
When ADR `0008` activates localization, the **voice** stays the same across languages. The translator brief is: "Translate into English as a warm, unhurried, non-corporate host speaking to an international guest." Not literal word-for-word.

## Combines with
- `.skills/brand-system` (visual interpretation of the same voice)
- `.skills/luxury-hospitality-ui` (composition and whitespace discipline for copy)
- `.skills/cinematic-motion` (pacing of the storytelling arc)
- `.rules/i18n.md` and `.blueprints/i18n-namespace.ts.bp` (mechanics of translation)
- `.patterns/cta.md`, `.patterns/package-card.md`, `.patterns/experience-detail.md` (where copy lives)

## One test
Read any new copy aloud. If it sounds like something a hotel chain's website would say, rewrite it.