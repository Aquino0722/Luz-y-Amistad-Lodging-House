# Breakpoint tokens

Aligned with Tailwind v4 default scale, kept small.

| Token | Min width | Use |
|---|---|---|
| `--bp-sm` | 640px  | large phone / small tablet portrait |
| `--bp-md` | 768px  | tablet |
| `--bp-lg` | 1024px | small laptop |
| `--bp-xl` | 1280px | desktop |
| `--bp-2xl`| 1536px | wide desktop |

## Intent
- Mobile-first: components default to mobile, layer enhancements upward.
- Public site targets laptop-and-up for the full storytelling experience; the small-breakpoint builds are calm, vertical, and uncluttered.
- Admin targets desktop primarily; mobile admin is a curiosity, not a goal.

## Anti
- Don't introduce custom breakpoints. If a design needs one, the design is probably wrong.
- Don't use container queries as a replacement without an ADR; project currently commits to media queries.