# Elastic switch

Embed faithful/index.html for the fixed 450 ms lime switch. Use adaptive/index.html?color=72d6ff&duration=320 for a faster blue version. Both files run standalone with inline CSS and JavaScript and no dependencies. Allow 172 × 112 CSS pixels for the full-size control and focus ring.

The adaptive page takes six hex digits without # for color and clamps duration to 100–20000 ms. Missing or invalid values use #bef578 and 450 ms. Duration describes a full throw.

Click, tap or use Tab followed by Space or Enter. The native button emits click and updates aria-checked immediately. When adapting it to a setting, give it a stable accessible name for that setting and connect the new state to your application.

Use a browser with CSS @property, linear() easing and color-mix(). Reduced motion skips travel and cancels a running transition. Forced colors use the thumb position to convey state.
