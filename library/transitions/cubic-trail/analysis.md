# Cubic trail

Study 13 · 00:23.300–00:25.267 · 720 × 1280 at 30 fps. The improved example occupies the right panel, centered near (0.70, 0.70) of the frame. The rounded square is about 17% of the pale rail width. A second row of dark dots samples its center.

At 23.60 s the square sits left. At 23.80 it has covered about 10%, near 24.00 about half and near 24.20 about 90%. Dots bunch at both ends through 25.00. No return shown.

The 200, 400 and 600 ms samples suggest an 800 ms crossing. The fitted cubic-bezier(.48,0,.52,1) is an estimate. Timing and sizes are visual estimates unless labeled on screen. The edit and 33 ms frame spacing limit precision. The preview isolates the component on #111217, omits the presenter, recorded pointer and comparison labels, and enlarges small targets. Click or press Enter or Space anywhere on the rail to send the block across. Activate again to reverse from its current location. Input and reversal are inferred.

## Browser comparison

The fit targets roughly 10%, 50% and 90% travel at 200, 400 and 600 ms. The reverse is inferred.

Chrome 159, 340 × 265 CSS px. Times are measured from the preview input event, rounded to milliseconds. Values show fraction crossed, dot count. These are implementation samples compared with the recorded observations above. This pass used the saved source observations without a fresh frame overlay.

- Faithful 201 ms (0.107, 6) → 401 ms (0.492, 12) → 601 ms (0.884, 18) → 818 ms (1, 25). Return 198 ms (0.896, 6) → 398 ms (0.515, 12) → 598 ms (0.119, 18) → 819 ms (0, 25).
- Adaptive 201 ms (0.107, 6) → 401 ms (0.491, 12) → 601 ms (0.884, 18) → 818 ms (1, 25). Return 198 ms (0.897, 6) → 402 ms (0.507, 12) → 598 ms (0.12, 18) → 818 ms (0, 25).
