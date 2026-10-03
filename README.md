# EchoDesign

Personal design guidance for websites, apps, graphics, and color. Version 1.1.0, updated from your preferences on October 3, 2026.

EchoDesign chooses a direction and proceeds. Its defaults are dark natural palettes, the exact #00aeef accent, simple surfaces with discoverable advanced controls, and playful professional motion. It works through existing design and creation tools; it does not add a design application or external service.

For websites and apps, it actively draws on creative component and interaction sources such as [React Bits](https://reactbits.dev/get-started/introduction). It selects and adapts suitable elements to make the result interesting and refreshing, while keeping the interface coherent. Other sources and original implementations are welcome; React Bits is not a required framework dependency.

## Use in ChatGPT

Once EchoDesign is installed in the ChatGPT environment you are using, start a fresh Chat or Work conversation. Type `@`, search for **EchoDesign**, and select its actual entry from the menu. Then describe the task. Selecting the menu entry connects the plugin; merely typing its name is not proof that it has loaded.

Try:

> @EchoDesign Design a small project workspace with a project list, a main editor, settings, and a focus-intensity slider. Choose a direction and proceed. Use clearly labeled sample data.

Or:

> @EchoDesign Create a square cover graphic for a personal robotics project named Field Notes, and provide its color palette.

The `@EchoDesign` text above represents the selected menu entry. In Codex CLI or an IDE, type `$` and select EchoDesign from the skill menu. This local plugin exposes the namespaced skill `echodesign:echodesign`.

## Local and account availability

This folder is the editable plugin source. The accompanying local catalog supports installation on this Windows machine. EchoDesign is installed and enabled locally as `echodesign@echodesign-local`; native discovery confirmed its user-scoped skill and display name during initial setup. Start a fresh chat or restart the app if an updated entry has not appeared. Keep this source folder in place so future updates can be installed from it. A local installation does not, by itself, confirm availability on ChatGPT web or mobile.

To create the account/workspace version, use ChatGPT's **Plugin Creator** where available and provide the EchoDesign ZIP (or the extracted skill and reference files). Use the import prompt below. Complete the installation offered there, then check the `@` menu in a fresh chat. If Plugin Creator or plugin creation is unavailable, account/workspace availability must be resolved before that route can be verified.

> Create a personal plugin named EchoDesign using the attached package as the source of truth. Preserve its skill instructions, reference files, preferred #00aeef accent, and CSS token asset. Make it selectable through @EchoDesign. Keep it instruction-based, with no added apps, hooks, or external-service dependencies. Keep it private to my personal use. Do not invent new permanent preferences or replace its workflow with a generic design template. Show the included skill and references, complete the supported installation flow, and help me verify it in a fresh chat.

The ZIP is a source handoff package, not a claim that every ChatGPT surface has a ZIP-import button. If the conversation cannot open archives, attach the extracted files. Keep the relationship between the skill and its reference files.

Official guidance: [Build plugins](https://learn.chatgpt.com/docs/build-plugins), [Build skills](https://learn.chatgpt.com/docs/build-skills), and [Package your plugin](https://developers.openai.com/plugins/build/plugins). The creation and installation flow depends on the features available to your account.

## Test the design behavior

Use fresh chats so success does not depend on this setup conversation. Run the two example prompts above, then test an exception: ask for a light interface that preserves an existing burgundy brand. EchoDesign should retain its clarity and interaction principles while following that request.

Look for readable hierarchy, a quiet initial surface, discoverable settings, selective accent use, quick feedback, and motion that feels good under repeated input. Test on desktop and mobile, with a keyboard, and with reduced motion where the deliverable supports interaction. An installed plugin or passing package validation does not establish those design outcomes.

More scenarios and review criteria are in [review and testing](skills/echodesign/references/review-and-testing.md).

## Refine it over time

For a single result, give specific feedback such as "Make this button less bouncy." For a reusable preference, say "Update EchoDesign: use warmer neutrals by default, and keep #00aeef unchanged." The second instruction requests a package update; the first only revises the current project.

The core preferences live in [design DNA](skills/echodesign/references/design-dna.md). Approved/rejected qualities live in [reference notes](skills/echodesign/references/approved-and-rejected.md). The skill remains at [SKILL.md](skills/echodesign/SKILL.md), and adjustable web values live in [tokens.css](skills/echodesign/assets/tokens.css).

After edits, refresh the installed copy and repeat a representative test. A local source edit does not automatically update an account/workspace copy created separately.

## Verification performed for version 1.0.0

- Skill Creator's validator passed.
- Package JSON and relative reference links passed validation.
- The local catalog recognized the portable root manifest; installation reports enabled.
- Native skill discovery loaded the skill from the installed cache, with display name EchoDesign and brand color #00aeef.
- All 33 tested opaque color pairs passed: ordinary text at least 4.5:1 and identifying control outlines at least 3:1. The lowest tested text ratio was 4.60:1; the lowest control-outline ratio was 3.24:1. Recheck any derived transparency or new background in the actual design.

These checks validate the package and starting colors. They do not establish that a generated design matches your taste. Fresh ChatGPT behavior tests, rendered sample designs, and web/mobile account availability remain to be checked using the steps above.
