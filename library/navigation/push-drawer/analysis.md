# Push drawer

Inspected the silent 720 × 1280 video at 30 fps. The focused example runs from 00:01.933 to 00:03.100. Coordinates are relative to the outlined screen, about 146 × 254 px, from its upper left. The small tap ring marks the input. The large arrow belongs to the surrounding presentation.

The tap is near (0.12, 0.10). Both menu and page travel right. The header and blue rectangle keep their size. The page edge stops around 68% of the way across the screen. The drawer starts partly translated to the left.

Estimated page left edge as fraction of screen width at successive frames (zero-based)

- 00:02.000 (frame 60) — 0
- 00:02.033 (frame 61) — 0.18
- 00:02.100 (frame 63) — 0.43
- 00:02.167 (frame 65) — 0.57
- 00:02.333 (frame 70) — 0.68

Selection changes from Home to Projects around frames 78–86 (00:02.600–00:02.867). The band is between rows near frame 82. An earlier, dimmer pass returns to the closed state by about frame 52. The return here reverses the same geometry. The 333 ms opening is an estimate based on these samples. No clear bounce or rotation of the surface is visible. The last overview returns to the opening montage. Its resets and pauses are excluded.

The preview starts open on Home. Part of the page title intentionally leaves the frame. Dismissal shortcuts and unshown navigation paths are inferred. The neutral canvas replaces the reel typography and surrounding grid. The dark screen, pale border and blue highlights preserve depth and contrast. Short screens scroll to keep controls usable.

## Browser comparison

The resumed comparison used the recorded estimates above. In offline Chrome 159 at 900 × 760, both modes gave the same measurements. Pausing each CSS transition at offsets of (frame − first frame) / 30 seconds gave 0, 0.179, 0.429, 0.571, 0.68 for frames 60, 61, 63, 65, 70 (fraction of inner screen width). The foreground keeps its full width throughout the translation.

For Home to Projects, the fraction of marker travel was 0, 0.501, 1 at the offsets for frames 78, 82, 86. The easing fits sparse observations. The intermediate measurements describe the implementation. Source pixels, colors and reverse timing were unavailable for a second comparison.
