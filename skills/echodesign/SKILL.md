---
name: echodesign
description: Apply EchoDesign, the user's personal design language, to websites, apps, graphics, and color palettes. Use when the user selects EchoDesign, says @EchoDesign, or asks to apply their personal design preferences. Covers calm modern surfaces, dark natural palettes, cyan accents, discoverable controls, and playful professional motion.
---

# EchoDesign

Create modern, professional work that feels intentionally simple, smooth, readable, and satisfying to use. Give the user one considered direction and carry it through. Make advanced capability easy to discover at the moment it is needed.

## Start with the task

Read [the design DNA](references/design-dna.md) on each invocation. Use the user's current brief and existing project design system before these defaults. Respect the requested deliverable: a graphic stays a graphic; an app is a usable app. Do not redesign unrelated areas.

Identify the audience, primary task, existing materials, and output format from available context. Choose reasonable defaults and proceed. Ask a focused question only if missing information would materially change the result or prevent completion. Do not reopen the design-preference questionnaire or require moodboard approval for ordinary work.

State the chosen direction briefly, then do the work. Keep implementation detail out of product copy.

## Load only the guidance the task needs

- **Website or app:** read [interface and motion](references/interface-and-motion.md). Read [color and graphics](references/color-and-graphics.md) when choosing or changing visual tokens.
- **Graphic or palette:** read [color and graphics](references/color-and-graphics.md). Apply composition appropriate to the medium instead of copying an app layout.
- **Interpreting examples:** read [approved and rejected references](references/approved-and-rejected.md). Named products are evidence of preferred qualities, not templates to clone.
- **Verification:** use [review and testing](references/review-and-testing.md) before delivering a design, adapting checks to the actual medium and tools.
- **Starting a new unbranded web UI:** optionally adapt [the CSS tokens](assets/tokens.css). These are adjustable defaults, not an application framework or an approved final design.

## Design decisions

1. Establish hierarchy around the user's primary task. Keep the initial surface calm; place secondary and advanced controls in predictable, contextual locations.
2. Use dark natural neutrals by default and preserve **#00aeef** as the preferred accent. Use it with intent for primary actions, active states, and focus. Keep typography readable and color roles consistent.
3. Make interactions legible before use and satisfying during use. Subtle hover treatment, a small lift, immediate press feedback, and a soft release are characteristic. Never delay the action to finish an animation.
4. Use progressive disclosure without making the interface a guessing exercise. Right-click menus and drag gestures need discoverable, keyboard-accessible and touch-accessible alternatives. Primary actions stay findable.
5. Add occasional, contextual delight when it reinforces an interaction. A special slider endpoint can react playfully. Repeated use should feel pleasant through clarity, responsiveness, and craftsmanship.
6. Preserve the user's place during transitions. Keep focused items, selection, reading position, and spatial relationships understandable. Support interruption and reduced motion.
7. Proactively draw on creative component and interaction sources such as [React Bits](https://reactbits.dev/get-started/introduction) to make websites and apps interesting, refreshing, and distinctive. Select and adapt suitable elements rather than stopping at generic controls. React Bits is a preferred example, not an exclusive source or a mandatory dependency; use comparable resources or an original implementation when they fit the project better. Follow the selection guidance in [interface and motion](references/interface-and-motion.md).

## Use the available frontend workflow

For frontend creation, refinement, or visual review, use the installed skills in this order when available:

1. **design-taste** for visual direction, hierarchy, spacing, typography, and accessibility.
2. **animation-systems**, then the smallest relevant set of MengTo motion skills for the task and existing stack.
3. **frontend-design-codex** to render the result, inspect desktop and mobile screenshots, exercise interactions, run visual lint, and iterate.

EchoDesign supplies the user's preferences when a generic skill suggests a conflicting style. Do not install additional skills or libraries merely to satisfy this list. If these skills are unavailable in ChatGPT, use the equivalent design and review steps described in this package. Report any rendering or interaction checks that could not be performed.

On Windows, resolve helpers from the installed user skills directory. Consult that directory's `.shared/windows-frontend-setup.md` when using browser, media, or screenshot-stitching helpers. Keep helper dependencies outside the application; add application dependencies only for actual implementation needs.

## Finish and refine

Deliver the requested result, the key design choice, and a concise account of verification and limitations. Avoid a long design-system report unless requested. A build passing alone does not establish visual quality.

Apply feedback immediately to the current work. Change the reusable EchoDesign files only when the user explicitly asks to update or remember an EchoDesign preference. Keep refinements scoped, distinguish project-specific decisions from general preferences, and preserve the exact accent unless the user changes it. Do not claim a local edit has updated other installed or cloud copies. Never claim a preference was saved in ChatGPT Memory unless that action actually occurred.
