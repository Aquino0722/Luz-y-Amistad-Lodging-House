# Typography tokens

## Families
- `--font-display: "Fraunces", serif` — display serif, warm and characterful, used for hero/headlines only.
- `--font-body: "Inter", sans-serif` — body sans, optimized for screen.
- `--font-mono: "JetBrains Mono", monospace` — admin/code surfaces only; rare on the public site.

Loaded via `next/font` (ADR `0010` + `.rules/performance-cwv.md`). Total families ≤ 3.

## Type scale (modular, ratio ~1.2)
| Token | Size | Line height | Use |
|---|---|---|---|
| `--text-xs`   | 0.75rem  | 1.45 | metadata, captions, fine print |
| `--text-sm`   | 0.875rem | 1.5  | secondary body, table cells |
| `--text-base` | 1rem     | 1.6  | body |
| `--text-lg`   | 1.125rem | 1.55 | lead paragraph |
| `--text-xl`   | 1.25rem  | 1.45 | section sub-heading |
| `--text-2xl`  | 1.5rem   | 1.35 | card heading |
| `--text-3xl`  | 1.875rem | 1.25 | page heading |
| `--text-4xl`  | 2.25rem  | 1.18 | hero secondary |
| `--text-5xl`  | 3rem     | 1.1  | hero primary |
| `--text-6xl`  | 3.75rem  | 1.05 | display-only hero, no body text |

## Weights
- `--weight-regular: 400`
- `--weight-medium: 500` (body emphasis, never bold links)
- `--weight-semibold: 600` (buttons, sub-headings)
- `--weight-display: 380` (Fraunces optical — set as variable axis, *not* weight 400, gives display warmth)

## Letter spacing
- `--tracking-tight: -0.012em` display
- `--tracking-normal: 0`
- `--tracking-wide: 0.04em` eyebrows, labels (use sparingly, uppercase only)
- `--tracking-extra-wide: 0.18em` section labels — max 4 chars worth

## Intent
- Display serif carries the page emotionally. Hero, section-head hero text only. Never body text.
- Body sans (Inter) reads well at small sizes and international scripts.
- Eyebrow labels are uppercase + tracking; use sparingly as "section eyebrows" — never as pseudo-headings.
- Heading hierarchy uses size; weight is constant.

## Anti
- Don't use display serif below `--text-2xl` — at small sizes it loses warmth.
- Don't bold body text for emphasis; use color/size/weight-medium only.
- Don't mix two display families.