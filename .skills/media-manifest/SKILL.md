---
name: media-manifest
---

# Skill — Media Manifest

> **Single source of truth for:** the placeholder-to-real media architecture and manifest discipline.
> **Does NOT own:** image optimization runtime strategy (`.decisions/0014-image-optimization-strategy.md`), component implementation (`.blueprints/media-component.tsx.bp`), or raw token values for placeholder colors (`.design/tokens/color.md`).
> **Authoritative adjacent documents:** `.decisions/0005-media-placeholder-manifest.md`, `.decisions/0014-image-optimization-strategy.md`, `.rules/media-placeholders.md`, `.blueprints/media-slot.ts.bp`, `.blueprints/media-component.tsx.bp`.

This skill defines the architecture for managing visual assets in a project where the real media is pending. It is the practical discipline behind ADR `0005-media-placeholder-manifest.md`.

## Core concept
Every visual asset is a **slot** declared in a single typed TS manifest. Components never reference files by path; they consume slots by key. When real media arrives, the change happens in the manifest only.

## Why a manifest
- **Single source of truth.** The `isPlaceholder` count is the project readiness metric.
- **Refactor safety.** Renaming a slot key is a TypeScript refactor; typos are compile errors.
- **Spec discipline.** Every slot carries dimensions, aspect ratio, max weight, formats, and alt translation key. This prevents "give me a video, any video".
- **Brand-respecting placeholders.** Placeholders match the brand palette or are spec-compliant stock, never generic gray boxes.

## The manifest slot structure
See `.blueprints/media-slot.ts.bp` for the TypeScript contract. Each slot contains:
- `key` — stable logical identifier (e.g. `hero.drone`, `room.vip-1`, `gallery.wall-01`).
- `role` — what kind of asset (hero-video, gallery-photo, og-image, thumbnail...).
- `src` — current source path. Either a placeholder in `/public/media/placeholders/` or a real remote/Supabase path.
- `isPlaceholder` — boolean flag. The readiness dashboard counts these.
- `altKey` — translation-key for alt text (see `.rules/i18n.md`).
- `spec` — exact width, height, aspect ratio, max bytes, allowed formats, optional duration for video.

## Slot naming conventions
- Use dot-notation: `<category>.<identifier>`.
- Categories: `hero`, `gallery`, `room`, `experience`, `package`, `og`, `admin`, `shared`.
- Identifiers are kebab-case, descriptive, stable across renames where possible.

## Placeholder policy
Placeholders are temporary but **brand-intentional**. Acceptable:
- A CSS-styled block using tokens from `.design/tokens/color.md`.
- A free-license stock photo/video cropped exactly to the slot spec.

Not acceptable:
- Gray box, placeholder.com, lorem ipsum text.
- Any placeholder that violates the spec (wrong aspect ratio, wrong duration for hero video).
- A placeholder that the team would be embarrassed to show to the owner.

## Component consumption rule
- Components accept a slot key (or a `MediaSlot` object) as a prop.
- No string paths in JSX. A literal path is a bug.
- Example:
  ```tsx
  <HeroVideo slot={manifest['hero.drone']} />
  ```
  Not:
  ```tsx
  <video src="/hero-drone.mp4" />
  ```

## Replacing placeholders with real media
1. Real asset is delivered.
2. Asset is validated against the slot spec (dimensions, aspect, weight, format).
3. If video: upload to Supabase Storage and/or replace `/public/media/placeholders/...` with the final file.
4. Update the manifest: change `src`, set `isPlaceholder: false`.
5. **Do not touch component code.** If component code changes, the manifest contract failed.

## Admin future
Eventually the owner will swap `src` from the admin panel (content tier, ADR `0006`). The **slot registry** (which keys exist and their specs) remains developer-controlled; the owner edits only the `src` and published media text.

## Tracking
- The `isPlaceholder` count should be visible to the team (a simple exported function `countPlaceholders()` in the manifest).
- Analytics events `gallery_open`, `experience_view` refer to `slotKey` in payloads.

## Anti-patterns
- Hardcoding media paths in components — violates `.rules/media-placeholders.md`.
- Allowing a component to accept a raw `src` string as a fallback — the fallback always becomes the default.
- Not declaring alt text in the translation namespace.
- Removing a placeholder image from `/public` without deleting the slot from the manifest.

## Combines with
- `.decisions/0005-media-placeholder-manifest.md` (why)
- `.rules/media-placeholders.md` (verification)
- `.blueprints/media-slot.ts.bp` (code scaffold)
- `.skills/brand-system` (placeholder colors and photography direction)
- `.rules/i18n.md` (alt keys from translation namespace)

## One test
If you cannot replace every real media asset in the site by changing **only** the manifest, the architecture is wrong.