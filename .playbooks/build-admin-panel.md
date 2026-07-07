# Playbook — Build admin panel

## Goal
Build the owner admin panel: auth-protected layout, dashboard, content editing, media uploads, package/experience/service management, reservation list, SEO settings.

## Owner
`admin-engineer` (primary), `platform-engineer` (RPCs + RLS), `experience-engineer` (token constancy only).

## Before starting
- Read `.skills/admin-content-model/SKILL.md`.
- Read `.skills/brand-system` (token constancy only).
- Read `.rules/security.md`, `.rules/concurrency-idempotency.md`, `.rules/media-placeholders.md`, `.rules/accessibility.md`.

## Steps
1. **Set up admin layout.**
   - `/app/(admin)/*` route group.
   - shadcn-allowed only here (ADR `0007`).
   - Server-side auth check redirecting non-admin to `/`.
   - Left rail nav: Dashboard, Contenido, Paquetes, Experiencias, Servicios, Reservas, Medios, SEO, Configuración.

2. **Create admin RPCs.**
   - `update_experience_content` / `update_package_content` with `version` check (`.blueprints/admin-content-row.sql.bp`).
   - `create_package_instance` from template (does not create new template kinds).
   - `admin_upload_media` with MIME/size/dimension validation.
   - `update_reservation_status` for owner review.

3. **Build content editing forms.**
   - Form fields for each translatable content row.
   - Show current `version` and last-updated timestamp.
   - On submit, send expected version; on conflict, show reload/retry UI.
   - All labels and helper text from i18n namespace (admin has its own namespace).

4. **Build media upload UI.**
   - Upload validates MIME by magic bytes, file size, dimensions.
   - Writes to `public-media` or `admin-uploads` bucket.
   - Updates the content slot `src` or manifest `src` as appropriate.

5. **Build structural-instance lists.**
   - Packages, experiences, services: list of instances.
   - "Crear" opens template picker, then content form.
   - No runtime schema creation.

6. **Build reservation list.**
   - Read-only table; status update via RPC.
   - Mask PII where possible; owner sees guest contact only in detail view.

7. **Build SEO settings page.**
   - Global metadata (site title, description, OG image slot, contact, social links).
   - Stored in `site_content` table.

8. **Apply brand tokens.**
   - Use project color/spacing/radius tokens over shadcn defaults.
   - Body font remains `--font-body`; no display serif in admin UI.

## Gates
- [ ] `security.md`: admin routes protected, RLS admin-only, upload validation, no PII in logs.
- [ ] `concurrency-idempotency.md`: optimistic locking on content edits, idempotency keys on admin writes.
- [ ] `media-placeholders.md`: uploaded media respects slot specs.
- [ ] `accessibility.md`: AA baseline for admin (focus, labels, modals).

## Done
`quality-guardian` signs off.