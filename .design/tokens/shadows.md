# Shadow tokens

Shadows are subtle and warm. Never use neutral/zinc shadow defaults; tint with the wood/clay palette.

## Scale
| Token | Value | Use |
|---|---|---|
| `--shadow-sm`  | `0 1px 2px rgba(74,51,34,0.06)` | admin table rows, subtle separation |
| `--shadow-md`  | `0 2px 8px rgba(74,51,34,0.08)`  | cards on light, hover lift on media |
| `--shadow-lg`  | `0 8px 28px rgba(74,51,34,0.12)` | raised surfaces, modals, dropdowns |
| `--shadow-xl`  | `0 24px 64px rgba(74,51,34,0.16)` | hero overlays where depth-read matters |

## Intent
- Shadows read as **material warmth**, not chrome. They are warm-tinted (wood/clay base), never cold gray.
- The public site leans on **light, air, and whitespace** for separation more than shadow. Default to *no shadow*; add only where depth genuinely aids legibility.
- The admin uses shadows for raised surfaces (active row, dropdown) — small and crisp.

## Anti
- No drop shadows on body text. No heavy shadows under hero imagery (let photography carry depth).
- No glow shadows; this is not a SaaS dashboard.