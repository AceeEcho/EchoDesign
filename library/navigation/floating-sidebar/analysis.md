# Floating sidebar

Inspected the silent 720 × 1280 video at 30 fps. The focused example runs from 00:09.433 to 00:10.667. Coordinates are relative to the outlined screen, about 146 × 254 px, from its upper left. The small tap ring marks the input. The large arrow belongs to the surrounding presentation.

The menu tap near (0.12, 0.10) brings in a translucent rounded panel. Its upper left corner stays close to (0.07, 0.14). The panel brightens as it grows, leaving visible space on every side. Final width and height are about 63% and 64% of the screen.

Estimated visible panel width as fraction of screen width at successive frames (zero-based)

- 00:09.500 (frame 285) — 0
- 00:09.533 (frame 286) — 0.42
- 00:09.600 (frame 288) — 0.54
- 00:09.667 (frame 290) — 0.61
- 00:09.767 (frame 293) — 0.63

Selection changes from Home to Inbox around frames 302–310 (00:10.067–00:10.333). The band is between rows near frame 306. An earlier, dimmer pass returns to the closed state by about frame 275. The return here reverses the same geometry. The 267 ms opening is an estimate based on these samples. No clear bounce or rotation of the surface is visible. The last overview returns to the opening montage. Its resets and pauses are excluded.

The preview starts open on Home. Translucency and shadow softness are estimates. Dismissal shortcuts and unshown navigation paths are inferred. The neutral canvas replaces the reel typography and surrounding grid. The dark screen, pale border and blue highlights preserve depth and contrast. Short screens scroll to keep controls usable.

## Browser comparison

The resumed comparison used the recorded estimates above. In offline Chrome 159 at 900 × 760, both modes gave the same measurements. Pausing each CSS transition at offsets of (frame − first frame) / 30 seconds gave 0, 0.42, 0.539, 0.609, 0.63 for frames 285, 286, 288, 290, 293 (fraction of inner screen width). The transparent start counts as zero visible width. The first visible sample already includes the initial scale of 0.58.

For Home to Inbox, the fraction of marker travel was 0, 0.499, 1 at the offsets for frames 302, 306, 310. The easing fits sparse observations. The intermediate measurements describe the implementation. Source pixels, colors and reverse timing were unavailable for a second comparison.
