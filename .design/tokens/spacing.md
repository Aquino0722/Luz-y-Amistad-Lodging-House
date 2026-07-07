# Spacing tokens

Base unit 4px. Scale is geometric with deliberate jumps to support the project's generous-whitespace principle (`.design/principles.md`).

## Scale
| Token | Value | Use |
|---|---|---|
| `--space-0`  | 0       | flush |
| `--space-px` | 1px     | hairlines |
| `--space-2xs` | 4px    | tight icon-to-label |
| `--space-xs` | 8px     | inline element separation |
| `--space-sm` | 12px    | small-gap form fields |
| `--space-md` | 16px    | default card padding, list gap |
| `--space-lg` | 24px    | section-internal rhythm |
| `--space-xl` | 40px    | between major blocks |
| `--space-2xl` | 64px  | section vertical breathing |
| `--space-3xl` | 96px  | page-level rhythm (mobile) |
| `--space-4xl` | 160px | page-level rhythm (desktop) |
| `--space-5xl` | 240px | hero / storytelling vertical pauses |

## Intent
- The public site leans into the larger end. Generous whitespace signals luxury and calm.
- The admin leans to the smaller/mid end — density helps a non-technical owner see state.
- Section vertical rhythm between storytelling blocks is at minimum `--space-2xl`; never compress below `--space-xl` on the public site.

## Anti
- Don't invent a value between tokens (no `13px`). If a 12 or 16 doesn't work, the design is wrong, not the spacing.
- Don't use raw `rem`/`px` literals in components — go through the token.