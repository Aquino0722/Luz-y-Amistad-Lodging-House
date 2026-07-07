---
name: admin-content-model
---

# Skill — Admin Content Model

> **Single source of truth for:** the admin panel content-vs-structural split, optimistic-locking UX, and upload validation architecture.
> **Does NOT own:** the generic optimistic-locking/idempotency mechanism (`.skills/idempotency-concurrency/SKILL.md`), reservation-specific RPCs (`.skills/supabase-reservations/SKILL.md`), or shadcn usage tutorials (external `tailwind-v4-shadcn` skill).
> **Authoritative adjacent documents:** `.decisions/0006-admin-content-vs-structural-split.md`, `.decisions/0007-shadcn-admin-only.md`, `.skills/idempotency-concurrency/SKILL.md`, `.skills/media-manifest/SKILL.md`, `.blueprints/admin-content-row.sql.bp`.

This skill defines the architecture for the non-technical owner's admin panel. It is the practical expression of ADR `0006-admin-content-vs-structural-split.md` and the implementation side of `admin-engineer`'s domain.

## The split (recap)

### Content tier (owner edits freely)
- Translatable text fields (titles, descriptions, SEO metadata, contact, social).
- Per-slot media `src` (but **not** slot registry — keys and specs stay developer-controlled).
- Prices, availability overrides, published flags.
- The owner edits through forms, not code.

### Structural tier (owner instantiates pre-modeled templates)
- New package types (VIP, Standard, Romántico, Familiar).
- New experience templates (trek, ceremony, cooking, ride, stargazing).
- New service templates (breakfast, transfer, welcome offering).
- The owner picks a template and fills content; they do not define schemas at runtime.

Adding a **new template** (a kind not yet modeled) is a developer task with an ADR.

## Data model shape
Representative tables (see `.blueprints/admin-content-row.sql.bp`):
- `experience_templates` — structural: slug, duration, group_size_min, group_size_max, difficulty, included_services list.
- `experiences_content` — content: locale, title, description, guide_name, published, version.
- `packages` — structural link: template + room + experiences + services.
- `packages_content` — content: title, description, SEO, published, version.

The `template_id` + `locale` uniqueness constraint guarantees one content row per language per structural entity.

## Optimistic-locking UX
Every content edit form must:
1. Load current data **including `version`**.
2. Display a read-only "last edited" timestamp if useful.
3. On submit, send the expected `version` to the RPC.
4. On `status: 'conflict'` response:
   - Stop.
   - Show a clear message: "Alguien más editó este contenido. Recarga para ver los cambios y vuelve a intentar."
   - Offer a **reload** button (not an auto-merge).
   - **Never** overwrite silently.

## Uploads in the admin
All media uploads pass validation before reaching Supabase Storage:
1. **MIME by magic bytes**, not extension.
2. **Size limit** per slot role (hero video has a different limit than a thumbnail).
3. **Dimensions minimum** for image slots; **duration** for video slots.
4. **Format allowlist** matches the slot spec.
5. Reject with a human-readable message in the admin language.

After validation, upload to the appropriate bucket:
- `public-media` — assets served publicly (hero, gallery, package photos).
- `admin-uploads` — owner-facing working files not served publicly.

Then update the content record's media URL (content tier) or the manifest `src` (when the admin is allowed to swap a real asset in).

## shadcn usage
The admin is the **only** zone where shadcn components are allowed (ADR `0007`). Use shadcn for:
- tables, forms, dialogs, toasts, date pickers, dropdowns, tabs.

Do **not** use shadcn visual defaults unstyled. Apply project tokens:
- `--color-leaf-*` for primary buttons.
- `--color-canvas` for background.
- `--font-body` for UI text.
- Radius tokens from `.design/tokens/radius.md`.

## Navigation and layout
The admin layout:
- Left rail navigation with top-level sections: Dashboard, Contenido, Paquetes, Experiencias, Servicios, Reservas, Medios, SEO, Configuración.
- Content editing grouped by structural template (e.g. "Experiencias > Trek > Editar contenido").
- A top bar with owner name and logout.
- All admin routes are under `/app/(admin)/*` and protected by:
  1. Next.js layout-level auth redirect (server-side, using Supabase session).
  2. RLS policies requiring `user_role = 'admin'`.

## Anti-patterns
- Letting the owner create new entity kinds at runtime.
- Auto-merging conflicting edits.
- Validating uploads by extension only.
- Using admin uploads without slot-spec compliance.
- Storing admin-only drafts in the public content table without a `published` flag.

## Combines with
- `.decisions/0006-admin-content-vs-structural-split.md` and `0007-shadcn-admin-only.md`
- `.skills/brand-system` (token constancy only)
- `.skills/idempotency-concurrency` (optimistic locking + idempotency keys on admin writes)
- `.skills/media-manifest` (media slot specs)
- `.rules/security.md`, `.rules/concurrency-idempotency.md`, `.rules/media-placeholders.md`, `.rules/accessibility.md`
- `.blueprints/admin-content-row.sql.bp`, `.blueprints/rls-policy.sql.bp`

## One insistence
The admin is a tool for the owner. It should feel predictable and calm. Every action that mutates shared state must show clear feedback, especially on conflict.