# Design Principles — Luz y Amistad

One-page manifesto. The whole design system should be testable against these.

1. **Sell the experience, not the room.** Every surface transports the visitor emotionally before logistical information. Copy leads with feeling; logistics follow.
2. **Quiet luxury, not expensive luxury.** Restraint, generous whitespace, careful typography, considered motion. Never show-off gradients, heavy chrome, or conspicuous effects.
3. **Organic and warm.** The palette and material metaphor come from the Sacred Valley: foliage greens, terracotta-from-clay, warm wood tones, soft stone neutrals. Nothing corporate, nothing cold-blue, nothing SaaS-gray.
4. **Custom, never templated.** The public site feels handmade for this lodge. shadcn-metal aesthetics and recognizable component defaults stay out of the public site (ADR `0007`).
5. **Motion has a purpose.** Animation either explains, transitions, or transports. If it is only "cool", cut it. (See `.skills/cinematic-motion/SKILL.md`.)
6. **Whitespace is content.** What is omitted is as intentional as what is shown. Hierarchy is built with space, not lines.
7. **Photography is the brand.** Imagery is full-bleed where it can be, framed with respect, never cropped into sterility. The media manifest (ADR `0005`) is the spine.
8. **Performance is aesthetics.** A slow page breaks the impression of luxury. No amount of polish recovers a 4s LCP.
9. **Accessibility is hospitality.** Excluding a visitor via contrast, motion, or pointer design is inhospitable. The hospitality contract extends to accessibility.
10. **Tokens, not numbers.** Every value flows from `.design/tokens/`. Component authors do not invent raw values (ADR `0010`).

## Anti-patterns (the "do not" list)
- SaaS dashboards in the public site.
- Decorative scroll jacking that breaks expected behavior.
- Generic placeholders (gray boxes) in the production build — always brand-respecting placeholders (ADR `0005`).
- Heavy motion under `prefers-reduced-motion`.
- Stock photos without spec compliance in the manifest.
- Hardcoded copy strings in JSX (ADR `0008`).