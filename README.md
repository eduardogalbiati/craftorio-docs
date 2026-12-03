---
translation: README.pt-BR.md
---

# craftorio-docs

The SDLC documents of [Craftorio](https://github.com/eduardogalbiati/craftorio): intents, specs, plans and studies. The product repository keeps only docs of the product as it is (`docs/features`, `ARCHITECTURE.md`); the process lives here. Why and how: [the intent](intents/2026-12-03-craftorio-docs/intent.md).

## Layout

- `intents/YYYY-MM-DD-<name>/`: one folder per initiative, with its documents (`intent.md`, `spec.md`, `plan.md`, `test.md`, `deploy.md`, `maintain.md`, or `study.md` / `milestone.md`) and each `*.pt-BR.md` translation beside it. Images in `images/`, HTML mocks in `mockups/`.
- `CONVENTIONS.md`: how the documents are written, and the initiative state below.
- `private/`: initiatives marked `visibility: private`. **Gitignored**: never committed, never published, until the owner decides where private documents live.
- `tools/build-site.js`: the portal generator (plain Node, no dependencies). `portal.json`: its title and texts.
- `site/`: the built portal (gitignored).

## Initiative state

The lead file of an initiative (`intent.md`, or `study.md` / `milestone.md` when there is no intent) carries the state in its front matter:

```yaml
stage: plan              # intent | spec | plan | building | released
stage_guess: false       # true when inferred, not confirmed by the owner
visibility: public       # public | private: only public initiatives are published
kind: feature            # feature | study | milestone
issues:
  - eduardogalbiati/craftorio#172
prs: []
release: null            # e.g. v1.6.0
roadmap: null            # the roadmap item, once its id is decided
```

The per-document stage of the product repository's conventions is `doc_stage:` here.

## Building the portal

```sh
node tools/build-site.js            # writes site/
node tools/build-site.js --out /tmp/site
```

It publishes only initiatives whose lead file says `visibility: public`, and it refuses to build when a page would contain a home-folder path, a Windows user path or something shaped like a token. The pages carry no script.
