# Liquid navigation

## Reference

Row 3 of five simultaneous examples, 0–7 s. The public video-only rendition was 720 × 1280 at 30 fps. The row center is near y670 (0.523 of the frame height). Text centers are near 0.28, 0.45, 0.63 and 0.80 of the frame width.

The recessed rail spans about x44–654 and y633–709. A coral shape, about 54 px high, spans 106 px at rest. The pointer crosses the four labels, then sweeps back. The two ends stay round as the top and bottom edges pinch inward near the middle.

The colored span below the letters at y684 is about 100 px wide at frame 38, 118 at 45, 140 at 55, 136 at 65 and 100 at 80. The full silhouette is wider, about 152 px at maximum on a one-step move. The long return reaches roughly 172 px at y684 near 5.50 s. The waist then relaxes near Home. No visible rotation or detached droplets.

## Interpretation and comparison

Smoothstep, p = t²(3 − 2t). Add a half-sine width pulse proportional to the square root of travel distance. The 1400 ms response is a fit to one handoff. The recording shows pointer travel without clear press events. Presses commit local destinations. Hover alone never moves the selection. Pauses and the final return to Home belong to the demonstration. Rapid changes retarget the current visual state.

Chrome at 611 px rail width gave whole-shape widths of 107, 137, 152, 129 and 107 px at 0, 327, 702, 1173 and 1411 ms. The rest and mid-travel values agree closely with the full silhouette. The Bézier neck, shading and long reverse sweep are approximations.

The light control surface preserves contrast on the neutral dark preview. The decorative mark is an ED monogram and disappears in compact layouts. Letterforms, surface lighting and pointer timing are approximate. The original implementation is unknown.

## Browser follow-up

Chrome 159, 611 px rail, default settings. Work to About gave full widths of 106.9, 129.5, 149.8, 147.1 and 106.9 px at 0, 236, 570, 903 and 1453 ms in Faithful. Adaptive measured 149.7 px at 569 ms and matched the other widths. The frame 55 sample in motion.json is a horizontal slice at y684, narrower than the full shape. A thin outline preserves the silhouette against similar custom colors. The follow-up used the recorded observations above without reloading the footage.
