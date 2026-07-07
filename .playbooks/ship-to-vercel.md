# Playbook — Ship to Vercel

## Goal
Deploy the Next.js application to Vercel with environment variables, domains, and basic health checks.

## Owner
`lead-architect` + `platform-engineer`.

## Before starting
- Read `.decisions/0001-no-separate-backend.md`.
- Read `.rules/security.md`.

## Steps
1. **Prepare environment variables.**
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only)
   - `NEXT_PUBLIC_SITE_URL`
   - Analytics adapter secrets if configured.
   - All in Vercel dashboard; `.env.example` committed without secrets.

2. **Verify Supabase project.**
   - Migrations applied.
   - RLS enabled on every table.
   - Storage buckets created and policies applied.
   - Admin role claim set for owner account.

3. **Configure Vercel project.**
   - Node 20+.
   - Build command: `next build`.
   - Output directory default.
   - Install command: `pnpm install` (or chosen package manager).

4. **Add custom domain (if available).**
   - Configure DNS per Vercel instructions.
   - Set `NEXT_PUBLIC_SITE_URL` to the production domain.

5. **Run production build locally.**
   - `pnpm build` should pass with zero TypeScript errors.
   - Check for build-time env var leaks.

6. **Post-deploy health checks.**
   - Homepage returns 200, LCP < 2.5 s.
   - `/sitemap.xml` and `/robots.txt` reachable.
   - Admin route redirects anon to `/`.
   - Reservation flow submits without error in a staging-like environment.
   - Supabase RLS tests still pass.

7. **Document.**
   - Update `README.md` with deploy notes.
   - Record any ADR needed for deployment-specific decisions.

## Gates
- [ ] `security.md`: no secrets in source, env vars in Vercel.
- [ ] `performance-cwv.md`: LCP target on production build.
- [ ] `seo.md`: sitemap/robots reachable.

## Done
`quality-guardian` signs off on security and deploy configuration.