# Using two-level rail

Open faithful/index.html or adaptive/index.html in a modern browser. Each file contains its own HTML, CSS, inline SVG and JavaScript. No imports, packages or network access are needed. Embed either file in an iframe with sandbox="allow-scripts".

The preview starts on Home with the second column hidden. Select Projects to reveal its pages beside the icon rail. Switch pages or return to a different section. Projects opens or folds its pages. Escape folds the column. Other icons are direct destinations. Returning to Projects restores its last page, initially Mobile app. Use click, tap or Tab and Enter or Space. Hover does not navigate. The page title and selection follow the chosen destination. Scroll inside a short menu to reach more rows. The example only changes local state. Reload or use gallery replay to reset. Reduced motion makes changes immediate.

Adaptive accepts color (six hexadecimal digits without #) and duration (milliseconds, clamped to 100–20000). Defaults are #8ecff4 and 300 ms. Try adaptive/index.html?color=d594ff&duration=600 for a slower lavender version. Color changes the accent, duration scales transitions only. Reloading with new parameters creates a fresh instance. Only Projects has a second level in the recording. Its last selection is remembered locally.
