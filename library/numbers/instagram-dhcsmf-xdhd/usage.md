# Using the number grid

Open faithful/index.html for fixed defaults or adaptive/index.html for configuration. Each file runs independently in a modern browser with Canvas 2D, Path2D, roundRect, CSS container queries, ResizeObserver and requestAnimationFrame. There are no imports, packages, network calls or media dependencies.

Use + and − on the board or select a technique name to expand it. In small previews, expand first if the controls are hidden. All 36 or Escape returns to the board. Values stay in this page until changed or reloaded. Reloading the gallery preview, including switching modes, resets them.

Use Tab to reach controls and Enter or Space to activate buttons. Arrow keys adjust a focused counter. In expanded view, type a number and press Enter or leave the field to commit it. Values clamp to the field limits. An arrow followed by a number selects another recorded value. Pressing again returns to the starting example. Progress, Ring, Gauge, Sparkline, Rating and Ruler use sliders. Rating moves in tenths.

Select the heart to add or remove one like. The price, delta and bar chart switch between two examples. Roll chooses a different die face. Start and Pause operate each timer independently. Reset in the expanded view restores ten seconds for Countdown or zero for Stopwatch. A running timer continues when another cell is open. All actions are local.

Each change sets the target immediately. A new input can interrupt motion, including reversing toward the starting value. Reduced motion skips transitions and updates running timers at whole-second changes.

# Adaptive parameters

- color takes six hexadecimal digits without a hash. The default is ef5025.
- duration scales the recorded timing windows. Finite values clamp to 100–20000 ms. Missing or invalid values use 6000. At 3000, a 400 ms flip takes 200 ms. The timers always use real seconds.
- effect opens a cell by row-major index from 1 through 36. Missing or invalid indices show the grid. See motion.json for the mapping.

Open adaptive/index.html?effect=17&color=2863cf&duration=9000 for a slower blue gauge or adaptive/index.html?effect=36 for particle digits. The gallery exposes color and duration. Direct links can also set effect.

For integration, embed the standalone page in a sandboxed iframe with allow-scripts. In each file, studies defines the initial values, example targets, limits and transition lengths. The drawing functions use centered 100 × 64 coordinates. Keep the order aligned with motion.json. Large jumps and short durations may skip intermediate digits. Choose an accent that contrasts with the ivory background.
