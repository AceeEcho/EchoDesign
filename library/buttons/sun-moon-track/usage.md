# Day and night

Click, tap or press Space or Enter to toggle Night mode. The switch starts off with the sun on the left. When aria-checked is true the moon sits on the right. Another activation reverses the scene, even mid-transition. Only this control changes.

Open either index.html directly or use a sandboxed iframe with allow-scripts. Both versions run offline without imports in modern browsers supporting CSS transitions. State lasts until changed or reloaded. Reduced motion skips timed movement.

Faithful uses #ff5020 and the original 2200 ms timing window. For a slower blue variation, open adaptive/index.html?color=2674ef&duration=3300. Use six hex digits without a hash. Duration clamps to 100–20000 ms. Invalid values use defaults. Duration scales the movement phases in motion.json. Waiting for input takes as long as needed.
