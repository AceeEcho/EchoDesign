# Using Floating dock

Open faithful/index.html or adaptive/index.html directly, or embed either document in an iframe. Both use built-in HTML, CSS, SVG and JavaScript in modern browsers with container units and color-mix support. No imports, network access or external dependencies are required.

Choose Home, Work, About, Contact, Saved or Stars by click or tap. Tab or use Left and Right to move focus, with wrapping. Home and End focus the first and last buttons. Enter or Space selects the focused destination. Only one button has aria-current="page". The choice persists locally until another activation or a reload, which restores Home. No page or account changes occur outside the preview.

Pointer movement previews nearby icons. Focus previews a key as well. Activation moves the dot. Leaving the dock restores the selected key unless keyboard focus remains inside. On touch, tap directly to choose. Reduced motion keeps the label and tint while removing lift. Reduced motion applies the final state immediately.

Adaptive defaults to #e26043 and 267 ms. For example, open adaptive/index.html?color=138ad0&duration=420. Use six hexadecimal digits without a hash and a duration in milliseconds, clamped to 100–20000. Invalid values fall back to the defaults. Extreme accents are mixed for contrast. Duration controls the visual response only. The accent affects alternating keys. The others retain their blue tint.
