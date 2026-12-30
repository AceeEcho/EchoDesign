# Classify and deduplicate

Search the generated registry and open PRs by source/time, title, tags, related technique, visual behavior and trigger. Look beyond the original component type.

- Same effect and implementation → append a distinct source record to the existing manifest. Skip an already recorded source. Preserve IDs.
- Materially different behavior in the same family → create a variant with kind "variant" and parent set to the existing ID.
- New component in a known category → add a sibling under the matching folder, for example library/buttons/pressure-hold.
- New discipline → create a descriptive lowercase kebab-case folder and matching display category. No gallery code changes are needed for new categories. Keep tags for secondary categories and techniques for independently reusable behavior.

Use stable, globally unique kebab-case IDs. A common source URL with distinct time ranges connects related studies. Use "original" only for a new example without a reference. Use "study" for sourced work.
