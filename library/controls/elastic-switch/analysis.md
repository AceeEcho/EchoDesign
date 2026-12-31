# Elastic switch

An original interaction with no external reference. Measurements below use a 240 × 160 CSS pixel viewport in headless Chrome 159. The 138 × 76 track holds a 62 px thumb with 7 px resting clearance.

The previous switch animated translation and scale separately. On the way left, the thumb crossed the track edge by 4.29 px at 171 ms and 5.57 px at 225 ms in both previews. A reversal near 135 ms reset its width from about 79 px to 62 px. Repeated clicks started overlapping scale animations.

The revised switch uses one position p, from 0 on the left to 1 on the right. The center travels 62p pixels from its left rest. Stretch is 4p(1 − p), so it peaks at the midpoint and becomes slight compression during overshoot. The grip follows the center without scaling. Track color stops at each endpoint.

At 72 ms on a full rightward throw, the thumb measured 81.84 × 55.18 px. At 225 ms the center passed its resting point by 2.80 px while the compressed thumb still cleared the right edge by 6.07 px. Leftward travel mirrored these measurements. The thumb returned to a circle at 450 ms.

Both previews matched in computed geometry and color at 1% intervals in both directions. Reversals during stretch and rebound continued from the displayed position. CSS retargets the transition and can shorten the return trip. It does not preserve velocity.
