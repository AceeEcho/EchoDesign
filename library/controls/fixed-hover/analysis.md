# Fixed hover target

Study 8 · 00:12.367–00:14.367 · 720 × 1280 at 30 fps. The improved example occupies the right panel, centered near (0.70, 0.70) of the frame. The disk fills about 90% of a tall outlined box. Its vertical travel is about one fifth of its diameter.

The pointer enters from below around 12.63 s. At 12.67 the disk is low, at 12.73 partway up, and at 12.80 high. The lower edge stays interactive through 14.0.

Estimated 160 ms ease-out. Timing and sizes are visual estimates unless labeled on screen. The edit and 33 ms frame spacing limit precision. The preview isolates the component on #111217, omits the presenter, recorded pointer and comparison labels, and enlarges small targets. Hover or focus to raise the disk. Activate to pin or unpin it. The checkmark distinguishes the inferred pin from hover. Touch can pin directly.

## Browser comparison

The child travels 24 px while its button stays in place. Pinning is inferred.

Chrome 159, 340 × 265 CSS px. Times are measured from the preview input event, rounded to milliseconds. Values show disk Y (px). These are implementation samples compared with the recorded observations above. This pass used the saved source observations without a fresh frame overlay.

- Faithful 39 ms (-9.436) → 98 ms (-19.4) → 181 ms (-24). Return 42 ms (-14.584) → 100 ms (-4.613) → 179 ms (0).
- Adaptive 38 ms (-8.562) → 101 ms (-19.394) → 180 ms (-24). Return 38 ms (-15.431) → 100 ms (-4.616) → 179 ms (0).
