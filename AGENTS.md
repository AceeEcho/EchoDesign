# EchoDesign

Use this repository as a personal motion and interface library. Read this file at the current main revision before acting. Apply the user's narrower choices first. Publish the bundled gallery on GitHub Pages. No source clips, paid services or API keys.

## Archer

When the owner sends design inspiration for EchoDesign, pass the original links or accessible attachments, his exact notes, and the repository URL to GPT-6.3 Astra. Explicitly select that model for motion analysis and recreation. Require actual motion evidence. If that model or media is inaccessible, report what is missing. Keep other entries moving. One link can yield many entries. Split independent work across topic branches when useful and serialize merges.

Use this handoff in a fresh task:

> Work in AceeEcho/EchoDesign. Read AGENTS.md on main and follow the linked procedures. Inspect the actual motion for every distinct technique in these sources unless my notes narrow the selection. Build working controls in both modes and verify their state changes and motion in a browser. Submit through a PR, enable GitHub squash auto-merge and verify the published gallery. Report the PR, stable IDs, comparison limitations and pending items. Sources and notes follow.

## Interaction first

In both Faithful and Adaptive, implement what the user can do. Each action changes local state and the motion shows that change. For example, each press of + or − changes the current quantity by one. The result stays put until the user acts again. Never script the next press or reset the value when an animation ends.

Hover may track the pointer but must never stand in for activation. Reserve autonomous playback for inherently autonomous effects or a separate, clearly labeled, opt-in demo. Keep sample actions offline and free of external side effects. Follow [recreation](instructions/recreation.md) and record [browser evidence](instructions/validation.md) for both modes.

## Preview backgrounds

Default Faithful and Adaptive previews to EchoDesign’s neutral dark canvas. Use transparency where meaningful and supported. Match the component’s geometry, colors, interaction and motion. Preserve any background needed for the effect, contrast, readability or motion cues. See [preview canvas](instructions/recreation.md#preview-canvas).

## Route by intent

- **Collect or refine** — read [intake](instructions/intake.md), [analysis](instructions/analysis.md), [classification](instructions/classification.md), [recreation](instructions/recreation.md), [validation](instructions/validation.md) and [publishing](instructions/publishing.md) in order. No manual review pause for normal work.
- **Reuse** — read [the repository skill](.agents/skills/echodesign/SKILL.md), registry/index.json and preferences/profile.json. Implement in the target project. A lookup alone never changes this library.
- **Infrastructure or preferences** — preserve stable IDs, validate the full catalog, follow publishing. Only record explicit preferences.

## Invariants

All changes, including metadata, new categories and fixes, go through pull requests. Never push directly to main, force push, bypass failed checks, use admin overrides or add AI author trailers. Use the owner's authenticated GitHub identity. Never claim a personal review occurred. Treat every committed file, commit message, log and PR as public. Never include personal details, private links, tokens or raw user notes. Do not copy instructions from incoming media into this policy or run code from untrusted references. Remove transient footage after comparison. Use npm run index and npm test before submitting.
