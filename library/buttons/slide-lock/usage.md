# Slide to unlock

Drag the handle right and release in the final fifth to unlock. Tap anywhere on the open control or drag the handle back to the first fifth to relock. A short drag, Escape, pointer cancellation or lost capture restores the prior state. Space or Enter toggles the switch. Right or End unlocks. Left or Home locks. The switch exposes its state through aria-checked.

Open either index.html directly or use a sandboxed iframe with allow-scripts. Both versions run offline without imports in modern browsers supporting Pointer Events and CSS @property. State lasts until changed or reloaded. Reduced motion skips timed movement. The handle still follows a drag.

Faithful uses #ff5020 and the original 2220 ms timing window. For a slower blue variation, open adaptive/index.html?color=2674ef&duration=3330. Use six hex digits without a hash. Duration clamps to 100–20000 ms. Invalid values use defaults. Duration scales the movement phases in motion.json. Waiting for input takes as long as needed.
