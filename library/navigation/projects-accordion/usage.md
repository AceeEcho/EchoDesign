# Using projects accordion

Open faithful/index.html or adaptive/index.html in a modern browser. Each file contains its own HTML, CSS, inline SVG and JavaScript. No imports, packages or network access are needed. Embed either file in an iframe with sandbox="allow-scripts".

The preview starts collapsed with no page chosen. Expand Projects in place, select a project and collapse the group without losing that choice. Use Projects to expand or collapse. Escape folds the group. A collapsed group marks Projects when it contains the current page. Reopen it to see the saved child. Use click, tap or Tab and Enter or Space. Hover does not navigate. The chosen row marks the current destination. Scroll inside a short menu to reach more rows. The example only changes local state. Reload or use gallery replay to reset. Reduced motion makes changes immediate.

Adaptive accepts color (six hexadecimal digits without #) and duration (milliseconds, clamped to 100–20000). Defaults are #8ecff4 and 267 ms. Try adaptive/index.html?color=d594ff&duration=600 for a slower lavender version. Color changes the accent, duration scales transitions only. Reloading with new parameters creates a fresh instance. The functional rows use a minimum height of 44 px, so the expansion distance varies with the available space.
