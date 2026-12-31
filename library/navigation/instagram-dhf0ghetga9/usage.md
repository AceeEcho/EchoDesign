# Using the Focus dial

Open faithful/index.html or adaptive/index.html directly, or embed either in an iframe with sandbox="allow-scripts". Both use inline SVG, CSS and JavaScript with no dependencies or network access. The wheel scales with the shorter side of its frame and makes room for the action ring as it opens.

# Controls

Click or tap the pill, then select a tool to keep its three actions open. Choose an action to close the dial, or tap the same tool again to keep the tool alone. You can also drag from the pill through a tool and release on the tool or an outer action. Release in the center to cancel.

Space or Enter opens the dial and confirms a choice. Left and Right cycle through tools or actions. Up previews the middle action. Down returns to the tools. Escape, a center tap or an outside click closes the dial and keeps the last confirmed choice.

The pill shows the selection and a dot marks it on the wheel. Hover previews a choice. Replay runs the recorded sequence without changing the selection. Use the replay button, R or ?replay=1 in either mode.

# Adaptation

Open adaptive/index.html?color=ce46ff&duration=6000&replay=1 for a six-second replay with a violet accent. Use six hexadecimal digits without a hash. Duration is in milliseconds, clamped to 100–20000. Faithful uses the fixed defaults of 21bfff and 8009 ms. Duration scales the replay and transitions. The glow has a minimum period. Reduced motion removes transitions and moving light.

Edit the items array to change icons, labels, counts or actions. Keep eight tools and three short action names per tool. The launch button exposes the confirmed choice through data-tool and data-action. Both start empty. The body attributes track the current preview. All choices are local to this page and reset on reload. No command contacts an external service.
