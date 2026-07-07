# ADR 0014 — Image optimization strategy

## Context
The site is photography-driven: hero video, gallery, room and package images. Large unoptimized assets destroy Core Web Vitals and the luxury perception. At the same time, real media is pending and will be delivered asynchronously.

## Decision
Use a **hybrid pipeline**:

### Source assets
- Hero video and large gallery assets live in **Supabase Storage** (or `/public/media/` for placeholders only).
- Source uploads are validated against the media manifest spec (dimensions, weight, format) per `.skills/media-manifest/SKILL.md`.

### Optimization at request time
- All raster images are served through **`next/image`** with `sizes` and modern formats (AVIF/WebP).
- **`next/image`** is the primary optimization layer for the public site. It handles responsive srcset, format negotiation, and caching.
- Supabase Storage is the origin; Next.js optimizes on-demand through its built-in image optimization API.

### Supabase Image Transformations (secondary)
- Use Supabase Image Transformations **only** for admin thumbnails or server-side pre-computation where `next/image` is not available (e.g. OG images generated at build time or in an Edge Function).
- Do not bypass `next/image` for public-site images.

### Placeholder strategy
- Placeholder images are static files under `/public/media/placeholders/` or colored blocks.
- They are optimized by hand before commit (≤100 KB each) because they are few and long-lived.
- The manifest declares the real asset spec; the placeholder must match dimensions/aspect ratio so layout shift does not occur on replacement.

### Responsive images
- Every `next/image` usage declares `sizes` matching its layout container.
- Hero uses `priority` and `fill` with an explicit `sizes="100vw"`.
- Gallery uses `loading="lazy"` and container-aware `sizes`.
- `srcSet` is never hand-written; let `next/image` generate it.

### Future media replacement workflow
1. Real asset delivered and validated against manifest spec.
2. Asset uploaded to Supabase Storage.
3. Manifest `src` updated to the Storage public URL.
4. `isPlaceholder` set to `false`.
5. No component code changes.
6. `next/image` cache invalidates via URL change or explicit revalidation.

## Consequences
- Single optimization runtime (`next/image`) for the public site.
- Supabase Storage remains the source of truth for media URLs.
- Placeholders stay lightweight and layout-stable.
- Migration to a CDN later only requires changing the image loader, not components.

## Anti-patterns
- Serving unoptimized original images to users.
- Hand-rolling responsive `srcSet`.
- Using Supabase transforms for public-site hero/gallery instead of `next/image`.
- Allowing placeholders with different aspect ratios from real assets.

## How-to home
`.skills/media-manifest/SKILL.md`, `.rules/media-placeholders.md`, `.rules/performance-cwv.md`, `.blueprints/media-component.tsx.bp`.