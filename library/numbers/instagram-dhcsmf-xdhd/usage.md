# Using the number grid

Open faithful/index.html for the fixed study or adaptive/index.html for configuration. Each file runs independently in a modern browser with Canvas 2D, Path2D, roundRect, ResizeObserver and requestAnimationFrame. There are no imports, packages, network calls or media dependencies.

Select a cell by click, tap, Enter or Space. Activate it again or press Escape to return. The header button pauses or resumes the shared clock. Press R to rewind without changing playback state. Reduced motion starts paused and can be overridden with Play. The diagrams show scripted changes, including the stepper and like button.

# Adaptive parameters

- color takes six hexadecimal digits without a hash. The default is ef5025.
- duration sets the entire cycle in milliseconds. Finite values clamp to 100–20000. Missing or invalid values use 6000.
- effect opens a cell by row-major index from 1 through 36. Missing or invalid indices show the grid. See motion.json for the mapping.

Open adaptive/index.html?effect=17&color=2863cf&duration=9000 for a slower blue gauge or adaptive/index.html?effect=36 for particle digits. The gallery exposes color and duration. Direct links can also set effect.

For integration, embed the standalone page in a sandboxed iframe with allow-scripts. Each entry in studies pairs a name with a drawing function on a centered 100 × 64 coordinate system. To change a readout, edit its numeric anchors in both files and keep time in seconds on the six-second reference clock. Short durations compress every transition and may skip intermediate values. Small grids work best with individual cells enlarged.
