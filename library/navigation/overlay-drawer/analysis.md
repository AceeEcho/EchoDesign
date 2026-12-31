# Overlay drawer

Inspected the silent 720 × 1280 video at 30 fps. The focused example runs from 00:00.700 to 00:01.833. Coordinates are relative to the outlined screen, about 146 × 254 px, from its upper left. The small tap ring marks the input. The large arrow belongs to the surrounding presentation.

The menu tap is near (0.12, 0.10). The page stays fixed while a dark veil spreads over it. A full-height sheet with a round studio mark covers about 74% of the width. The exposed right edge darkens but the blue card does not travel.

Estimated sheet coverage as fraction of screen width at successive frames (zero-based)

- 00:00.767 (frame 23) — 0
- 00:00.800 (frame 24) — 0.24
- 00:00.867 (frame 26) — 0.49
- 00:00.933 (frame 28) — 0.64
- 00:01.067 (frame 32) — 0.74

Selection changes from Home to Projects around frames 41–48 (00:01.367–00:01.600). The band is between rows near frame 44. An earlier, dimmer pass returns to the closed state by about frame 14. The return here reverses the same geometry. The 333 ms opening is an estimate based on these samples. No clear bounce or rotation of the surface is visible. The last overview returns to the opening montage. Its resets and pauses are excluded.

The preview starts open on Home. The additional close control occupies the right end of the brand row. Dismissal shortcuts and unshown navigation paths are inferred. The neutral canvas replaces the reel typography and surrounding grid. The dark screen, pale border and blue highlights preserve depth and contrast. Short screens scroll to keep controls usable.

## Browser comparison

The resumed comparison used the recorded estimates above. In offline Chrome 159 at 900 × 760, both modes gave the same measurements. Pausing each CSS transition at offsets of (frame − first frame) / 30 seconds gave 0, 0.237, 0.494, 0.632, 0.737 for frames 23, 24, 26, 28, 32 (fraction of inner screen width). The final sample falls 33 ms before the end of the transition. The dark veil follows the sheet easing.

For Home to Projects, the fraction of marker travel was 0, 0.379, 1 at the offsets for frames 41, 44, 48. The easing fits sparse observations. The intermediate measurements describe the implementation. Source pixels, colors and reverse timing were unavailable for a second comparison.
