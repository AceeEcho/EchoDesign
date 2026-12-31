# Projects accordion

Inspected the silent 720 × 1280 video at 30 fps. The focused example runs from 00:06.933 to 00:08.033. Coordinates are relative to the outlined screen, about 146 × 254 px, from its upper left. The small tap ring marks the input. The large arrow belongs to the surrounding presentation.

The tap lands on the Projects chevron near (0.88, 0.42). Three indented rows appear behind a vertical clip. Inbox and the remaining rows move down together by about 56 source pixels. A thin guide links the children.

Estimated approximate downward displacement of Inbox in source pixels at successive frames (zero-based)

- 00:07.000 (frame 210) — 0
- 00:07.033 (frame 211) — 16
- 00:07.100 (frame 213) — 38
- 00:07.167 (frame 215) — 52
- 00:07.267 (frame 218) — 56

Selection changes from no child to Mobile app around frames 229–236 (00:07.633–00:07.867). The child band brightens in place. An earlier, dimmer pass returns to the closed state by about frame 201. The return here reverses the same geometry. The 267 ms opening is an estimate based on these samples. No clear bounce or rotation of the surface is visible. The last overview returns to the opening montage. Its resets and pauses are excluded.

The preview starts collapsed with no page chosen. The functional rows use a minimum height of 44 px, so the expansion distance varies with the available space. Dismissal shortcuts and unshown navigation paths are inferred. The neutral canvas replaces the reel typography and surrounding grid. The dark screen, pale border and blue highlights preserve depth and contrast. Short screens scroll to keep controls usable.

## Browser comparison

The resumed comparison used the recorded estimates above. In offline Chrome 159 at 900 × 760, both modes gave the same measurements. Pausing each CSS transition at offsets of (frame − first frame) / 30 seconds gave 0, 15.534, 39.068, 51.594, 56.349 for frames 210, 211, 213, 215, 218 (Inbox displacement scaled to a 254 px screen height). The browser displacement is normalized to a 254 px inner height. Shorter layouts preserve the minimum tap target and scroll, so their displacement differs.

For no child to Mobile app, the selection background alpha was 0, 0.769, 1 at the offsets for frames 229, 232, 236. The easing fits sparse observations. The intermediate measurements describe the implementation. Source pixels, colors and reverse timing were unavailable for a second comparison.
