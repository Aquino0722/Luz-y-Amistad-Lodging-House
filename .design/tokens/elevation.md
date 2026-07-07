# Elevation tokens

Elevation is distinct from shadow: elevation is the *separation logic* (z-index discipline + visual plane), shadow is the *rendered output*. Elevation is also a conceptual map of layers.

## Planes (from back to front)
1. `--elevation-scene`  — hero / full-bleed media, fixed backgrounds.
2. `--elevation-surface` — page background and content layer.
3. `--elevation-raised`  — cards, sticky navigation, dropdowns.
4. `--elevation-overlay` — modals, drawers, toasts, reservation flow modal.
5. `--elevation-top`     — tooltips, command surfaces, urgent toast.

## Mapping to z-index
Concrete z-index values live in `z-index.md`. This file defines the conceptual order; that file defines the numbers.

## Intent
- Each elevation change signals a state change, not a decoration.
- Only one overlay plane is active at a time except in deliberate cases (overlay + tooltip).
- The hero occupies the scene plane; navigation overlays the surface; content overlays stay above surface but below navigation overlay.

## Anti
- Don't stack more than two overlay planes at once without an ADR.
- Don't use elevation to fake importance — use scale, weight, spacing first.