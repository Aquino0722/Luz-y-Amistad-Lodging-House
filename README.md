# Luz y Amistad Lodging House — AI Operating System

This repository is the home for the Luz y Amistad Lodging House project. It currently contains the **AI Operating System (AI-OS)**: the layered set of agents, skills, rules, patterns, blueprints, playbooks, design references, and decisions that will guide any AI coding agent (or human developer) in building and maintaining the project.

The actual Next.js application code does not exist yet; it will be built in later phases using this system as its foundation.

## What is Luz y Amistad?
A premium eco-lodge in Calca, Valle Sagrado, Cusco, Perú. The site does not sell rooms — it sells an experience of tranquility, nature, warmth, and Andean elegance.

## How to navigate this repo

### If you are an AI agent
1. Read `AGENTS.md` first. It is the entry point.
2. Read `.context/project-brief.md` and `.context/glossary.md` for domain context.
3. Find your subagent definition in `.agents/subagents/` to understand your role.
4. Load the skills listed for your role from `.skills/` and `.agents/skills/`.
5. Follow `.rules/*` checklists on every task.

### If you are a human developer
- `AGENTS.md` explains the system in a single page.
- `.decisions/` contains the architectural reasoning (ADRs).
- `.playbooks/` contains execution recipes for major tasks.
- `.blueprints/` contains code scaffolds.
- `.design/` contains the design system: references and tokens.
- `.rules/` contains the quality checklists.

## Architecture at a glance
- **Framework:** Next.js (App Router) + React + TypeScript.
- **Backend:** none separate; Route Handlers + Server Actions inside Next.js.
- **Database / Auth / Storage:** Supabase (Postgres, Auth, Storage).
- **Styling:** Tailwind v4 consuming design tokens from `.design/tokens/`.
- **Motion:** GSAP + ScrollTrigger + Motion (Framer) + Lenis.
- **Deploy:** Vercel.

## Non-negotiable rules
See `AGENTS.md` §3. Highlights:
- No hard-coded media paths; all assets flow through the manifest.
- Availability is decided by Postgres RPC, never by client/server reads.
- Every public write carries an idempotency key.
- RLS enabled and tested on every table, deny-by-default.
- Server-side validation duplicates client validation.
- shadcn components only inside `/app/(admin)/*`.

## Current status
- ✅ AI Operating System generated and in place.
- ⏳ Next.js application (public site, admin, reservations) — pending.

## Building the application
Once the application phase begins, start with the playbooks in `.playbooks/`:
1. `build-immersive-hero-with-placeholder.md`
2. `build-packages-system.md`
3. `build-reservations-intake.md`
4. `build-admin-panel.md`

Then wire analytics and prepare for deployment.

## License and contributions
Private project.