# Motion tokens

> Source of truth for cinematic-motion compatibility (`.skills/cinematic-motion/SKILL.md`). GSAP, Motion/Framer, and CSS all consume these.

## Durations
| Token | Value | Use |
|---|---|---|
| `--dur-instant` | 80ms   | press feedback (`:active`) |
| `--dur-fast`    | 160ms  | tooltips, small popovers, color/hover transitions |
| `--dur-base`    | 240ms  | dropdowns, small reveals |
| `--dur-modal`   | 360ms  | modals, drawers |
| `--dur-cinematic` | 700ms | section reveals, hero sequence shots |
| `--dur-slow`    | 1200ms | storytelling beats (rare on UI; common on scroll scenes) |
| `--dur-reveal`  | 2000ms | image reveals on scroll (scrubbed) |

## Easings (custom curves per emil-design-eng)
| Token | Value | Use |
|---|---|---|
| `--ease-out`       | `cubic-bezier(0.23, 1, 0.32, 1)` | default for entries |
| `--ease-in-out`    | `cubic-bezier(0.77, 0, 0.175, 1)` | on-screen movement, parallax |
| `--ease-drawer`    | `cubic-bezier(0.32, 0.72, 0, 1)`  | iOS-like drawer motion |
| `--ease-color`     | `ease`                           | color / opacity transitions |
| `--ease-scrub`     | `none` (linear scrub)            | scroll-scrubbed timelines |

## Stagger
- `--stagger-tight`: 30ms between items (lists, toolbars)
- `--stagger-base`: 60ms between items (cards)
- `--stagger-cinematic`: 120ms (hero sequence shots)

## Reduced motion
- Under `prefers-reduced-motion: reduce`:
  - All `--dur-cinematic` / `--dur-slow` / `--dur-reveal` collapse to 0 (no transform-based motion).
  - Color and opacity transitions keep their duration but limited to `--dur-base`.
  - Spring physics timelines are not created (not just paused).

## Intent
- UI animations stay under 300ms (`--dur-instant` to `--dur-modal`).
- Cinematics use `--dur-cinematic` and above.
- Easings are paired: `--ease-out` for entry, `--ease-in-out` for on-screen movement, `--ease-color` for color.

## Anti
- Don't use built-in CSS easings (`linear`, `ease-in`, default `ease`) for the project's primary motion. They are too weak (see emil-design-eng skill).
- Don't animate non-GPU properties (width, height, top, left, padding, margin).
- Don't go beyond `--dur-slow` without an explicit narrative reason.