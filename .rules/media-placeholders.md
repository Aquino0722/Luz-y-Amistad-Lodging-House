# `.rules/media-placeholders.md`

> **Single source of truth for:** the executable checklist that verifies manifest discipline and placeholder quality.
> **Does NOT own:** image optimization runtime strategy (`.decisions/0014-image-optimization-strategy.md`), component implementation (`.blueprints/media-component.tsx.bp`), or brand palette values (`.design/tokens/color.md`).
> **Authoritative adjacent documents:** `.decisions/0005-media-placeholder-manifest.md`, `.decisions/0014-image-optimization-strategy.md`, `.skills/media-manifest/SKILL.md`, `.blueprints/media-slot.ts.bp`, `.blueprints/media-component.tsx.bp`.

Applies to: any task adding or modifying a visual slot (image, video, gallery item, thumbnail, og image).

## Manifest discipline
- [ ] The new/changed slot is declared in `src/media/manifest.ts` with a unique logical key.
- [ ] The component consumes the slot from the manifest — no path literals, no per-component `<img src="...">` or `<video src="...">`.
- [ ] The slot carries `isPlaceholder: boolean` reflecting its current source.
- [ ] The slot declares the **spec**: exact dimensions, aspect ratio, max weight, allowed formats, semantic role, and alt text in the translation namespace (see `.rules/i18n.md`).

## Placeholder quality
- [ ] Placeholder is **never** a gray box / lorem ipsum. Either:
  - colored blocks from the brand palette (`.skills/brand-system/SKILL.md`), or
  - free-license stock sized **exactly** to the spec.
- [ ] For hero video: the placeholder matches the **same duration, aspect ratio, and approximate weight** as the spec'd real video, so motion/timing tests are valid.
- [ ] Replacing a placeholder with real media is a **manifest change only** — no component or animation code change required.

## Asset registry hygiene
- [ ] Removed slots are deleted from the manifest in the same change that removes the consuming component (no orphan slots).
- [ ] Slot keys are stable across renames where possible (rename with a migration note in the manifest).

## Veto
`quality-guardian` blocks Done on any failing applicable item. See ADR `0005` for *why*.