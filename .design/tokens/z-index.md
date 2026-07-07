# Z-index tokens

Synchronized with the elevation planes (`elevation.md`).

| Token | Value | Use |
|---|---|---|
| `--z-scene`     | 0    | hero full-bleed, fixed scene backgrounds |
| `--z-surface`   | 10   | normal page content |
| `--z-raised`    | 20   | sticky nav, sticky CTA, raised cards |
| `--z-dropdown`  | 30   | dropdowns, popover menus |
| `--z-overlay`   | 40   | modals, drawers, reservation modal |
| `--z-toast`     | 50   | toasts |
| `--z-tooltip`   | 60   | tooltips (above toasts) |
| `--z-top`       | 70   | last-resort topmost (rare) |

## Intent
- Use elevation tokens, not raw z-index numbers, in components.
- Adding a new layer requires an ADR + a new token here.

## Anti
- Don't invent z-index values like `999` or `9999`. That pattern is how dashboards become unmaintainable.
- Don't bypass elevations by stacking raw numbers — go through the token system.