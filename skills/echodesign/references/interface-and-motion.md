# Interface and motion

## Simple surfaces with discoverable depth

Begin with the central job. Make its content, primary action, and location in the app apparent. Use a small set of consistent navigation groups and familiar words. Avoid presenting every setting, metric, and toolbar at once.

Reveal advanced controls through a labeled settings entry, contextual toolbar, inspector, or overflow menu. Right-click can be an efficient shortcut, but the same actions must be reachable through a visible trigger and the keyboard. On touch, provide tap-accessible controls. A help hint or tooltip can explain a tool; it should not be the only label or discovery path for an essential action.

Make subtle affordances visible enough at rest to suggest interaction. On hover or focus, gently change the surface, underline, border, or contrast. Do not rely on hover to expose essential controls. Use a drag handle where dragging is offered; retain a menu or buttons for reordering without dragging. Show a clear insertion target and allow cancellation.

Use progressive disclosure only when it reduces complexity without obscuring the path. An experienced user should move quickly; a new user should be able to infer where to look. For a large command set, search or a command menu can supplement navigation, but should not be added to a small app by default.

## Visual character

Prefer a quiet workspace with a clear content region and supporting controls. Use tonal separation, spacing, and restrained typography before adding borders, shadows, or extra containers. Keep surface layers coherent. Show status where it affects a decision rather than filling the screen with badges.

Use comfortable reading sizes, clear labels, consistent icon weight, and sufficient contrast. Do not shrink type to hide a crowded layout. A useful starting point is 15-16px body text in a web app, a 4px spacing unit, and 8-12px control radii; adapt these to the project and viewport. Large marketing headings belong to marketing contexts.

Adapt the layout for mobile: preserve the primary task, use reachable actions, convert an inspector into an appropriate sheet or page, and avoid a compressed desktop toolbar. Include normal, empty, loading, error, selected, disabled, and narrow-width states when relevant.

## Physical, responsive microinteractions

Treat "rebound" as visual settling on release, not a delay or input debounce. The action should register immediately.

| Interaction | Starting treatment | Behavior that must remain clear |
| --- | --- | --- |
| Button hover | 1-2px lift and a small tonal shift | Hit target remains stable; label stays sharp |
| Button press | Brief compression, roughly scale 0.98, then a soft settle | Activate immediately; avoid repeated bouncing |
| Quiet row or icon action | Slight surface change or outline on hover/focus | A visible resting affordance and accessible label |
| Menu or popover | Short fade with tiny translation or scale | Focus enters correctly; Escape closes; return focus to trigger |
| Tab or selection | A short indicator transition | Active state remains obvious without animation |
| Slider | Thumb tracks input directly | Value is readable; keyboard steps work; no spring lag while dragging |
| Reorder | Item follows the pointer; neighbors settle around a stable placeholder | Preserve grab point, scroll, focus, and cancellation |
| Drawer or inspector | Movement that reflects the panel's origin | No unnecessary blocking; keep spatial context |

Suggested timings are 120-180ms for hover and press, 160-240ms for menus and state changes, and 220-320ms for larger layout transitions. Prefer a short, gently damped spring or ease-out. These are tuning ranges, not rigid requirements. Frequent actions should remain responsive under rapid repetition.

A small cursor-attraction effect can be used on a prominent button if it adds the desired feel. Keep displacement bounded, leave its hit area fixed, and restrict pointer tracking to fine-pointer devices. Most controls only need a small lift. Disable attraction and spatial bounce for reduced motion.

## Playful moments

Use delight at a meaningful event: reaching a slider endpoint, completing a useful action, revealing a tool, or changing a mode. A small icon transformation or brief animated flourish can reward exploration. Keep the functional state change immediate and understandable even when the flourish is absent.

Do not infer a requirement for a mascot from the Claude example. If a mascot already belongs to the product, it can react to an action. Otherwise use the control's own shape or icon. Avoid scoreboards, streak pressure, confetti on routine clicks, fake urgency, or persistent attention-seeking movement. Give people reasons to return through quality and usefulness.

Trigger endpoint flourishes on entering the state, not continuously while the pointer remains there. Repeated toggling should not queue animations. Interrupt or replace an in-flight transition when the user acts again.

## Creative component sources

During website and app design, actively look for a suitable component or interaction that adds personality. Start with [React Bits](https://reactbits.dev/get-started/introduction) when appropriate, and consider comparable component libraries, interaction collections, or the project's existing tools. This preference should influence the result, not remain an unused reference link.

Use these resources for distinctive controls, responsive hover effects, text treatment, transitions, or a restrained background where it supports the composition. Choose elements around the product's tasks and tone. Avoid turning the screen into a component showcase; a focused treatment can make an otherwise calm interface feel fresh.

Inspect the chosen component's current official documentation or source before integrating it. Match the project's framework, language, and styling conventions. Adapt its colors to the project's tokens, preserve the preferred cyan where appropriate, and tune size, timing, intensity, and density to EchoDesign. If the project is not React, use a compatible alternative or reproduce the relevant interaction in its existing stack instead of changing frameworks to use a library.

Use the selected component or adapted interaction when it fits the task. When no candidate fits, implement a distinctive original treatment with the same intent rather than forcing a library. Add only the dependencies needed by the chosen implementation, respect its license and attribution requirements, and check keyboard, touch, reduced-motion, and performance behavior instead of assuming a visual demo covers them. For a substantial borrowed component, briefly identify the source in the implementation handoff or project documentation.

## Input, accessibility, and performance

Provide visible keyboard focus, familiar keyboard behavior, meaningful names for icon buttons, and practical touch targets (aim for 44px on touch). Disabled and error states need more than color alone. Avoid custom controls when a native or existing accessible component provides the intended experience.

Honor `prefers-reduced-motion`: remove spatial bounce, cursor attraction, parallax, and nonessential flourishes; keep clear, immediate state feedback. Content must remain visible with animations disabled. Do not require the user to request this support.

Prefer transforms and opacity for movement, and small scoped color transitions for feedback. Avoid `transition: all`, unnecessary large blur effects, layout measurement on every frame, and loading a motion library for a few simple hover states. Use CSS first for small interactions; use the project's existing motion tools when coordination or interruption needs them. Implement understandable components with comments explaining non-obvious interaction choices.
