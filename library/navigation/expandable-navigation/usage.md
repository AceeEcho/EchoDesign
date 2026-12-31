# Using Expandable navigation

Open faithful/index.html or adaptive/index.html directly, or embed either document in an iframe. Both use built-in HTML, CSS, SVG and JavaScript in modern browsers with container units and color-mix support. No imports, network access or external dependencies are required.

Choose Home, Work, About or Contact by click or tap. Tab or use Left and Right to move focus, with wrapping. Home and End focus the first and last buttons. Enter or Space selects the focused destination. Only one button has aria-current="page". The choice persists locally until another activation or a reload, which restores Home. No page or account changes occur outside the preview.

The selected icon opens its label and its neighbor gives back space. Short labels fit the reserved width. If you localize, adjust the span width and the corresponding accessible name. Reduced motion applies the final state immediately.

Adaptive defaults to #f06b50 and 1167 ms. For example, open adaptive/index.html?color=138ad0&duration=420. Use six hexadecimal digits without a hash and a duration in milliseconds, clamped to 100–20000. Invalid values fall back to the defaults. Extreme accents are mixed for contrast. Duration controls the visual response only.
