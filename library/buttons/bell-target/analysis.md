# Bell tap target

Study 9 · 00:14.433–00:16.733 · 720 × 1280 at 30 fps. The improved example occupies the right panel, centered near (0.70, 0.70) of the frame. An approximately 24 px bell sits inside a dashed 44 px target at the right of a white Messages header. The red dot overlaps its top right.

The badge is present at 14.50 s. A touch near the lower edge around 14.83 clears it by 14.93. Later off-center taps through 16.5 keep the dot absent.

Badge clearing looks immediate. A 120 ms tint is added for press feedback. Timing and sizes are visual estimates unless labeled on screen. The edit and 33 ms frame spacing limit precision. The preview isolates the component on #111217, omits the presenter, recorded pointer and comparison labels, and enlarges small targets. Press the bell to mark notifications read. Subsequent presses keep them read. New message restores the badge locally as an inferred reset.

## Browser comparison

The dot clears immediately. The target is 46 px versus the estimated 44 px.

Chrome 159, 340 × 265 CSS px. Times are measured from the preview input event, rounded to milliseconds. Values show badge visible (1 or 0). These are implementation samples compared with the recorded observations above. This pass used the saved source observations without a fresh frame overlay.

- Faithful 29 ms (0) → 100 ms (0).
- Adaptive 30 ms (0) → 101 ms (0).
