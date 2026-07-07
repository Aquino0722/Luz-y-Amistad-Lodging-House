# Container tokens

| Token | Max width | Use |
|---|---|---|
| `--container-prose`   | 680px   | long-form article copy, package body description |
| `--container-content` | 1080px  | standard content rail (text + sidebar media) |
| `--container-wide`    | 1320px  | gallery grids, package cards row |
| `--container-bleed`   | 1600px  | hero-internal content, large media grids |
| `--container-fluid`   | 100vw   | full-bleed hero, footer backgrounds |

## Intent
- Default container is `--container-content`. Choose `--container-wide` only when displaying a row of cards or a media grid.
- Storytelling pages alternate `--container-bleed` (immersive beat) with `--container-prose` (reflective beat) to create rhythm.
- Side padding scales with breakpoint; never reuse fixed px side padding.

## Anti
- Don't invent widths between tokens.
- Don't use `--container-fluid` for body content; it's for full-bleed media only.