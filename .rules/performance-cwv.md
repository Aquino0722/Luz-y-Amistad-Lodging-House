# `.rules/performance-cwv.md`

> **Single source of truth for:** the executable checklist that verifies Core Web Vitals patterns.
> **Does NOT own:** image optimization runtime strategy (`.decisions/0014-image-optimization-strategy.md`), motion language (`.skills/cinematic-motion/SKILL.md`), or design token values (`.design/tokens/`).
> **Authoritative adjacent documents:** `.rules/motion-discipline.md`, `.decisions/0014-image-optimization-strategy.md`, `.skills/cinematic-motion/SKILL.md`.

Applies to: any task touching the public site, components, images, fonts, motion, or data fetching.

## Core Web Vitals targets (public site, mobile profile)
- [ ] **LCP** ≤ 2.5s on the homepage and any package/experience page at simulated 4G, mid-tier mobile.
- [ ] **CLS** ≤ 0.1 on all pages.
- [ ] **INP** ≤ 200ms on all pages.

## Images
- [ ] All raster images use `next/image` (no raw `<img>`).
- [ ] `sizes` attribute is set per usage context (not omitted).
- [ ] Hero video image fallback poster is provided.
- [ ] Priority hint (`priority`) used only on the LCP element of the page; do not over-prioritize.
- [ ] AVIF/WebP are served; no PNG/JPEG-only sources for photographs.

## Fonts
- [ ] All custom fonts loaded via `next/font` (no `@font-face` to CDN).
- [ ] Variable fonts preferred; the number of font families ≤ 3.
- [ ] Font-display behavior uses Next.js defaults (do not override to `swap` for body text where it causes layout shift).

## Code splitting & motion
- [ ] GSAP, Motion, and Lenis are dynamically imported on the client; they are not in the global bundle of a static marketing page.
- [ ] Components using `'use client'` carry only what they need; server components hold page structure.
- [ ] Server Components by default; `'use client'` only where state, events, or motion require it.
- [ ] Motion libraries behind a `prefers-reduced-motion` aware wrapper (see `.rules/motion-discipline.md`).

## Data fetching
- [ ] Public pages avoid client-side fetch cascades; Server Components fetch with caching where appropriate.
- [ ] No `await` chains on independent sources; parallelize where possible.
- [ ] Revalidate tags / revalidate times are explicit, not accidental defaults.

## Bundle
- [ ] No accidental dependency on shadcn/ui in the public site (per ADR `0007`).
- [ ] No dev-only dependencies imported from production code.

## Veto
`quality-guardian` blocks Done on any failing applicable item. (CWV cannot be tested in CI today, so the contract is on the *patterns* that produce good CWV, not measurement.)