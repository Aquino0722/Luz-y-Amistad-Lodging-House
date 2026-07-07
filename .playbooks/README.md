# `.playbooks/` — Execution recipes

Playbooks are step-by-step recipes for common multi-step tasks. They are **not** skills (knowledge) or patterns (contracts); they sequence skills, patterns, blueprints, and rules into a build path.

## How to use
1. Read the playbook at the start of the task.
2. Follow the steps in order.
3. After each step, check the embedded gate (usually a rule checklist item or a subagent handoff).
4. At the end, run the applicable `.rules/*` checklist and get `quality-guardian` sign-off where required.

## Files
- `build-immersive-hero-with-placeholder.md`
- `build-packages-system.md`
- `build-reservations-intake.md`
- `build-admin-panel.md`
- `replace-media-placeholders.md`
- `ship-to-vercel.md`
- `add-second-language.md`
- `wire-analytics.md`

## Anti
- Don't put knowledge that belongs in a skill or a pattern into a playbook.
- Don't skip gates.
- Don't add new playbooks for one-off tasks; they are for repeated/important journeys only.