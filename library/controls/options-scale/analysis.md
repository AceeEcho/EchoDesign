# Options menu scale

Study 2 · 00:02.033–00:03.767 · 720 × 1280 at 30 fps. The improved example occupies the right panel, centered near (0.70, 0.70) of the frame. The trigger is a little over half the panel width. Three white rows span about three quarters below it.

Pointer hits the chevron at 2.30 s. Rows are translucent at 2.33, almost solid at 2.40 and stable by 2.47. An outside press at 3.00 clears them by 3.07. The label specifies scale .95 and opacity 0.

Estimated ease-out with 140 ms entry and 70 ms exit. Timing and sizes are visual estimates unless labeled on screen. The edit and 33 ms frame spacing limit precision. The preview isolates the component on #111217, omits the presenter, recorded pointer and comparison labels, and enlarges small targets. Options opens actions for a sample note. Edit toggles its editing state, Duplicate increments the number of notes and Delete removes one down to zero. These local results are inferred. Activate the trigger again, click outside or press Escape to dismiss. Up and Down move between actions.

## Browser comparison

The panel grows from 0.95. The 70 ms exit is inferred from the short outside-press sequence.

Chrome 159, 340 × 265 CSS px. Times are measured from the preview input event, rounded to milliseconds. Values show opacity, scale, Y (px). These are implementation samples compared with the recorded observations above. This pass used the saved source observations without a fresh frame overlay.

- Faithful 33 ms (0, 0.95, 0) → 108 ms (0.721, 0.986, 0) → 169 ms (0.999, 1, 0). Return 31 ms (0.409, 0.97, 0) → 98 ms (0, 0.95, 0) → 169 ms (0, 0.95, 0).
- Adaptive 35 ms (0.362, 0.968, 0) → 101 ms (0.882, 0.994, 0) → 168 ms (1, 1, 0). Return 31 ms (0.408, 0.97, 0) → 98 ms (0, 0.95, 0) → 169 ms (0, 0.95, 0).
