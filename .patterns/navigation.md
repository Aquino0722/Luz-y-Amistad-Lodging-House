# Pattern — Navigation

## Purpose
Move the visitor between major sections without ever breaking the calm momentum. On scroll, the nav transforms from transparent (over the hero) to a risen brand-tinted bar.

## Structure
- Left: brand mark (text-based, display serif small caps) + sub-label.
- Center (desktop): 3-5 section links (Inicio, Paquetes, Experiencias, Galería, Contacto) — no more.
- Right: a single primary CTA (Reservar) + language indicator (when ADR `0008` activates).
- Mobile: brand + hamburger; full-screen overlay menu with staggered entrance (`--stagger-base`).

## Constraints
- Nav transforms on scroll using `--dur-base` `--ease-color` — never a sudden switch.
- Overlay menu traps focus correctly (Esc to close, return to hamburger).
- Section links emit `cta_click` with `placement: 'nav'`.
- Never shrink the brand mark to illegibility on mobile.

## Common mistakes
- More than 5 section links — destroys clarity.
- Mega menu — kills warmth; not needed for this scope.
- No focus-visible ring on nav items.
- Animated underlines with the wrong easing — feels sluggish.

## Reuse guidelines
- Variants: **public-site** (default); **admin** (totally separate; see admin layout in `.skills/admin-content-model/SKILL.md`).
- Consumes `.design/tokens/{color,spacing,motion,z-index}.md`, `.skills/brand-system`, `.skills/cinematic-motion` (scroll transition only), `.rules/accessibility.md` (focus + Esc).