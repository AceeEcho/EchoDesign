# Hold to confirm

Open either index.html directly or embed it in a sandboxed iframe with allow-scripts. Both examples run inline in modern browsers without dependencies.

Hold the primary pointer, Space or Enter for 66% of the duration (1551 ms by default). Early release, pointer cancellation, Escape or focus loss cancels the hold. The completed check stays until the next press.

State is local to the loaded preview and resets on reload. Reduced motion uses a static holding label and keeps the same threshold.

Faithful uses 2350 ms and #ff5020. For a slower blue variation, use adaptive/index.html?color=2674ef&duration=3525. Color accepts six hexadecimal digits without a hash. Duration clamps to 100–20000 ms. Invalid values use the defaults. Duration scales the motion within the recorded time window. Input controls the time between actions.
