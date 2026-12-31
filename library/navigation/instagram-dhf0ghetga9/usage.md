# Using the Focus dial

Open faithful/index.html directly or embed it in an iframe with sandbox="allow-scripts". Both previews use inline SVG, CSS and JavaScript in a modern browser. They need no imports, packages or network access. Use 460 × 575 CSS pixels for the comparison framing. Smaller views enlarge the dial relative to the frame.

# Controls

Click or tap Focus, then move toward a tool. Continue outward for its actions. You can also drag from the button and release on a choice. Move back into the center to clear the highlight.

Space or Enter opens the dial. Left and Right move between tools or actions. Up enters the action row and Down returns to the tools. Enter chooses and Escape cancels. Press R to replay the selection sequence or append ?replay=1 to either preview.

# Adaptation

Open adaptive/index.html?color=ce46ff&duration=6000&replay=1 for a six-second replay with a violet accent. Use six hexadecimal digits without a hash. Duration is in milliseconds, clamped to 100–20000. The defaults are 21bfff and 8009 ms. Duration scales the replay and transitions. The glow has a minimum period. Reduced motion suppresses transitions and the moving glow.

Edit the items array to change the icons, labels, counts or actions. Keep eight tools and three actions per tool to preserve the geometry. The selection updates the button locally. To connect a command, handle the selected tool and action in closeDial before it clears the selection.
