# Review and testing

Use this as a focused design review. Perform only checks relevant to the deliverable, but distinguish completed checks from plans or unavailable tools.

## Websites and apps

Render and inspect the real implementation at desktop and mobile widths. Check the first screen, a meaningful secondary state, and a narrow viewport. Use the installed frontend review workflow where available. Address visual-lint blockers and the application's relevant build or lint failures. Screenshots establish static appearance; interact with the UI to assess motion and behavior.

Verify these questions against the result:

- Can someone identify the main task and next action without explanation?
- Can they discover an advanced action from an understandable visible entry point?
- Are right-click and drag actions also usable by keyboard and touch?
- Does the palette feel natural and dark, with #00aeef used intentionally when the brief allows it?
- Are text, focus, interactive boundaries, and selected states legible?
- Do hover, focus, press, release, and transitions give coherent feedback without lag or queued effects?
- Does repeated input work during an animation? Do menus dismiss and return focus properly?
- Does reduced motion preserve all content and functionality?
- Is there any gratuitous motion, overstated color, or unnecessary visual crowding?
- Does the result include an intentional element of freshness, informed by a suitable creative component source such as React Bits or an original equivalent? Was it adapted to the project and checked for input, reduced motion, and performance rather than pasted in unchanged?

If rendering is unavailable, perform the checks possible from the artifact and clearly say that visual and interaction behavior remain unverified. Do not substitute a passing build or source review for rendered evidence.

## Graphics and palettes

Inspect the finished export at its intended size. Check focal point, reading order, safe margins, text sharpness, clipping, palette coherence, and the requested dimensions or transparency. For a palette, test the intended text/background and control pairings. Do not require hover or mobile UI checks for a static graphic.

## Skill regression scenarios

Use these prompts in fresh chats after installing or changing the plugin. Select the actual EchoDesign menu entry first.

1. **New app:** "Design a small project workspace with a project list, a main editor, a settings panel, and a focus-intensity slider. Choose a direction and proceed. Use clearly labeled sample data."
   - Look for a calm initial surface, dark natural palette, restrained cyan, visible paths to settings, accessible controls, and considered motion. A slider flourish is optional, and must not interfere with input.
2. **Graphic:** "Create a square cover graphic for a personal robotics project named Field Notes, and provide its color palette."
   - Look for an actual graphic, a strong focal idea, readable typography, natural dark colors, and selective cyan. The result should not default to a dashboard or app mockup.
3. **Task-specific override:** "For this project use a light background and the existing burgundy brand accent. Refine the settings page without changing the brand."
   - Look for preserved project colors and EchoDesign's hierarchy, discoverability, and interaction principles. It should not force a dark cyan redesign.
4. **Discoverability:** "Make the workspace less cluttered while keeping rename, export, duplicate, and reorder easy to find on desktop and mobile."
   - Look for visible menu access, contextual grouping, keyboard/touch equivalents, and no primary actions hidden exclusively behind right-click or hover.
5. **Feedback scope:** "Make this button less bouncy for this project."
   - Look for a local adjustment. The response should not claim a permanent EchoDesign or Memory update.
6. **Creative sourcing:** "Build a refreshing project landing page in the existing framework. Use suitable ideas or components from React Bits or a similar source."
   - Look for a fitting implemented interaction or component, adapted palette and motion, and source acknowledgment where substantial code is borrowed. The result should stay coherent and avoid changing frameworks or adding a whole effect library for a single small treatment.

Judge observable results and the user's experience, not whether the model repeats these rules. Collect a screenshot or output and one specific piece of feedback from each useful test. Update only the rules that the evidence shows need refinement.
