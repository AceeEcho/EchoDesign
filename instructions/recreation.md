# Build an entry

Run `npm run new -- buttons pressure-hold "Pressure hold"` with the chosen category, ID and title. Fill in templates using a nearby complete entry as a working example.

- manifest.json — dates in YYYY-MM-DD, concise description, tags, techniques, stack, color in #rrggbb, duration in milliseconds, verification notes. Add sources such as `{"url":"https://example.org/design","creator":"unknown","time":"00:02.100–00:02.830"}`.
- motion.json — easing, ordered phase descriptions and any measured keyframes. Document uncertainty in analysis.md.
- faithful/index.html — fixed self-contained preview matching the reference or original design.
- adaptive/index.html — configurable standalone preview. Read new URLSearchParams(location.search) for color (six hex digits without #) and duration (100–20000 milliseconds). Validate and clamp. Preserve behavior at defaults and expose additional meaningful controls where useful.
- usage.md — document imports, input events, parameter ranges, platform, dependency versions, adaptation examples and limitations. Include native source in a source/ subdirectory where needed.

Choose the right technology per effect. CSS, SVG, Canvas, React, WebGL, shaders, SwiftUI, Unity and additional stacks are welcome. Keep the root dependency-free. Isolate framework dependencies and lockfiles within the entry. Bundle browser previews inline for a sandboxed iframe with no network, parent access or external scripts. For native work supply a labeled interactive web approximation alongside real native source, and specify which checks ran. Do not pass off a web proxy as a verified native build.

Support keyboard, touch and prefers-reduced-motion. Design for small previews and wide expanded views. Pending entries only need a complete manifest and a blocker. Leave no fake implementation.
