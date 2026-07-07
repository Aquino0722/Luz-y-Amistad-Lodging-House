# AGENTS.md — Luz y Amistad Lodging House

This repository does not only contain a website. It contains an **AI Operating System**: a layered set of agents, skills, rules, patterns, blueprints, playbooks, design references, and decisions that together let any coding agent build, extend, and maintain this project to a consistent standard of quality, security, and brand integrity.

If you are an agent working in this repo, **read this file first**. It is intentionally short. It tells you where to look next, not everything.

---

## 1. What this project is

**Luz y Amistad Lodging House** is a premium eco-lodge in Calca, Valle Sagrado, Cusco, Perú. The product does not sell rooms. It sells an **experience**: tranquility, nature, warmth, Andean elegance, a deep disconnection from the everyday.

Audience: international travelers visiting Cusco / Valle Sagrado, couples and families seeking disconnection, digital nomads, wellness and Andean-culture travelers.

Business model: rooms are sold as **packages**, each combining room + experiences + services.

Full context lives in `.context/project-brief.md`. Glossary (package, room, experience, service) lives in `.context/glossary.md`. Read them before design or domain work.

---

## 2. Stack (closed — do not re-litigate)

| Layer | Choice |
|---|---|
| Framework | Next.js (App Router) + React + TypeScript |
| Backend | None separate. Route Handlers + Server Actions inside Next.js |
| Database / Auth / Storage | Supabase (Postgres, Auth, Storage) |
| Styling | Tailwind v4 + design tokens (see `.design/tokens/`) |
| Motion | GSAP + ScrollTrigger, Motion (motion.dev), Lenis |
| Images / Fonts | next/image, next/font |
| Deploy | Vercel (single deploy target) |

Rationale lives in `.decisions/0001-no-separate-backend.md`. The stack is closed. If you believe an alternative is superior, **write an ADR before acting**; do not silently diverge.

---

## 3. Non-negotiable rules (apply on every task)

These are absolute. Violating any of them invalidates the work, even if it "works".

1. **No hard-coded media paths in components.** All visual assets flow through the media manifest (`.skills/media-manifest.md`, `.blueprints/media-slot.ts.bp`). Reason: `.decisions/0005-media-placeholder-manifest.md`.
2. **Availability of any inventory is decided by Postgres, never by client or server reads.** Use RPC `SECURITY DEFINER` with `FOR UPDATE` in deterministic order. Reason: `.decisions/0002-availability-concurrency.md`.
3. **Every public write operation carries an idempotency key.** Bookings, webhooks, admin writes that mutate shared state. Reason: `.decisions/0003-idempotency-patterns.md`.
4. **RLS is enabled and tested on every table, deny-by-default.** No exceptions, not even "lookup" tables. Reason: `.decisions/0004-rls-roles-single-lodge.md`.
5. **Server-side validation always duplicates client validation.** The frontend is never a security boundary. Zod at both edges.
6. **No secrets in source.** All credentials via Vercel/Supabase env vars. No PII in logs.
7. **shadcn components are allowed only inside `/app/(admin)/*`.** They are forbidden on the public site, which must feel custom and brand-native. Reason: `.decisions/0007-shadcn-admin-only.md`.
8. **Motion respects `prefers-reduced-motion`.** No transform-based motion under reduce; opacity and color transitions remain. Reason: `.skills/cinematic-motion.md`, `.rules/motion-discipline.md`.
9. **Strings never live as literals in presentation JSX.** Use translation helpers or the content/media manifest. Reason: `.decisions/0008-i18n-readiness.md`, `.rules/i18n.md`.
10. **The owner content model splits editable content from structural entities.** Owners edit content freely; new packages/experiences come from instantiating pre-modeled templates. Reason: `.decisions/0006-admin-content-vs-structural-split.md`.
11. **Tracking events follow the project taxonomy.** No ad-hoc event names. Reason: `.decisions/0009-analytics-taxonomy.md`, `.rules/analytics.md`.
12. **No duplicated knowledge across agents/skills/rules/patterns/playbooks.** Each concept has a single home; others link to it.

The full checklists that operationalize these rules live in `.rules/`. They are the contract that `quality-guardian` enforces.

---

## 4. Subagents (exactly five)

