# Two-level rail

Inspected the silent 720 × 1280 video at 30 fps. The focused example runs from 00:08.200 to 00:09.300. Coordinates are relative to the outlined screen, about 146 × 254 px, from its upper left. The small tap ring marks the input. The large arrow belongs to the surrounding presentation.

The tap near (0.12, 0.43) lights Projects. A second full-height column slides out from behind the fixed rail, covering the page. The rail takes about 22% and the new column another 55%. Its title is uppercase. Mobile app is selected before a tap on Website.

Estimated combined width as fraction of screen width at successive frames (zero-based)

- 00:08.267 (frame 248) — 0.22
- 00:08.300 (frame 249) — 0.41
- 00:08.367 (frame 251) — 0.59
- 00:08.433 (frame 253) — 0.71
- 00:08.567 (frame 257) — 0.77

Selection changes from Mobile app to Website around frames 265–272 (00:08.833–00:09.067). The band is between rows near frame 269. An earlier, dimmer pass returns to the closed state by about frame 238. The return here reverses the same geometry. The 300 ms opening is an estimate based on these samples. No clear bounce or rotation of the surface is visible. The last overview returns to the opening montage. Its resets and pauses are excluded.

The preview starts on Home with the second column hidden. Only Projects has a second level in the recording. Its last selection is remembered locally. Dismissal shortcuts and unshown navigation paths are inferred. The neutral canvas replaces the reel typography and surrounding grid. The dark screen, pale border and blue highlights preserve depth and contrast. Short screens scroll to keep controls usable.

## Browser comparison

The resumed comparison used the recorded estimates above. In offline Chrome 159 at 900 × 760, both modes gave the same measurements. Pausing each CSS transition at offsets of (frame − first frame) / 30 seconds gave 0.22, 0.403, 0.594, 0.699, 0.77 for frames 248, 249, 251, 253, 257 (fraction of inner screen width). Only the portion of the second column visible beyond the fixed rail contributes to the combined width.

For Mobile app to Website, the fraction of marker travel was 0, 0.595, 0.999 at the offsets for frames 265, 269, 272. The easing fits sparse observations. The intermediate measurements describe the implementation. Source pixels, colors and reverse timing were unavailable for a second comparison.
