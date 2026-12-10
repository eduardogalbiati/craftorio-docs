---
source: README.md (English)
---

# craftorio-docs

Os documentos de SDLC do [Craftorio](https://github.com/eduardogalbiati/craftorio): intents, specs, planos e estudos. O repositório do produto fica só com a documentação do produto como ele é (`docs/features`, `ARCHITECTURE.md`); o processo mora aqui. Por quê e como: [o intent](intents/2026-12-03-craftorio-docs/intent.pt-BR.md).

## Estrutura

- `intents/AAAA-MM-DD-<nome>/`: uma pasta por iniciativa, com seus documentos (`intent.md`, `spec.md`, `plan.md`, `test.md`, `deploy.md`, `maintain.md`, ou `study.md` / `milestone.md`) e a tradução `*.pt-BR.md` de cada um ao lado. Imagens em `images/`, mocks HTML em `mockups/`.
- `CONVENTIONS.md`: como os documentos são escritos, e o estado da iniciativa abaixo.
- `private/`: iniciativas marcadas `visibility: private`. **No gitignore**: nunca commitadas, nunca publicadas, até o dono decidir onde ficam os documentos privados.
- `portal/`: a página pública, o leitor trazido do repositório do produto (`index.html`, `item.html`, `assets/`). O front matter do `README.md` dele guarda o título, o tema e o repositório do produto cujas issues a página mostra, e onde estes documentos ficam (`docs_repo`, `docs_path`), que o rodapé e as páginas de item citam.
- `scripts/site.js` e `scripts/site-data.js`: montam a página (Node puro, sem `npm install`). `.github/workflows/pages.yml`: publica no GitHub Pages, desligado até a variável do repositório `SITE_PAGES` ser `on`.
- `build/`: o portal gerado (no gitignore).

## Estado da iniciativa

O arquivo principal da iniciativa (`intent.md`, ou `study.md` / `milestone.md` quando não há intent) traz o estado no front matter:

```yaml
stage: plan              # iniciativa: study | intent | spec | plan | building | released
stage_guess: false       # true quando inferido, não confirmado pelo dono
visibility: public       # public | private: só as públicas são publicadas
kind: feature            # feature | study | milestone
issues:
  - eduardogalbiati/craftorio#172
prs: []
release: null            # ex.: v1.6.0
roadmap: null            # o item do roadmap, quando o id for decidido
```

Um trabalho pronto e na `main`, mas ainda em nenhuma release, mantém `stage: building` (a release o marca `released`) e começa o `state_note` com `Done:` (`Pronto:` em pt-BR): o portal o mostra como "Pronto · sai na próxima release", separado do que está em construção.

O estágio de cada documento, das convenções do repositório do produto, aqui é `doc_stage:`.

## Gerar o portal

```sh
node scripts/site.js                                   # escreve build/site
node scripts/site.js --changelog-from ../craftorio     # com o CHANGELOG.md do produto
GH_TOKEN=$(gh auth token) node scripts/site.js         # com as issues e PRs (github.json)
python3 -m http.server -d build/site 8765              # o leitor busca o markdown: sirva a pasta, file:// não funciona
```

Ele publica só as iniciativas cujo arquivo principal diz `visibility: public` (sem o campo, é privada), pede ao GitHub só as issues delas, nunca lê `private/` e para antes de escrever qualquer coisa quando um arquivo publicado tem um caminho de pasta pessoal, um caminho de usuário do Windows ou algo com cara de token. O leitor renderiza o markdown no navegador com marked e DOMPurify.
