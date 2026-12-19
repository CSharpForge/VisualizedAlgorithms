# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
dotnet run                                  # Run the site locally (ASP.NET Core, net10.0)
dotnet build                                # Build
node --test test/algorithm-core.test.js    # Run the JS test suite (pass the file path; `node --test test/` fails)
node --test --test-name-pattern="<name>" test/algorithm-core.test.js   # Run a single test
node --test test/i18n.test.js              # Translator + Arabic dictionary tests (every engine message must have Arabic)
npx prettier . --write                      # Format (run after code changes, before graphify update)
graphify update .                           # Refresh the knowledge graph after code changes (AST-only, no API cost)
./deploy.sh                                 # Push, wait for the CI image (GHCR), run it on the home server, verify (--rollback, --status)
```

There is no package.json; tests use Node's built-in `node:test` runner against the CommonJS exports of `algorithm-core.js` and `i18n.js`.

## Architecture

ASP.NET Core MVC app (`VisualizedAlgorithms`, net10.0) that visualizes algorithms in the browser. The C# side is intentionally thin; nearly all logic is client-side JavaScript.

- **Server**: a single `Controllers/HomeController.cs` with one attribute-routed action per topic page (`/Sorting`, `/Trees`, `/Graphs`, `/DynamicProgramming`, `/Greedy`, `/SearchingHashing`, `/Heaps`, `/Strings`, `/DivideConquer`, `/Geometry`), each returning a static Razor view from `Views/Home/`. No models beyond `ErrorViewModel`, no services, no database.
- **Algorithm engine**: `wwwroot/js/algorithm-core.js` is the single source of truth for algorithm logic. It is a UMD-style module (attaches `AlgorithmCore` to `window` in the browser, exports via `module.exports` for Node tests) exposing `sorting`, `dp`, `greedy`, `graphs`, `trees`, `topics`, and `util`. Algorithm runners return step/frame data that the page scripts render — keep algorithm logic here, not in page scripts, so it stays testable in Node.
- **Page scripts** (`wwwroot/js/`): each topic view loads one renderer via its `Scripts` section — `site.js` (Sorting), `graphs.js`, `dynamic-programming.js`, `greedy.js`, `search-trees.js` (Trees), and `textbook-sections.js` (shared by Heaps, Strings, DivideConquer, Geometry, SearchingHashing). `_Layout.cshtml` loads `algorithm-core.js` and `site-shell.js` globally.
- **Tests**: `test/algorithm-core.test.js` exercises `AlgorithmCore` directly (sorting correctness, tree invariants like AVL balance, etc.). New algorithm behavior added to `algorithm-core.js` should get coverage here.
- **Deployment**: multi-stage `Dockerfile` (SDK build on `$BUILDPLATFORM`, aspnet 10.0 runtime, port 8080/8081). Pushing to `main` runs `.github/workflows/image.yml`, which calls the shared workflow in CSharpForge/app-deploy to build linux/amd64 and push `ghcr.io/csharpforge/visualizedalgorithms:<sha>` and `:latest`. `./deploy.sh` wraps the shared `deploy-app.sh` (`~/Desktop/Projects/app-deploy`, settings in `deploy/app.conf`): it runs the Node tests, pushes, waits for the build, and runs compose project `/opt/visualizedalgorithms` (`deploy/compose.yml`, container `visualizedsorting`, which Nginx Proxy Manager forwards to) on 192.168.0.200, then checks https://visualizedalgorithms.org/. `./deploy.sh --rollback` switches back to the previous release. Watchtower does not touch it. The old Docker Hub image `aalatyyat/visualizedsorting` is no longer used. There is no k3s cluster any more.

## Languages (English + Arabic)

English is the source text: it stays in the Razor views and in the page scripts. Arabic is added by translating the DOM as it renders, so renderers and the algorithm engine know nothing about languages.

- **Server** (`Localization/SiteLanguage.cs`): picks `en`/`ar` from the `vs-lang` cookie, else the visitor's most preferred supported `Accept-Language`, else English. `_Layout.cshtml` writes `<html lang dir data-vs-page>` (no flash of the wrong direction) and, for Arabic only, includes `locales/ar.common.js` plus `locales/ar.<page>.js` (`ViewData["Locale"]` in each view). `[VaryOnLanguage]` on `HomeController` sets `Vary: Cookie, Accept-Language`.
- **Client** (`wwwroot/js/i18n.js`, loaded in `<head>`, external so the CSP is unchanged): a `MutationObserver` translates text nodes and `aria-label`/`title`/`placeholder`/`alt` as they appear, remembers the English original of each (so switching back is exact), skips `pre`, `code`, `.vs-pseudocode` and `translate="no"`. The picker (`[data-lang-select]`, one in the top bar for desktop, one in the mobile menu) writes the `vs-lang` cookie and switches in place, keeping visualizer state. `VSI18n.missing()` lists English text rendered in Arabic with no entry.
- **Dictionaries** (`wwwroot/js/locales/ar.*.js`): keys are the exact English strings; a key containing `{0}`, `{1}`... is a pattern whose captures are translated too (`"Visit {0}; queue: {1}"`). Most specific pattern wins. Latin runs inside a translation are wrapped in LTR isolates automatically, so `O(n log n)` and `(Bubble Sort)` do not flip. Algorithm names are `Arabic (English)`. Pseudocode, formulas, complexity notation and sample data stay English on purpose.
- **Adding or changing English text**: add the Arabic to the page's dictionary in the same change. `test/i18n.test.js` runs every sorting/DP/greedy/topic algorithm and fails if any engine message, item label or tag has no Arabic, and checks every translation keeps its `{n}` placeholders. Text that only exists in a page script (not the engine) is not covered by tests: open the page in Arabic, click through it and call `VSI18n.missing()`.
- **Adding a language**: add its code to `SUPPORTED`/`RTL` in `i18n.js`, `Supported`/`IsRtl` in `SiteLanguage.cs`, an `<option>` in `_Nav.cshtml` (both pickers) and `locales/<code>.*.js`.
- **RTL CSS** is the block at the end of `site.css`: visualization stages (`.vs-*-stage`, `.vs-bars-container`) and pseudocode stay left-to-right in every language; arrows mirror; mixed-script lines use `unicode-bidi: plaintext`.

## graphify

This project has a knowledge graph at `graphify-out/` with god nodes, community structure, and cross-file relationships.

- For codebase questions, first run `graphify query "<question>"` when `graphify-out/graph.json` exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty `graphify-out/` files are expected after hooks or incremental updates and are not a reason to skip graphify. Only skip it if the task is about stale/incorrect graph output or the user says not to use it.
- If `graphify-out/wiki/index.md` exists, use it for broad navigation instead of raw source browsing.
- Read `graphify-out/GRAPH_REPORT.md` only for broad architecture review or when query/path/explain don't surface enough context.
- After modifying code, run `npx prettier . --write` and then `graphify update .` to keep the graph current.

## Responsive design

For all UI, CSS, layout, and interaction changes:

- Design and implement mobile-first: start with narrow viewport behavior, then add responsive enhancements for tablet and desktop.
- Verify pages work on both mobile and desktop widths before finishing.
- Avoid horizontal scrolling, overlapping content, clipped controls, or desktop-only layouts.

## Git workflow

After completing any user-requested file change:

- Run the relevant validation command(s) for the change when practical (`node --test test/algorithm-core.test.js` for algorithm changes, `dotnet build` for C#/Razor changes).
- Stage only the files changed for the request.
- Create a concise git commit describing the completed change.
- Push the commit to the current branch's upstream remote.
- Do not force-push, reset, or revert unrelated user work.
