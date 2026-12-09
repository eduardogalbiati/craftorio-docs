---
item: 2026-12-09-create-craftorio
issue: null
doc_stage: intent
status: draft             # aguardando a aceitação do product owner
author: Claude (sessão do Code), a partir do pedido do dono em 2026-12-09
approver: Eduardo Galbiati (product owner)
date: 2026-12-09
source: intent.md (English)
---

# Um golden path para back-ends novos: as regras de módulos do engine num pacote, e `npm create craftorio` para começar um projeto sobre elas

## Por quê

O refactor do engine (#172) transformou o engine do Craftorio em código que agentes leem e testam com pouco custo, e o ganho foi medido em runs reais:

- **Testes unitários de uma run pequena: de cerca de 12 minutos para menos de um** (2.077 testes em 43 s em vez da suíte inteira, de cerca de 21.000). Agora a run escolhe os testes dos módulos que a mudança alcança (#175, #520, #521). Uma mudança que alcança muitos módulos roda todas as faixas de E2E (#522).
- **Testes que alcançam um arquivo típico do engine: de 356 para 202** (mediana), e todo arquivo do engine pertence agora a exatamente um módulo (#528).
- **Regras que só apertam.** As listas de exceções (imports profundos, tipos não checados, as ligações do ciclo de módulos) podem diminuir, mas nunca crescer. O `npm run check` diz qual arquivo quebrou qual regra, e os agentes corrigem sozinhos.

Tudo isso vive em scripts do próprio Craftorio (`scripts/layers.js`, `scripts/affected-tests.js`, `scripts/module-cycle.js`, `scripts/module-metrics.js`, `scripts/typecheck.js` e as listas JSON deles). Só o Craftorio se beneficia.

Dois outros fatos fazem deste o momento certo:

- **Projetos novos começam do nada.** O intent de templates (2026-12-02-project-templates) dá aos projetos novos módulos com contrato, conferidos pelo dependency-cruiser. Mas não dá seleção de testes por módulo, regras que só apertam nem métricas. E o gerador dele só existe dentro do assistente do app.
- **O engine mostra quanto custa começar tarde.** Os domínios do engine cresceram sem camadas entre si. Medidos pelo mapa de módulos, formam um ciclo de 24 módulos e cerca de 174 ligações. Isso é arquitetura, não meia dúzia de imports, e por isso foi congelado (#536) em vez de corrigido. Um projeto novo que tem camadas entre os domínios desde o primeiro commit nunca paga esse custo.

## Resultado proposto

### 1. Um pacote com as regras de módulos (nome provisório `@craftorio/modules`)

Um pacote MIT, publicado no npm, que lê o **mapa de módulos declarado** do projeto (os módulos, a camada de cada um e a entrada pública) e oferece:

- **`check`**: todo arquivo de código pertence a um módulo, nenhum módulo importa uma camada acima, nenhum import entra nas entranhas de outro módulo, nenhum ciclo novo aparece e os limites de tamanho valem (arquivos por módulo, arquivos de teste por módulo). Cada falha diz o arquivo, a regra e a correção.
- **Travas (ratchets)**: listas de exceções que só podem diminuir, com um comando de uma linha para gravar a lista na primeira vez.
- **`affected`**: os arquivos de teste que uma mudança alcança, primeiro pelo mapa de módulos e depois pelo grafo de imports. Uma mudança que alcança uma raiz compartilhada ou muitos módulos seleciona tudo, além das suítes E2E que cobrem as telas tocadas.
- **`metrics`**: os números dos relatórios do #172 (arquivos por módulo, testes que alcançam um arquivo, ciclos, violações de camada), em JSON e numa tabela curta.

**O engine do Craftorio é o primeiro usuário.** Os scripts do engine vão para o pacote e o engine passa a chamá-lo, então existe uma só cópia de cada regra. A suíte do engine, o check dele e uma run de sonda (como na #523) precisam dar os mesmos números antes e depois da mudança.

### 2. Um back-end golden path no repositório de templates

Uma base de back-end no `craftorio-app-templates`, construída sobre o pacote:

- **Domínios em camadas desde o primeiro commit**, com o mapa de camadas no `docs/architecture.md`, gerado a partir do mapa de módulos.
- **Cada módulo com o seu contrato, os testes na própria pasta e um `AGENTS.md` curto.** O `AGENTS.md` da raiz segue o intent de templates (no máximo umas 150 linhas, escrito por pessoas).
- **`npm test` roda só os testes afetados.** A suíte inteira fica a um comando de distância e roda no CI.
- **Um manual para agentes**: como adicionar um módulo, como adicionar um domínio na camada certa e como mudar um contrato. Ele reaproveita os três tipos da #495: manter, mover, mudar.
- **Os padrões de run do Craftorio acham tudo**: `check`, `test` (afetados), `test:all` e `e2e`. Uma run do Craftorio nesse projeto escolhe testes exatamente como as runs no próprio Craftorio.

### 3. `npm create craftorio@latest`: o mesmo gerador no terminal

Um comando interativo, no espírito do `create-next-app`, para quem começa pelo terminal e não pelo app:

- **Pergunta no terminal, uma coisa de cada vez**, com setas e caixas de marcar: tipo, stack, design system e template (para os tipos com tela), nome e pasta, e se instala as dependências agora. São as mesmas perguntas e as mesmas respostas recomendadas do assistente.
- **Opções respondem tudo sem perguntas** (por exemplo `--type backend --stack hono --yes`), para que um agente ou um job de CI também possa criar um projeto.
- **O mesmo código do assistente.** Ele chama o `instantiate()` do repositório de templates, então o app e o terminal nunca geram projetos diferentes.
- **Termina pronto para trabalhar**: roda o `check` e o `test` do projeto uma vez e depois mostra os próximos passos, inclusive como importar o projeto no Craftorio.
- **Grátis e offline.** Nenhuma chamada a modelo, nenhuma rede além da instalação das dependências (que ele pergunta antes), e recusa uma pasta que não esteja vazia.

## Usuários e sistemas afetados

- **Quem começa um back-end novo**, no app ou no terminal.
- **Os agentes que trabalham nesses projetos**: recebem um projeto cujas regras dizem, pelo `check`, onde cada código vai.
- **O engine do Craftorio**: os scripts de módulos vão para o pacote (sem mudança de comportamento).
- **O repositório de templates** (`craftorio-app-templates`): uma base nova de back-end e o comando `create-craftorio` ao lado do `instantiate()`.
- **npm**: dois pacotes públicos novos (`@craftorio/modules` e `create-craftorio`; os dois nomes estavam livres em 2026-12-09). Publicá-los é um passo novo de release, que o dono aprova.
- **Não afetados**: importar um repositório (ele nunca é reescrito, #249), os workflows, a etapa de revisão.

## Restrições

- **MIT**, como o Craftorio, e só dependências que permitam isso.
- **Nunca escrever num repositório existente** sem a pessoa saber (#249). O comando só cria pastas novas.
- **Nenhuma chamada a modelo para criar um projeto.** Preencher um template continua determinístico e grátis (como no intent de templates).
- **Windows primeiro.** O pacote e o comando funcionam e passam nos testes no Windows, no macOS e no Linux (inclusive os separadores de caminho da #501).
- **Uma cópia de cada regra.** O engine e todos os templates usam o pacote; nada é copiado para dentro de um template.

## Perguntas em aberto

**P1. Qual back-end ganha o golden path primeiro?**
O intent de templates fez do Rust (Axum) o back-end recomendado, com Hono (TypeScript) como alternativa (dono, 2026-12-03).
**Recomendado:** Hono primeiro. O pacote nasce do JavaScript do engine, então vale para um projeto TypeScript quase como está. O Rust vem depois e precisa de menos: o Cargo já recusa ciclos entre crates, e o `cargo test -p` já seleciona por crate. Um golden path em Rust só acrescenta a regra de camadas no grafo de crates e as métricas. O Rust continua sendo o back-end recomendado no assistente.

**P2. O nome do pacote.**
**Recomendado:** `@craftorio/modules`, porque diz o que ele confere. Alternativas: `@craftorio/guardrails` ou `@craftorio/blueprint`. O escopo `@craftorio` precisa ser criado no npm pelo dono.

**P3. Onde o pacote mora.**
**Recomendado:** no repositório do Craftorio, como `packages/modules`, publicado de lá. O engine é o primeiro usuário, e os testes do pacote rodam junto com os do engine. Um repositório separado significaria duas releases para cada mudança de regra.

**P4. Onde o `create-craftorio` mora.**
**Recomendado:** no `craftorio-app-templates`, ao lado do `instantiate()`, lançado junto com o catálogo.

**P5. Quando.**
**Recomendado:** depois que o refactor do front (#482) terminar, para que o pacote também cubra o mapa de módulos do front (#239) e a seleção de testes do front (#244). E também depois do passo 1 do plano de templates (o repositório de templates e o esquema dele).

## Como sabemos que deu certo

- O engine sobre o pacote dá o mesmo resultado no check, os mesmos testes escolhidos e os mesmos números da sonda que hoje.
- Um back-end criado pelo comando passa no `check` e no `test` em menos de 60 s numa máquina nova (o R6 do intent de templates), nos três sistemas.
- Nesse projeto, uma mudança dentro de um módulo roda só os testes desse módulo (e dos que dependem dele), medido como a #523 mediu o engine.
- Um agente que tenta pôr uma funcionalidade na camada errada é barrado pelo `check` e corrige sozinho na mesma run.
