---
translation: README.pt-BR.md
---

# craftorio-docs

The SDLC documents of [Craftorio](https://github.com/eduardogalbiati/craftorio): intents, specs, plans and studies. The product repository keeps only docs of the product as it is (`docs/features`, `ARCHITECTURE.md`); the process lives here. Why and how: [the intent](intents/2026-12-03-craftorio-docs/intent.md).

## Layout

- `intents/YYYY-MM-DD-<name>/`: one folder per initiative, with its documents (`intent.md`, `spec.md`, `plan.md`, `test.md`, `deploy.md`, `maintain.md`, or `study.md` / `milestone.md`) and each `*.pt-BR.md` translation beside it. Images in `images/`, HTML mocks in `mockups/`.
- `CONVENTIONS.md`: how the documents are written, and the initiative state below.
- `private/`: initiatives marked `visibility: private`. **Gitignored**: never committed, never published, until the owner decides where private documents live.
- `portal/`: the public page, the reader moved from the product repository (`index.html`, `item.html`, `assets/`). Its `README.md` front matter holds the page's title, theme and the product repository whose issues it shows, and where these documents live (`docs_repo`, `docs_path`), which the footer and the item pages name.
- `scripts/site.js` and `scripts/site-data.js`: assemble the page (plain Node, no `npm install`). `.github/workflows/pages.yml`: publishes it to GitHub Pages, off until the repository variable `SITE_PAGES` is `on`.
- `build/`: the built portal (gitignored).

## Initiative state

The lead file of an initiative (`intent.md`, or `study.md` / `milestone.md` when there is no intent) carries the state in its front matter:

```yaml
stage: plan              # initiative: study | intent | spec | plan | building | released
stage_guess: false       # true when inferred, not confirmed by the owner
visibility: public       # public | private: only public initiatives are published
kind: feature            # feature | study | milestone
issues:
  - eduardogalbiati/craftorio#172
prs: []
release: null            # e.g. v1.6.0
roadmap: null            # the roadmap item, once its id is decided
```

Work that is done and on `main` but in no release yet keeps `stage: building` (the release marks it `released`) and starts its `state_note` with `Done:` (`Pronto:` in pt-BR): the portal then shows it as "Ready · ships in the next release", apart from what is being built.

The per-document stage of the product repository's conventions is `doc_stage:` here.

## Building the portal

```sh
node scripts/site.js                                   # writes build/site
node scripts/site.js --changelog-from ../craftorio     # with the product's CHANGELOG.md
GH_TOKEN=$(gh auth token) node scripts/site.js         # with the issues and PRs (github.json)
python3 -m http.server -d build/site 8765              # the reader fetches the markdown: serve it, file:// does not work
```

It publishes only initiatives whose lead file says `visibility: public` (a missing field means private), asks GitHub only for their issues, never reads `private/`, and stops before writing anything when a published file holds a home-folder path, a Windows user path or something shaped like a token. The reader renders the markdown in the browser with marked and DOMPurify.
