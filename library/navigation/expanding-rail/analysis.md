# Expanding rail

Inspected the silent 720 × 1280 video at 30 fps. The focused example runs from 00:05.700 to 00:06.800. Coordinates are relative to the outlined screen, about 146 × 254 px, from its upper left. The small tap ring marks the input. The large arrow belongs to the surrounding presentation.

A tap near (0.12, 0.10) widens the solid rail from about 22% to 67%. The icon column remains pinned. Clipped labels brighten after the leading edge moves. The blue panel underneath stays fixed.

Estimated rail width as fraction of screen width at successive frames (zero-based)

- 00:05.767 (frame 173) — 0.22
- 00:05.800 (frame 174) — 0.38
- 00:05.867 (frame 176) — 0.53
- 00:05.933 (frame 178) — 0.62
- 00:06.067 (frame 182) — 0.67

Selection changes from Home to Projects around frames 191–198 (00:06.367–00:06.600). The band is between rows near frame 194. An earlier, dimmer pass returns to the closed state by about frame 164. The return here reverses the same geometry. The 300 ms opening is an estimate based on these samples. No clear bounce or rotation of the surface is visible. The last overview returns to the opening montage. Its resets and pauses are excluded.

The preview starts collapsed on Home. Label fade and clip timing are estimates. Dismissal shortcuts and unshown navigation paths are inferred. The neutral canvas replaces the reel typography and surrounding grid. The dark screen, pale border and blue highlights preserve depth and contrast. Short screens scroll to keep controls usable.

## Browser comparison

The resumed comparison used the recorded estimates above. In offline Chrome 159 at 900 × 760, both modes gave the same measurements. Pausing each CSS transition at offsets of (frame − first frame) / 30 seconds gave 0.22, 0.378, 0.535, 0.617, 0.67 for frames 173, 174, 176, 178, 182 (fraction of inner screen width). The measurement follows the outside edge of the moving clip. The label opacity delay is estimated separately.

For Home to Projects, the fraction of marker travel was 0, 0.359, 0.999 at the offsets for frames 191, 194, 198. The easing fits sparse observations. The intermediate measurements describe the implementation. Source pixels, colors and reverse timing were unavailable for a second comparison.
