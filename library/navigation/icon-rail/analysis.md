# Icon rail

Inspected the silent 720 × 1280 video at 30 fps. The focused example runs from 00:04.433 to 00:05.533. Coordinates are relative to the outlined screen, about 146 × 254 px, from its upper left. The small tap ring marks the input. The large arrow belongs to the surrounding presentation.

A tap ring appears at Inbox around (0.12, 0.53). The rail stays about 22% wide. The lit square moves down from Home through Dashboard and Projects to Inbox. The title passes through those names too. The blue card and rows stay still.

Estimated nearest row to highlight, Home = 0 at successive frames (zero-based)

- 00:04.567 (frame 137) — 0
- 00:04.633 (frame 139) — 1
- 00:04.700 (frame 141) — 2
- 00:04.833 (frame 145) — 3

Selection changes from Home to Inbox around frames 137–145 (00:04.567–00:04.833). The glow passes Projects around frame 141. The 267 ms glide is an estimate based on these samples. No clear bounce or rotation of the surface is visible. The last overview returns to the opening montage. Its resets and pauses are excluded.

The preview starts on Home. The visible title tracks the nearest row while the accessible heading names only the chosen destination. Dismissal shortcuts and unshown navigation paths are inferred. The neutral canvas replaces the reel typography and surrounding grid. The dark screen, pale border and blue highlights preserve depth and contrast. Short screens scroll to keep controls usable.

## Browser comparison

The resumed comparison used the recorded estimates above. In offline Chrome 159 at 900 × 760, both modes gave the same measurements. Pausing each CSS transition at offsets of (frame − first frame) / 30 seconds gave 0, 0.999, 2.005, 3 for frames 137, 139, 141, 145 (continuous row index). The browser values give the continuous position of the square. The reference identifies only the nearest row. Both modes showed Home, Dashboard, Projects and Inbox at those offsets.

For Home to Inbox, the fraction of marker travel was 0, 0.668, 1 at the offsets for frames 137, 141, 145. The easing fits sparse observations. The intermediate measurements describe the implementation. Source pixels, colors and reverse timing were unavailable for a second comparison.
