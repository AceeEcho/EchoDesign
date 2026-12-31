# Validate

## Exercise both modes in a browser

Open Faithful and Adaptive standalone offline and in the bundled gallery using an isolated browser profile. Operate the visible controls. Check browser errors, network attempts and unintended side effects. Run platform tests for native implementations.

1. Check the initial state, act once, then wait longer than the full reference sequence and move the pointer away. Verify the intended result remains visible and accessible. Repeat, interrupt mid-transition, reverse rapidly and check the final state against the actual inputs. Check bounds and reset where applicable.
2. For an Add stepper, try Add → 1, + → 2, + → 3, − → 2. Pause between actions, then vary the order and go beyond the recorded numbers within the allowed range. Check that idle time changes nothing and each press changes the value exactly once. Test the lower bound and verify that + and − are independently focusable and operable when enabled.
3. Repeat with keyboard and touch. Check focus, drag tracking, release, cancellation and keyboard alternatives where relevant. Move, stop and reverse the pointer over hover effects. Verify hover alone never activates a control. For playback controls, test start, pause, resume and reset. Check that stopping an optional demo restores the user's state. With reduced motion enabled, verify the same actions and results.
4. Check narrow tiles and wide expanded views at rest, mid-transition and after settling. Inspect stacking, focus rings, hit targets and long values for unintended overlap, clipping or blocked input. Compare Adaptive defaults to Faithful and test custom color and duration extremes.
5. On the actual preview canvas, check text, controls and keyboard focus for accessible contrast throughout the motion. For transparent previews, check the underlying surfaces in both standalone and gallery views.
6. Compare the source and implementation at matched times relative to each action. Check component geometry, colors, silhouettes, staging, easing and settling. A documented change to an incidental backdrop is not a fidelity failure and does not warrant `refine`. Rework mismatches in the component or essential background effects and repeat. Distinguish observed timing from estimates and report missing comparisons.

## Record the evidence

Summarize actual checks in the `validation` string in manifest.json. Include browser, modes, inputs and observed before/after states, persistence, reversal, layouts, motion comparison and remaining gaps. Identify emulated touch and untested cases. Keep usage.md and analysis.md consistent with what works. Never claim unrun tests, frame accuracy without evidence or personal approval.

Use `status: ready` only after verifying behavior and appearance. Use `refine` for usable work with any remaining approximation, discrepancy or incomplete verification, and `pending` for a missing source. `original` is a kind for unsourced work, not a status. Describe incomplete visual or native verification in the PR.

Remove transient source media. Check the full diff for private data, licenses, unrelated edits and generated build artifacts. Run `npm run index`, `npm test` and `npm run offline`. Verify discovery, both modes, notes and the copied reference in the final bundle. Local favorites and exports are outside the registry. Automated catalog, syntax, isolation and merge checks alone cannot establish interaction behavior or visual equivalence.
