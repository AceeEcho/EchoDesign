# Segment stopwatch

Start, pause, resume or reset the clock. It stops at 24.90 seconds. Duration controls the button feedback only. The clock uses elapsed visible running time. State is local. Reload to reset. Use touch, pointer or Tab and the appropriate native key. Reduced motion skips transitions and refreshes the display once per second while running. Pause shows the elapsed hundredths. The clock suspends while hidden.

Open faithful/index.html or adaptive/index.html directly in a modern browser, or embed either file in a sandboxed iframe with allow-scripts. No imports, packages, services or storage. The original implementation stack is unknown.

Adaptive defaults to #f32244 and 100 ms. Try adaptive/index.html?color=6941c6&duration=600. Supply six hexadecimal digits without a hash and a duration in milliseconds, clamped to 100–20000. Color affects the accent. Duration changes motion only. The gallery slider exposes a subset of this range.
