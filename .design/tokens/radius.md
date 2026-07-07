# Radius tokens

## Scale
| Token | Value | Use |
|---|---|---|
| `--radius-none`   | 0       | hero full-bleeds, image edges that touch viewport edges |
| `--radius-sm`     | 4px     | small inline elements (chips, status dots) |
| `--radius-md`     | 8px     | inputs, buttons, admin cards |
| `--radius-lg`     | 14px    | public-site cards (warmer than sharp) |
| `--radius-xl`     | 22px    | media containers, hero-internal panels |
| `--radius-pill`   | 9999px  | pills, social icons, small CTAs |

## Intent
- The public site uses `--radius-lg` / `--radius-xl` — soft, organic, warm. Avoid sharp rectangles on content-bearing surfaces.
- The admin uses `--radius-md` — calmer than sharp, denser than the public site.
- Hero edges and full-bleed gallery items are flush (radius-none) — the photograph fills its frame.
- Pills reserved for small CTAs and status indicators.

## Anti
- Don't mix radii within one composition arbitrarily — pick one radius per layer of the hierarchy.
- Don't round images that need to read as built-into architecture.