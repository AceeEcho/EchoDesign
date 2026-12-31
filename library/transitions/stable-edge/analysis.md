# Stable edge

Study 20 · 00:36.100–00:45.567 · 720 × 1280 at 30 fps. The improved example occupies the right panel, centered near (0.70, 0.70) of the frame. The enlarged grid is essential for judging alignment. The dashed guide stands about 30% across the field, beside a blue corner with a radius about one third of the visible height.

Pointer moves near the corner at 36.37–37.57 s. The improved edge stays on the guide. Enlarged comparison alternates aligned at 38.00 and offset roughly 2% of field width at 38.50, aligned again at 39.00. From 44.50 through 45.50 the marked edge stays fixed.

The 160 ms interpolation and comparison switch are inferred. Timing and sizes are visual estimates unless labeled on screen. The edit and 33 ms frame spacing limit precision. The preview isolates the component on #111217, omits the presenter, recorded pointer and comparison labels, and enlarges small targets. Hover or focus the grid to inspect. Activate to switch between stable and simulated offset states. The example applies will-change to the stable block. The offset is exaggerated for comparison and does not measure GPU use or guarantee a browser rendering path.

## Browser comparison

The 7 px offset illustrates the comparison. No GPU or rasterization behavior was measured.

Chrome 159, 340 × 265 CSS px. Times are measured from the preview input event, rounded to milliseconds. Values show edge X offset (px). These are implementation samples compared with the recorded observations above. This pass used the saved source observations without a fresh frame overlay.

- Faithful 79 ms (4.756) → 171 ms (7). Return 81 ms (2.247) → 168 ms (0).
- Adaptive 81 ms (4.751) → 169 ms (7). Return 82 ms (2.249) → 169 ms (0).
