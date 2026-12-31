# Build an entry

Run `npm run new -- buttons pressure-hold "Pressure hold"` with the chosen category, ID and title. Fill in templates using a nearby complete entry as a working example.

- manifest.json — dates in YYYY-MM-DD, concise description, tags, techniques, stack, color in #rrggbb, duration in milliseconds, verification notes. Add sources such as `{"url":"https://example.org/design","creator":"unknown","time":"00:02.100–00:02.830"}`.
- motion.json — easing, ordered phase descriptions and any measured keyframes. Document uncertainty in analysis.md.
- faithful/index.html — standalone working component with the reference appearance and timing.
- adaptive/index.html — the same working component with configurable motion and color. Read `new URLSearchParams(location.search)` for color (six hex digits without #) and duration (100–20000 milliseconds). Validate and clamp. Match Faithful at defaults. Changing duration scales motion only and must never determine the next action or value.
- usage.md — document controls, state changes, limits, reset behavior, imports, parameter ranges, platform, dependency versions, adaptation examples and limitations. Include native source in a source/ subdirectory where needed.

## Preview canvas

Use EchoDesign’s neutral dark canvas in both Faithful and Adaptive. Use transparency when the preview supports it and the underlying surface matters. Omit incidental reel backdrops, studio lighting and presentation scenes. Keep the component’s own surface, colors, geometry, interaction and motion intact.

Preserve the background when it is the effect, makes motion understandable or provides essential contrast or readability. For example, keep the detail visible through a moving glass lens. Document any intentional substitution and its rationale in analysis.md.

## Implement the interaction in both modes

Keep the stable ID, public sources, observed timing and visual identity when refining. Map each observed transition to the action that caused it. Preserve its shapes, layering, easing and settling while letting the user decide when to act again. Keep the original timing observations in motion.json and distinguish inferred behavior in analysis.md.

- Use native controls with accessible names, visible keyboard focus and usable touch targets. Keep interaction state local to the mounted example. Render from that state and let animations follow it. Handle rapid input from the latest value, interrupt or reverse motion smoothly and prevent stale callbacks from undoing changes.
- For a quantity stepper, Add sets the initial quantity. Give + and − separate, independently operable buttons. Each activation changes the current number by one within the documented bounds. Roll digits from the previous value to the new one. Keep the visible and accessible results in sync. Never advance through a preset list or collapse on a timer.
- Let people toggle back, change selections and control start, pause, resume and reset where those actions apply. Drag controls follow the pointer or finger, handle release and cancellation, and offer a keyboard equivalent. A sample send or order may update a local list or confirmation. Never submit, contact a service or perform a real transaction.
- For a hover effect, respond to actual pointer entry, movement and exit as appropriate. Provide focus and touch equivalents. Keep activation independent of hover. Only inherently autonomous effects such as ambient backgrounds may run on their own by default. Any scripted tour must be separate, labeled, opt-in and stoppable without overwriting the user's state.

## Package the example

Render on state changes and stop scheduling frames when motion settles. For continuous effects, handle document visibility and the gallery's `{echoVisible: boolean}` message from the embedding window. Cancel offscreen work, pause looping CSS including pseudo-elements, and resume only if the user's own playback setting allows it. Keep standalone previews functional without messages. See Silk field and Phase ring for examples.

Choose the right technology per effect. CSS, SVG, Canvas, React, WebGL, shaders, SwiftUI, Unity and additional stacks are welcome. Keep the root dependency-free. Isolate framework dependencies and lockfiles within the entry. Bundle browser previews inline for a sandboxed iframe with no network, parent access or external scripts. For native work supply a labeled interactive web approximation alongside real native source, and specify which checks ran. Do not pass off a web proxy as a verified native build.

Both HTML files must work directly offline and inside the gallery. With `prefers-reduced-motion: reduce`, minimize animation while preserving every action and final state. Design for small previews and wide expanded views. Pending entries only need a complete manifest and a blocker. Leave no fake implementation.
