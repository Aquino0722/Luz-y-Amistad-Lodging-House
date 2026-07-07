# ADR 0005 — Media placeholder manifest

## Context
The real media (drone hero video, gallery photos, room shots, experience photos) does not exist yet. Visual development cannot wait for it. At the same time, we cannot let every agent hard-code image paths inside components — when real media arrives, that becomes a sprawling refactor and a freshness hazard.

## Decision
There is exactly **one** authoritative media manifest in TS, at `src/media/manifest.ts`, fully typed. Components never reference media paths by string literals. They consume slots from the manifest. The manifest declares for every slot:

- the logical key (`hero.drone`, `gallery.wall-01`, `room.vip-1`, ...),
- the current source (placeholder path OR remote URL OR Supabase Storage path),
- the placeholder flag (`isPlaceholder: boolean`),
- the spec: exact dimensions, aspect ratio, max weight, allowed formats, semantic role, alt text in the project's translation namespace.

Placeholders are **never generic gray/lorem placeholders**. They are either:
- colored blocks matching the brand palette (see `.skills/brand-system/SKILL.md`), or
- free-license stock sized to the exact spec for motion/timing tests.

The animation/ScrollTrigger work for the hero is built and **tested** against a placeholder of the exact same dimensions/duration/aspect-ratio as the real drone video. Replacing the real video later is a **manifest change only** — no code change.

When real media is delivered, the owner updates the source from the admin (or, today, the developer edits the manifest); the component does not move.

## Consequences
- Every new visual slot forces a spec declaration up front.
- Inventory of media gaps is the manifest itself; the `isPlaceholder` count is the readiness metric.
- Manifest is a TS module, so renames are refactor-safe and typos are compile errors.
- The admin eventually edits content (image URLs/captions) via the content model (ADR `0006`); the technical *slot registry* (which keys exist, their specs) remains crystallized.

## Alternatives considered
- **JSON manifest.** Loses compile-time type safety; no autocomplete in JSX. Rejected.
- **Hard-coded paths per component.** Freshness hazard, scattered refactor. Rejected.
- **Generic placeholders (gray boxes).** Break brand impression during motion/timing tests. Rejected.

## How-to home
`.skills/media-manifest/SKILL.md` + `.blueprints/media-slot.ts.bp`. Verification: `.rules/media-placeholders.md`.