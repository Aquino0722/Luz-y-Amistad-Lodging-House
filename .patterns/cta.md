# Pattern — CTA (Call to Action)

## Purpose
Convert narrative momentum into a deliberate next step: reserve, view a package, contact, scroll deeper. Never coercive; always legible and warm.

## Structure
- Primary form: solid button, `--cta-primary-bg` over `--bg-page`, scale-on-press (`:active { transform: scale(0.97) }`), `--dur-instant` ease-out, `--radius-md` on admin / `--radius-lg` on public.
- Secondary form: ghost button (transparent bg, brand-color text, hairline border) sitting beside a primary CTA.
- Tertiary form: text link with arrow icon, used within prose only.
- Each CTA emits `cta_click` with `{ placement, label, variant }` per `.rules/analytics.md`.

## Constraints
- Maximum one primary CTA per section.
- CTAs that mutate state require an idempotency key (reservation submit) — see `.rules/concurrency-idempotency.md`.
- CTAs never use display serif for the label — body sans only.
- NoPay-to-feel microcopy around the button; keep the button label a verb + noun ("Reserve el paquete", "Ver la galería").

## Common mistakes
- Animated gradient or pulsing button — SaaS pattern, anti-brand.
- Two equally-weighted primary buttons side by side — destroys hierarchy.
- "Click here" / "Learn more" labels — weakensively; the lodge's voice forbids them.
- Hover-only scale without `@media (hover: hover)` — touch bug.

## Reuse guidelines
- Variants: **primary**, **secondary**, **tertiary**, **on-dark** (over hero overlay), **at-section-end** (larger, breathing space above/below).
- Consumes `.design/tokens/{color,motion,radius}.md`, `.skills/brand-system`, `.skills/hospitality-copywriting`, `.rules/accessibility.md`, `.rules/analytics.md`.