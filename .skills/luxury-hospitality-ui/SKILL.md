---
name: luxury-hospitality-ui
---

# Skill — Luxury Hospitality UI

> **Single source of truth for:** the philosophy of premium hospitality UI — composition, whitespace, photography direction, premium interaction principles.
> **Does NOT own:** this lodge's specific palette/identity (`.skills/brand-system/SKILL.md`), raw token values (`.design/tokens/`), motion implementation (`.skills/cinematic-motion/SKILL.md`), or component contracts (`.patterns/`).
> **Authoritative adjacent documents:** `.skills/brand-system/SKILL.md`, `.skills/cinematic-motion/SKILL.md`, `.skills/hospitality-copywriting/SKILL.md`, `.design/principles.md`, `.patterns/*`.

This skill is the **philosophy of designing luxury hospitality interfaces**, not the implementation. It teaches *how a premium hospitality surface feels* and *why some choices read as luxury while visually-similar choices read as budget*.

## Scope boundary
- This skill does **not** teach motion (`.skills/cinematic-motion`), palette (`.skills/brand-system`), or component contracts (`.patterns/`). It is the philosophy itself.

## What "luxury" means here
In this project, luxury = **quiet confidence**. It is the absence of striving. It is not expensive-looking. It is *calm*, *considered*, *rooted*. It is not the SaaS-dark-with-golden-accent luxury; it is the Aman/Explora luxury of *restraint*.

Anything that signals "we want to impress you" is anti-luxury. Anything that signals "we trust this to speak for itself" is luxury.

## Luxury perception — the drivers
1. **Restraint of elements.** Fewer, more carefully placed. A hero with one headline and a button reads more luxurious than one with four CTAs and a description.
2. **Whitespace as content.** Generous whitespace is not minimalism; it is *permission to slow down*.
3. **Material truth.** The visible use of real materials in imagery — wood, clay, stone — invites the visitor to imagine themselves in the place. Plastic-feeling chrome or generic gradients evict them.
4. **Typography hierarchy via weight contrast, not size explosion.** Luxury typography uses a *range* of weights and sizes coherently. Display serif at one large size; body sans at one modest size; metadata small. No escalation by shrillness.
5. **Photography over graphics.** Real photography carries more emotional weight than illustrated graphics, icons, or pattern fills.
6. **Consistency of accent.** The accent color is used *rarely*. When it appears it is noticed.

## Emotional UX
A premium hospitality site does not optimize for *engagement metrics*. It optimizes for **emotional transportation**: the visitor, having never been to the lodge, feels that they have.

The contract: each scroll, each section, each pause is a beat that *transports*. If a scroll yields no emotion, the beat is wasted. To design:
- Begin with the place (hero, drone approach).
- Move to the people (guides, community).
- Move to experiences (trek, ceremony).
- Move to rooms (the calm destination).
- Close with the practical path (reservation, contact).

This is the storytelling arc specified in `.skills/cinematic-motion/SKILL.md` and reflected by `.patterns/hero.md` → `.patterns/split-layout.md` → `.patterns/gallery.md` → `.patterns/footer.md`.

## Composition
- **Asymmetric balance.** Avoid central symmetry. Use the golden ratio and rule-of-thirds thirds.
- **Off-center focal points.** Trust the visitor's eye to find the subject. Don't center the subject.
- **Negative space as anchor.** When a small image sits inside a wide space, the space amplifies the image. Use this deliberately.
- **One focal per beat.** A beat with two competing focal points is two beats stitched together; split them.

## Whitespace
Whitespace is the **loudest** luxury signal. Rules:
- Default to **more whitespace than feels comfortable** at design-time. The eye will treat the live version as luxury.
- Section-to-section `--space-2xl` minimum on the public site; never compress below `--space-xl`.
- Don't decorate whitespace. A gradient or fade behind text is filling, not breathing.

## Photography
- Photography is a first-class UI primitive (per `.design/principles.md`).
- The manifest (`.skills/media-manifest`) governs specs; *choices* about photography direction live here:
  - prefer frame-within-frame shots (windows, doors, courtyards) over all-revealing wide shots (per `aman-resorts.md`).
  - prefer partial views over tour-complete wide angles — invite curiosity.
  - prefer light that flatters natural materials (per `six-senses.md`).
  - never use stock photography that satisfies only "looks lodge-like"; only spec-compliant stock.

## Typography
Typography does the heavy lifting (per `apple.md` ref). Apply:
- Display serif (`--font-display`) only for `--text-2xl` and up.
- Body sans (`--font-body`) for everything else.
- Use type *weight* to communicate hierarchy within a section, not five different sizes.
- Eyebrows: uppercase, `--tracking-wide`, used sparingly as section-labels — never as standalone headings.

## Hospitality copywriting
The voice lives in `.skills/hospitality-copywriting/SKILL.md`. The luxury-UI concern is *readability*: copy must breathe — line length `--container-prose`, generous line height (`1.6` body), never crowded.

## Premium interaction principles
- **Speed is luxury.** A page that responds in 100ms feels more luxurious than the most beautiful one that takes 3s.
- **Predictability is luxury.** Elements that behave consistently reduce cognitive effort; surprise is anti-luxury unless it's a rare delight.
- **Subtle feedback, never performative feedback.** A button that scales 0.97 on press luxuriates; a button that flashes gold screeches.
- **Direction and origin matter.** Popovers originate from their triggers (per emil-design-eng). Modals center. Anything else breaks spatial consistency.
- **Interruptible transitions over fixed keyframes.** When the user acts again mid-transition, the motion retargets, not restarts.

## Anti-patterns of luxury
- Big-button hero banners with "BOOK NOW" shouting.
- Stacked social proof badges ("4.9 ⭐ on TripAdvisor") as primary trust signal.
- Three-up testimonial cards.
- "Why choose us" feature grids with icons.
- Discount badges and red strike-through prices.
- Anything that reads as a hotel-booking website instead of an experience destination.

## Combines with
- `.skills/brand-system` (palette + visual voice)
- `.skills/cinematic-motion` (how the brand *moves*)
- `.skills/hospitality-copywriting` (what the brand *says*)
- `.patterns/*` (verified component shapes)
- `.rules/accessibility.md` (hospitality extends to disabled visitors)