| # | Subagent | Role | Loads |
|---|---|---|---|
| 1 | `lead-architect` | Orchestrator. Routes briefs, maintains coherence, approves exceptions, owns ADRs. | `AGENTS.md`, all ADRs, `.context/*` |
| 2 | `experience-engineer` | Public site: layout, design tokens, components, motion, storytelling. | brand-system, luxury-hospitality-ui, cinematic-motion, media-manifest, hospitality-copywriting, gsap-*, framer-motion-animator, tailwind-v4-shadcn, emil-design-eng, nextjs-app-router-patterns, vercel-react-best-practices |
| 3 | `platform-engineer` | Server layer: Route Handlers, Server Actions, Supabase client, Zod, RPC/PL-pgSQL, RLS, Storage, idempotency, webhooks. | supabase-postgres, supabase-reservations, idempotency-concurrency, nextjs-app-router-patterns, vercel-react-best-practices |
| 4 | `admin-engineer` | Admin panel for the non-technical owner. shadcn-allowed zone. Content editing, uploads, optimistic locking UX. | admin-content-model, tailwind-v4-shadcn, brand-system (visual constancy only), media-manifest, idempotency-concurrency |
| 5 | `quality-guardian` | Cross-cutting gate. Has **veto** on tasks touching data/auth/availability. Enforces all `.rules/*`. | All `.rules/*`, all ADRs, brand-system, accessibility, performance, security benchmarks |

Detailed definitions: `.agents/subagents/*.md`.

Only `quality-guardian` has veto. Without its sign-off, a task that touches data, auth, availability, RLS, idempotency, or analytics is **not done**.

---

## 5. Where to look — index of the system

| You want to ... | Go to |
|---|---|
| Understand the WHY of a decision | `.decisions/` (ADRs) |
| Know what to verify before merging | `.rules/` (executable checklists) |
| Apply the brand visually | `.skills/brand-system/SKILL.md` |
| Design a luxury hospitality interaction | `.skills/luxury-hospitality-ui/SKILL.md` |
| Animate something (motion language) | `.skills/cinematic-motion/SKILL.md` |
| Add a new visual asset / placeholder | `.skills/media-manifest/SKILL.md` + `.blueprints/media-slot.ts.bp` |
| Write Postgres RPC for booking | `.skills/supabase-reservations/SKILL.md` + `.blueprints/rpc-availability.sql.bp` |
| Add idempotency / dedup / webhook safety | `.skills/idempotency-concurrency/SKILL.md` |
| Build admin editing of content | `.skills/admin-content-model/SKILL.md` |
| Track a new product event | `.skills/product-analytics/SKILL.md` + `.rules/analytics.md` |
| Build a known UI component | `.patterns/` (purpose, structure, constraints, mistakes, reuse) |
| Follow a known multi-step task | `.playbooks/` (recipes with checkpoints) |
| Use a ready-made code scaffold | `.blueprints/` (Route Handler, RPC, RLS, Zod, manifest slot, ...) |
| Study a design reference | `.design/refs/` (philosophy, not copies) |
| Read design tokens | `.design/tokens/` |
| Read project memory | `.context/` |

Each directory above has its own index or README explaining its conventions.

---

## 6. Definition of Done

A task is done when **all** are true:

1. Code runs and the intended behavior is demonstrable.
2. Relevant `.rules/*` checklist passes (especially `security.md`, `concurrency-idempotency.md`, `media-placeholders.md`, `accessibility.md`, `performance-cwv.md`, `i18n.md`, `analytics.md` when applicable).
3. If the task touches data, auth, availability, RLS, idempotency or analytics: `quality-guardian` has signed off, including RLS-proven-on-every-table and RPC-with-locking verification.
4. ADRs are added for any architectural choice that diverges from defaults.
5. No knowledge is duplicated: each new concept has one home; others link.
6. Placeholders are honored for any media not yet real, and the manifest is updated rather than the component.

---

## 7. How to request an exception

If a rule here or in `.rules/` feels wrong for a specific case: do not silently violate it. Write a short ADR in `.decisions/` describing context, the proposed exception, consequences, and alternatives. `lead-architect` reviews. Records of exceptions are part of the system.

---

## 8. Working with this AI-OS as a reusable framework

This system is designed to be reusable as the foundation for future premium projects, not only this lodge. When extending it:

- Prefer adding a `.rules/` checklist, a `.patterns/` contract, or a `.skills/` skill over adding prose inside a playbook.
- Do not duplicate knowledge across files. If two files start explaining the same concept, refactor: pick one home, link from the other.
- Keep `AGENTS.md` lean. It is the entry point, not the encyclopedia.
- When in doubt between cleverness and maintainability, choose maintainability.