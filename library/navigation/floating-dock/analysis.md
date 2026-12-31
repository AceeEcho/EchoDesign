# Floating dock

## Reference

Row 5 of five simultaneous examples, 0–7 s. The public video-only rendition was 720 × 1280 at 30 fps. The row center is near y988 (0.772 of the frame height). Icon centers run from 0.17 to 0.80 of the frame width.

The dock spans about x51–648 and y949–1024. Six icon centers are about 92 px apart, from x119 to 579. Keys rise roughly 6 px and grow from about 58 to 73 px, with smaller scale changes on neighbors. Warm and blue strokes alternate. A dark 75 × 25 label above the closest key dims between targets.

Home is fully raised near frame 0. Its label fades around frames 10–16, Work appears faintly at 18 and is clear around 24. About follows near 36. The pointer reaches Stars near 83 and rests there, then travels back via Saved near 127, Contact near 144, About near 155 and Work near 170. Home is fully raised again by 200. No click marker is apparent.

## Interpretation and comparison

CSS ease-out on distance-based targets. The 267 ms response is a fit to one handoff. The recording shows pointer travel without clear press events. Focus and persistent tap selection extend the pointer behavior. Pauses and the final return to Home belong to the demonstration. Rapid changes retarget the current visual state.

At 611 px rail width Chrome grew a 59 px key to 72 px at 177 ms and 74 px at 327 ms. The reference shows a similar change between frames 18 and 26. Pointer speed influences the perceived response. Neighbor influence, label fading and activation are inferred. A small dot distinguishes the retained choice from hover.

The light control surface preserves contrast on the neutral dark preview. The tooltip has a fine outline to separate it from the canvas. Letterforms, surface lighting and pointer timing are approximate. The original implementation is unknown.

## Browser follow-up

Chrome 159, 611 px rail, default settings. Moving the pointer from outside the rail to Work gave widths of 61, 68.2, 72.1 and 73.9 px at 0, 104, 183 and 271 ms in both modes. Its center rose 5 px. The initial width includes proximity to Home. Compare frames 18–26 with the caveat that the recorded pointer moved continuously. Keyboard focus previews the label. Only activation moves the selection dot, which stays inside the key even with lift disabled. The follow-up used the recorded observations above without reloading the footage.
