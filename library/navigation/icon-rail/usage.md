# Using icon rail

Open faithful/index.html or adaptive/index.html in a modern browser. Each file contains its own HTML, CSS, inline SVG and JavaScript. No imports, packages or network access are needed. Embed either file in an iframe with sandbox="allow-scripts".

The preview starts on Home. Choose a destination from the fixed icon column. A soft square follows the selection and the page title updates. Activate another icon to switch pages. There is no collapse state. Use click, tap or Tab and Enter or Space. Hover does not navigate. The page title and selection follow the chosen destination. Scroll inside a short menu to reach more rows. The example only changes local state. Reload or use gallery replay to reset. Reduced motion makes changes immediate.

Adaptive accepts color (six hexadecimal digits without #) and duration (milliseconds, clamped to 100–20000). Defaults are #8ecff4 and 267 ms. Try adaptive/index.html?color=d594ff&duration=600 for a slower lavender version. Color changes the accent, duration scales transitions only. Reloading with new parameters creates a fresh instance. The visible title tracks the nearest row while the accessible heading names only the chosen destination.
