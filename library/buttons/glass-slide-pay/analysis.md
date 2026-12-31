# Slide to Pay

00:07.500–00:11.067 in the public @ali.builds.things reel. The silent 720 × 1280 track runs at 30 fps. The closing grid repeats the nine examples from 33.60 s and fades back to the first. The caption rail, recorded pointer, code panel and neighboring examples are presentation details omitted on the neutral dark canvas.

At rest, approximately 610 × 128 at (360, 478) px. Normalized center (0.500, 0.373) and size (0.847, 0.100). The responsive version scales this silhouette for touch. The shared smoked glass uses a pale double rim, a dark central band, a violet lower reflection and a close shadow.

The ring pulls right and leads the round handle. A green swelling follows the handle while the price fades. Release to confirm appears left of the arrow at the far end. After release the arrow shrinks into green, then the track contracts to about 55% width.

- 8.00 s · arrow left
- 8.20 s · pull
- 8.40 s · near half
- 8.60 s · release hint
- 8.80 s · docked
- 9.00 s · arrow shrinks
- 9.20 s · check
- 9.40 s · Paid

Direct drag, cubic ease-out on a missed release, eased confirmation. These curves, colors and dimensions are estimates from visual samples. The interaction model below is inferred wherever the reel leaves a gesture or return path unclear. Pauses are user controlled.

Pull the arrow at least 85% across, then release. Drag back, release short or cancel with Escape to return. Keyboard users can hold Right, End, Enter or Space and release to confirm, or press Left to retreat. Activate Paid to reset. No money moves.

## Browser comparison

The saved sequence shows a halfway pull, a release prompt, then a payment receipt. With a controlled touch drag the prompt was present by 540 ms and the 352 px track had narrowed to 214 px by 1.03 s from contact. This is about 61% of the initial width versus the estimated 55%. The handle hides on confirmation instead of reproducing the entire shrink.

These are sampled Chrome 159 measurements at 400 × 268 CSS pixels in Faithful and default Adaptive. Times are relative to test input unless stated otherwise. They are compared with the original 720 × 1280 observations above. No footage was retained for another frame comparison. Reflections, contours and easing remain approximations.

Release at the end produced Paid · $48. A short drag, reversal, touch cancellation and Left during a keyboard hold returned to zero. The receipt reset the arrow. The offline gallery and standalone checks used isolated contexts. Standalone tests included keyboard and emulated touch with reduced motion, a 4.35 s idle check after mouse input, and custom Adaptive colors and duration limits. Physical devices and other engines remain untested.
