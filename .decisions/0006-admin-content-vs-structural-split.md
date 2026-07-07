# ADR 0006 — Editable content vs structural entities

## Context
The owner must edit the lodge site without code. But not everything the owner changes is the same kind of thing. Changing a price or a photo is content. Inventing a **new kind of package** or a **new type of experience** involves schema relationships and validation rules that the owner should not be designing in runtime — that path leads to a fragile, buggy in-app schema builder.

## Decision
Split editing into two tiers:

### Content tier (owner edits freely)
- Texts (package descriptions, room copy, experience blurbs, homepage sections, blog, contact, social, SEO).
- Media (per-slot image/video URL — slot registry itself is not owner-editable).
- Prices (numeric, range-checked).
- Availability overrides on existing dates (with optimistic locking per ADR `0002`).
- Published flags (visible/hidden).
- Translations of any of the above when localization is enabled (ADR `0008`).

### Structural tier (owner instantiates pre-modeled templates, then edits content)
- A new package: pick a recognized template (e.g. **VIP**, **Standard**, **Romántico**, **Familiar**), instantiate it, then fill content.
- A new experience: pick from the experience template catalog (e.g. **trek**, **ceremony**, **cooking**, **ride**, **stargazing**), instantiate, fill content.
- A new service: pick a service template (e.g. **breakfast**, **transfer**, **welcome-offering**), instantiate, fill content.

Adding a **new** template (a kind of package/experience/service the system has never seen) is a developer task, accompanied by an ADR and an update to the template catalog. The owner never creates template kinds at runtime.

## Consequences
- Owner autonomy is real within the existing envelope; the envelope is stable and tested.
- Schema changes remain versioned and reviewed — no runtime schema mutation.
- Templates are the API between owner intent and developer modeled logic.
- Admin UI is simpler: "create package" is "instantiate template + fill form", not a free-form schema designer.

## Alternatives considered
- **Fully free-form admin (owner creates new entity kinds at runtime).** Maximum flexibility, maximum bug surface. Rejected.
- **All edits require code.** Owner cannot operate the lodge. Rejected.
- **Content tier only, no templates.** New packages require a developer every time. Rejected as too rigid.

## How-to home
`.skills/admin-content-model/SKILL.md` + `.blueprints/admin-content-row.sql.bp`. Verification: `.rules/security.md`.