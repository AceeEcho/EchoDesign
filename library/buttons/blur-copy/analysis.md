# Blur copy

Study 14 · 00:25.333–00:27.567 · 720 × 1280 at 30 fps. The improved example occupies the right panel, centered near (0.70, 0.70) of the frame. A white rounded square occupies roughly a third of the panel width. The centered mark takes about 42% of its width.

Pointer press near 25.47 s. At 25.53 both marks soften, green dominates by 25.60 and resolves by 25.70. Reverse begins near 26.40, overlaps near 26.50 and clears by 26.63. Caption specifies 2 px blur.

Estimated 240 ms crossfade with up to 2 px blur per layer. Timing and sizes are visual estimates unless labeled on screen. The edit and 33 ms frame spacing limit precision. The preview isolates the component on #111217, omits the presenter, recorded pointer and comparison labels, and enlarges small targets. Activate to put a sample in a local buffer. Activate again to clear it. This inferred offline substitute leaves the system clipboard alone.

## Browser comparison

Two layers trade opacity with the labeled 2 px maximum blur. The buffer is local.

Chrome 159, 340 × 265 CSS px. Times are measured from the preview input event, rounded to milliseconds. Values show check opacity, outgoing blur (px). These are implementation samples compared with the recorded observations above. This pass used the saved source observations without a fresh frame overlay.

- Faithful 65 ms (0.141, 0.281) → 118 ms (0.476, 0.952) → 230 ms (0.996, 1.992) → 259 ms (1, 2). Return 60 ms (0.878, 1.756) → 119 ms (0.524, 1.047) → 231 ms (0.004, 0.008) → 260 ms (0, 0).
- Adaptive 60 ms (0.122, 0.244) → 118 ms (0.477, 0.953) → 231 ms (0.996, 1.992) → 260 ms (1, 2). Return 61 ms (0.878, 1.756) → 119 ms (0.524, 1.048) → 232 ms (0.004, 0.008) → 261 ms (0, 0).
