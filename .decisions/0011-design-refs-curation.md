# ADR 0011 — Design reference curation

## Context
Copy-pasting inspiration is how AI-assisted projects drift into derivative work. We want references to **teach principles**, not provide screenshots to mimic. The set matters: too large and the references become wallpaper; too small and the design language narrows.

## Decision
Curate **a fixed, small set** of references in `.design/refs/`, each with a uniform four-section brief: **Strengths · Principles · What NOT to copy · How to adapt to Luz y Amistad**.

The curated set (rationale: each one teaches a distinct discipline we need):

| Reference | Discipline it teaches |
|---|---|
| **Aman Resorts** | Quiet luxury, restraint, scenic integration. |
| **Habitas** | Community-led hospitality, warmth without slickness. |
| **Six Senses** | Eco-credible wellness without ascetic minimalism. |
| **Explora** | Adventure-luxury framing of remote places. |
| **Airbnb Luxe** | Catalog clarity at premium tier — useful *for the booking flow only*. |
| **Apple** | Typographic hierarchy, motion economy, product staging. |
| **Linear** | Density without clutter; UI engineering rigor. |
| **Studio Freight** | Editorial, motion-led, technical taste. |
| **Emil Kowalski** | Component-level polish; the unseen details (backed by the installed `emil-design-eng` skill). |
| **Olivier Larose** | Scroll-driven narrative, three-dimensional staging. |
| **Codrops** | Experimental patterns; what *not* to copy wholesale. |

## Consequences
- Adding a reference requires a new entry in this index and a brief; references are not added casually.
- References can be removed (and this ADR amended) when their lesson has been internalized into `.skills/brand-system`, `.skills/luxury-hospitality-ui`, or `.skills/cinematic-motion`.
- The references folder is for *principles*, not assets. No screenshots, no copied code.

## Alternatives considered
- **Broader set (30+ references).** Dilutes signal. Rejected.
- **No references folder.** Loses the curated institutional memory; re-derived each time. Rejected.
- **Screenshots / copied assets.** Imitation trap + IP risk. Rejected.

## How-to home
`.design/refs/*.md` + `.design/index.md`.