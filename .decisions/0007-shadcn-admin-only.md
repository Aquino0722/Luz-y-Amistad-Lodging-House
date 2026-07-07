# ADR 0007 — shadcn confined to the admin

## Context
shadcn/ui is an excellent component system for SaaS-style interfaces. It is also visually recognizable: rounded cards, neutral grays, well-trodden defaults. The public site of a premium Andean lodge must feel **custom**, not SaaS. Mixing shadcn into the public site erodes the brand impression and creates a "look-alike app" feeling.

## Decision
- shadcn/ui components are **authorized only inside `/app/(admin)/*`** (admin layout, panels, forms, tables).
- The public site (`/app/(site)/*` and shared marketing components) must **not** import shadcn components. It uses bespoke components built with Tailwind v4 + project design tokens (ADR `0010`).
- Visual constancy between admin and public site is preserved only at the token level (colors, type, spacing, motion) — the admin reuses tokens, not components, from the public site.
- If a piece of UI exists in shadcn but would benefit the public site, we build a bespoke equivalent, not import shadcn's.

## Consequences
- Public site aesthetic is fully owned by the project, not by a library.
- Admin ships fast using shadcn without polluting the brand surface.
- A small duplication of effort (bespoke components where shadcn would do) is accepted for brand integrity.
- `experience-engineer` does not load the `tailwind-v4-shadcn` skill; `admin-engineer` does.

## Alternatives considered
- shadcn everywhere. Fastest, but visually flattens the brand. Rejected.
- shadcn nowhere, including admin. Slows admin build-out for zero brand benefit (admin is owner-only). Rejected.
- A different component lib for the public site. Adds maintenance; no benefit over bespoke. Rejected.