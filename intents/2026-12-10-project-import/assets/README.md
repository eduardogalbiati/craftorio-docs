# Assets of the project import

Copied on 2026-12-10 at 18:53 from the design folders (local, not in any repository): `~/import-mockup` and `~/menu-study`. Each HTML opens by itself in a browser (no other file needed); a discreet control outside the app's frame jumps between the moments and changes the example project. Texts are in Brazilian Portuguese. People's names that appear in the examples are invented.

| File | What it is | Copied from |
|---|---|---|
| `importacao-telas.html` | The import as screens, one thing to do per screen, with the Oracle beside the options (round v7, 18:29). The current reference. | `~/import-mockup/mockup.html` (= `importacao-de-projeto.html`) |
| `importacao-conversa.html` | The same import as a conversation, to compare (asked by the owner at 18:05; not chosen). Still being worked on when copied (18:52). | `~/import-mockup/importacao-conversa.html` |
| `menu-e-primeira-experiencia.html` | The whole app with the new menu, and the first experience after "Ativar projeto": analysing, the notice, "O que importa", "Arrumar agora", the run started; "Tudo certo?" and "Como funciona". | `~/menu-study/menu-novo.html` (= `mockup.html`) |
| `mapa-de-decisoes.html` | The decision map: facts and answers on the left, what each question recommends and why on the right, with ready examples. Reads the same rules as `regras.json` (embedded when built). | `~/import-mockup/mapa-de-decisoes.html` |
| `oraculo-desenhos.html` | The three drawings of the Oracle in four states; "Só o visor" is marked as chosen. A record. | `~/import-mockup/oraculo-personagem.html` |
| `regras.json` | **The specification the code follows**: facts, how each is read, questions, options, ordered rules, what is never recommended, the ready examples. Version 1, as of 18:19. What it still has to change is listed at the end of `../rules.md`. | `~/import-mockup/regras.json` |
| `oraculo.json` | The Oracle's voice in the import: its introduction, the sentence for each other choice, the ready questions and their answers. No model call. | `~/import-mockup/oraculo.json` |
| `casos.json` | **The use cases**, for machines: for each case its facts, its four answers, what comes filled in, the paths of a change, a version and an urgent fix, what must never happen, its proof and its state. `../use-cases.md` and `../use-cases.pt-BR.md` are written from it. | written for this intent (2026-12-10) |
| `casos.js` | Node, no dependency. `node casos.js conferir` (the catalogue against `regras.json`: differences with their reasons, repeated cases, options with no case, proofs, what is never recommended, the likeliest combinations no case covers); `node casos.js novo --sozinho --testa=local …` (is a new case already covered?); `node casos.js roteiro UC-07` (the steps to test a case by hand); `node casos.js perto UC-07` (the nearest test repositories); `node casos.js escrever` (writes the two documents). | written for this intent |

Not copied, and where they are:
- The check of every combination of the rules: `~/import-mockup/tools/confere-regras.js` (`node tools/confere-regras.js --caminhos`). The engine the mockups use to apply the rules: `~/import-mockup/src/motor.js`.
- For who builds the Oracle's part: `~/import-mockup/oraculo-no-onboarding.md` (what it receives, its instruction in full, cost and time). The composition screen by screen: `~/import-mockup/composicao.md`. Today's wizard against the new import: `~/import-mockup/comparacao.md`. Earlier versions: `~/import-mockup/v1.html` to `v6.html`; captures in `~/import-mockup/out/`.
- The owner's words of each round: `~/import-mockup/prompt.md` to `prompt9.md` and `~/menu-study/prompt.md`, `prompt2.md`; his decisions, newest first: `~/intent-importacao/decisoes-do-dono.md`.

**The test repositories' generator** is in `~/projetos-teste/` (local only): `node gerar.js` makes the 120 repositories again, always the same, in `repos/` and `remotos/`, with `esperado.json`; `node conferir.js` runs today's detection on all of them and compares (`--so-erros`, `--grupo`, `--json`); `LEIA-ME.md` explains the matrix, the fifteen hidden orders and who wins a contradiction. It reads the rules from `~/import-mockup/regras.json`.
