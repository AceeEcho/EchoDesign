# EchoDesign

[**Open the motion gallery**](https://aceeecho.github.io/EchoDesign/)

EchoDesign is a collection of reusable interface and motion studies. The same gallery works on GitHub Pages, on your machine and as an offline HTML file.

## Open the library

With Git and Node.js 20+ installed, clone once.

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

Try **“Use EchoDesign’s orbit-menu with the elastic-switch timing in my toolbar.”** The [repository skill](.agents/skills/echodesign/SKILL.md) explains how to locate entries from another project. Outside this checkout, give the agent the repository link and ask it to read [AGENTS.md](AGENTS.md). The repository does not automatically provision Archer or install an account-wide skill.

## Send a reference

Give Archer this standing instruction once:

> For EchoDesign references, delegate to GPT-6.3 Astra. Read https://github.com/AceeEcho/EchoDesign/blob/main/AGENTS.md before working. Inspect all distinct effects unless I specify a subset. Build both versions, test, submit a pull request, enable native squash auto-merge and verify publication, then return the IDs and PR link. Never retain reference clips.

## Maintain the collection

| Command | Purpose |
| --- | --- |
| `npm run find -- radial` | Search titles, IDs, techniques and metadata |
| `npm run new -- buttons pressure-hold "Pressure hold"` | Scaffold a new entry |
| `npm run index` | Regenerate the catalog after edits |
| `npm test` | Check entry structure, server, preview syntax, registry and merge conditions |
| `npm run guard` | Opt a fresh checkout into the direct-to-main push guard |
| `npm run submit -- "Title" .local/pr.md` | Open a PR and enable squash auto-merge with GitHub CLI |

Use [the publishing procedure](instructions/publishing.md) for all changes. GitHub checks pull requests, merges eligible changes and deletes merged topic branches. [Pages](https://github.com/AceeEcho/EchoDesign/actions/workflows/pages.yml) publishes the gallery from main. Only include public links and sanitized notes. Never commit private clips or credentials.

Catalog metadata lives with each entry under library/. New categories appear automatically. See [the entry contract](instructions/recreation.md) and [validation guidance](instructions/validation.md).
