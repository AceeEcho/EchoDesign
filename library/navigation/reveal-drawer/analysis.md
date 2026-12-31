# Reveal drawer

Inspected the silent 720 × 1280 video at 30 fps. The focused example runs from 00:03.200 to 00:04.333. Coordinates are relative to the outlined screen, about 146 × 254 px, from its upper left. The small tap ring marks the input. The large arrow belongs to the surrounding presentation.

A tap near (0.12, 0.10) exposes a stationary menu. The page shifts right, shrinks to about 79% height and gains rounded corners and a luminous edge. Its top inset ends near 11% of the screen height. The sidebar has a soft blue wash.

Estimated page left edge as fraction of screen width at successive frames (zero-based)

- 00:03.233 (frame 97) — 0
- 00:03.300 (frame 99) — 0.22
- 00:03.367 (frame 101) — 0.43
- 00:03.433 (frame 103) — 0.53
- 00:03.567 (frame 107) — 0.61

Selection changes from Home to Projects around frames 115–123 (00:03.833–00:04.100). The band is between rows near frame 119. An earlier, dimmer pass returns to the closed state by about frame 89. The return here reverses the same geometry. The 333 ms opening is an estimate based on these samples. No clear bounce or rotation of the surface is visible. The last overview returns to the opening montage. Its resets and pauses are excluded.

The preview starts open on Home. The scale and edge lighting are estimates. Dismissal shortcuts and unshown navigation paths are inferred. The neutral canvas replaces the reel typography and surrounding grid. The dark screen, pale border and blue highlights preserve depth and contrast. Short screens scroll to keep controls usable.

## Browser comparison

The resumed comparison used the recorded estimates above. In offline Chrome 159 at 900 × 760, both modes gave the same measurements. Pausing each CSS transition at offsets of (frame − first frame) / 30 seconds gave 0, 0.223, 0.423, 0.539, 0.61 for frames 97, 99, 101, 103, 107 (fraction of inner screen width). The foreground finishes at 79% scale. The earlier shared curve placed the left edge at 31% on frame 99. The revised curve places it at 22%.

For Home to Projects, the fraction of marker travel was 0, 0.501, 1 at the offsets for frames 115, 119, 123. The easing fits sparse observations. The intermediate measurements describe the implementation. Source pixels, colors and reverse timing were unavailable for a second comparison.
