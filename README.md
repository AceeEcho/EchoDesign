# EchoDesign

A private, local-first collection of reusable interface and motion studies. GitHub holds the catalog. The gallery runs on your machine without hosted services, API keys, packages or stored reference footage.

## Open the library

With Git and Node.js 20+ installed, clone once using an account that can read this private repository.

```sh
git clone https://github.com/AceeEcho/EchoDesign.git
cd EchoDesign
npm run guard
npm run gallery
```

Open the local URL printed in the terminal. On Windows, double-click **Open EchoDesign.cmd** for later visits. It tries a fast-forward update on a clean main checkout, uses the local version if offline, and opens the gallery. Close the terminal to stop it. For manual updates use `git pull --ff-only`. No npm install is required.

Prefer a single offline file? Run `npm run offline` and open **EchoDesign.html**. Regenerate it after updates. Favorites are browser-local and may differ between the file and the server.

## Browse and reuse

Press **/** to search. Filter by category, toggle the grid or list, and interact with previews directly. Select a title to inspect its details, view code, switch between Faithful and Adaptive, change timing or color, and copy an AI reference. Each ID has a local deep link such as [Orbit menu](http://127.0.0.1:4173/#orbit-menu). The first six entries are original examples. A faithful preview for an original is its fixed baseline.

Try **“Use EchoDesign’s orbit-menu with the elastic-switch timing in my toolbar.”** The [repository skill](.agents/skills/echodesign/SKILL.md) explains how to locate entries from another project. Outside this checkout, give the agent the private repository link and ask it to read [AGENTS.md](AGENTS.md). The repository does not automatically provision Archer or install an account-wide skill.

## Send a reference

Give Archer this standing instruction once:

> For EchoDesign references, delegate to GPT-6.3 Astra. Read https://github.com/AceeEcho/EchoDesign/blob/main/AGENTS.md before working. Inspect all distinct effects unless I specify a subset. Build both versions, test, submit a pull request, merge after validation, then return the IDs and PR link. Never retain reference clips.

## Maintain the collection

| Command | Purpose |
| --- | --- |
| `npm run find -- radial` | Search titles, IDs, techniques and metadata |
| `npm run new -- buttons pressure-hold "Pressure hold"` | Scaffold a new entry |
| `npm run index` | Regenerate the catalog after edits |
| `npm test` | Check entry structure, server, preview syntax, registry and merge conditions |
| `npm run guard` | Opt a fresh checkout into the direct-to-main push guard |
| `npm run submit -- "Title" .local/pr.md` | Submit the committed topic branch and wait for checks using GitHub CLI |

Use [the publishing procedure](instructions/publishing.md) for all changes. The agent performs the merge under the connected owner's identity. A merge is separate from a review. No background agent runs on your machine. GitHub's server-side branch protection depends on plan eligibility. The local hook applies only to checkouts where enabled.

Catalog metadata lives with each entry under library/. New categories appear automatically. See [the entry contract](instructions/recreation.md) and [validation guidance](instructions/validation.md).
