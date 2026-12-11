# Validating the import by its use cases / Validar a importação pelos casos de uso

Part of the intent `intent.md`. English first; the Portuguese follows. / Parte do intent `intent.pt-BR.md`. Primeiro em inglês; o português vem depois.

The catalogue is `use-cases.md` (`use-cases.pt-BR.md`), written from `assets/casos.json` by `node assets/casos.js escrever`. Each case has a number that never changes.

## Before building: the screen is walked by the cases

1. Run `node assets/casos.js conferir`. It passes each case through `assets/regras.json` (v2, the four approved questions), with the answers its person gives, by the same engine as the mockups (`assets/motor.js`), and says what differs. A difference is accepted only with a stated reason in `casos.json` (`explicacoes`: a newer word of the owner, an open question, or a fact the rules do not read yet); a difference with no reason fails the check: the case or the rule is wrong, and that is a decision to take. On 2026-12-11: 34 of 38 cases match in everything, 4 differ with their reasons, no error.
2. Walk the mockup as the person of each of the ten cases that matter most, then of the others in turn, with `node assets/casos.js roteiro UC-xx` open: at each step, is what the card says there? The `roteiro` goes on after "Ativar projeto": the probe's offer, the probe as a run, its report ("Você disse / Eu vi") and "O que importa". Write where the screen does not serve the person, with the case's number.
3. A screen is ready when every case that passes through it gets the recommendation, the words and the branch names its card says, and no case's "never" happens on it.

## While building: each issue names its cases

- Every issue of the import, the engine paths and the first experience lists the use cases it serves ("Serves UC-03, UC-11, UC-29"), and its tests include their paths.
- A pull request that changes a recommendation, a path or a text of the import runs `conferir` and says which cases changed.
- When an issue closes, the cases it served move from "missing in the engine" to "works today" in `casos.json`, and the documents are written again.

## Afterwards: the cases run on the test repositories

- Each case with a test repository (`~/projetos-teste`, `prova.repositorio`) is imported for real, by its `roteiro`, on the screen and after it: the probe, a change, a version, an urgent fix. What happened is compared with the card, step by step, with the real branch names; the probe's "Você disse / Eu vi" must agree with the card (no difference, or the one it expects).
- The test set's own check (`node conferir.js` there) measures the reading on all 120 repositories; the use cases measure the paths, which that check does not see.
- A case with no repository is listed in `~/projetos-teste/pedido-5.md` until it gets one.

## How a case enters, changes and retires

- **Enters**: first `node assets/casos.js novo --sozinho --testa=nao --publica=decidir --merge=mostra` (or a small JSON, with the facts that matter: `--gitlab`, `--sem-testes`, `--teste=staging`, `--ambiente-de-teste`…). "Já coberto pelo UC-xx" → it does not enter: add what was learned to that card. "As respostas não bastam" → say the fact that separates them and ask again. "Mesmas respostas que o UC-xx, mas difere em …" → it enters as a variation of UC-xx only if that difference changes what the screen shows or what the AI does. "É novo" → it enters with the number given, at the end of its group in the documents; a case proposed by someone other than the owner is marked "proposto", with how common it is.
- **Changes**: the owner's newer word wins. Change `casos.json` (never the documents), run `conferir` and `escrever`, and say in the commit which decision moved it. The number stays.
- **Retires**: a case is not deleted; it gets `"retirado": "<date>: why"` and leaves the table and the checks, so that its number is never reused.

---

## Antes de construir: a tela é percorrida pelos casos

1. Rode `node assets/casos.js conferir`. Ele passa cada caso pelo `assets/regras.json` (v2, as quatro perguntas aprovadas), com as respostas que a pessoa do caso dá, pelo mesmo motor dos mockups (`assets/motor.js`), e diz o que difere. Uma diferença só é aceita com um porquê dito no `casos.json` (`explicacoes`: uma palavra mais nova do dono, uma pergunta em aberto, ou um fato que as regras ainda não leem); uma diferença sem porquê reprova: o caso ou a regra está errado, e isso é uma decisão a tomar. Em 11/12/2026: 34 de 38 casos batem em tudo, 4 diferem com o seu porquê, nenhum erro.
2. Percorra o mockup como a pessoa de cada um dos dez casos que mais importam, depois dos outros, com `node assets/casos.js roteiro UC-xx` aberto: em cada passo, está ali o que o cartão diz? O `roteiro` continua depois de "Ativar projeto": a oferta da sonda, a sonda como execução, o relatório ("Você disse / Eu vi") e "O que importa". Anote onde a tela não serve a pessoa, com o número do caso.
3. Uma tela está pronta quando todo caso que passa por ela recebe a recomendação, as palavras e os nomes de branch que o cartão diz, e o "nunca" de nenhum caso acontece nela.

## Enquanto se constrói: cada issue diz os seus casos

- Toda issue da importação, dos caminhos do motor e da primeira experiência lista os casos de uso que atende ("Atende UC-03, UC-11, UC-29"), e os testes dela incluem os caminhos deles.
- Um pull request que muda uma recomendação, um caminho ou um texto da importação roda o `conferir` e diz quais casos mudaram.
- Quando uma issue fecha, os casos que ela atende passam de "falta no motor" para "funciona hoje" no `casos.json`, e os documentos são escritos de novo.

## Depois: os casos rodam nos repositórios de teste

- Cada caso com repositório de teste (`~/projetos-teste`, `prova.repositorio`) é importado de verdade, pelo seu `roteiro`, na tela e depois dela: a sonda, uma mudança, uma versão, um conserto urgente. O que aconteceu é comparado com o cartão, passo a passo, com os nomes reais das branches; o "Você disse / Eu vi" da sonda tem de bater com o cartão (nenhuma diferença, ou a que ele espera).
- A conferência do próprio conjunto (`node conferir.js` lá) mede a leitura nos 120 repositórios; os casos de uso medem os caminhos, que ela não vê.
- Um caso sem repositório fica listado em `~/projetos-teste/pedido-5.md` até ganhar um.

## Como um caso entra, muda e sai

- **Entra**: primeiro `node assets/casos.js novo --sozinho --testa=nao --publica=decidir --merge=mostra` (ou um JSON pequeno, com os fatos que importam: `--gitlab`, `--sem-testes`, `--teste=staging`, `--ambiente-de-teste`…). "Já coberto pelo UC-xx" → não entra: o que se aprendeu vai para o cartão dele. "As respostas não bastam" → diga o fato que os separa e pergunte de novo. "Mesmas respostas que o UC-xx, mas difere em …" → entra como variação do UC-xx só se essa diferença muda o que a tela mostra ou o que a IA faz. "É novo" → entra com o número dado, no fim do seu grupo nos documentos; um caso proposto por alguém que não o dono é marcado "proposto", com o quanto é comum.
- **Muda**: vale a palavra mais nova do dono. Mude o `casos.json` (nunca os documentos), rode `conferir` e `escrever`, e diga no commit qual decisão o mudou. O número fica.
- **Sai**: um caso não é apagado; ganha `"retirado": "<data>: por quê"` e sai da tabela e das conferências, para que o número nunca seja reusado.
