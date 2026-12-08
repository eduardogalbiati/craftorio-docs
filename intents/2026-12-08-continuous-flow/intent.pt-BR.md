---
item: 2026-12-08-continuous-flow
issue: "eduardogalbiati/craftorio#464"
doc_stage: intent
status: draft
translation_of: intent.md
date: 2026-12-08
---

# Intent: fluxo contínuo — issues encadeadas ocupam os slots de execução, as entregas são exploradas

## Problema

O roadmap é uma sequência de etapas. Com três runs em paralelo, a fábrica só anda porque alguém fica olhando: toda vez que uma run termina, uma pessoa (hoje uma sessão do Claude de fora, num heartbeat) lê a fila, vê quais arquivos os candidatos mexem, escolhe a próxima issue, responde os gates de teste falho, retenta runs que falharam, faz push de novo quando a main andou e fecha issues que ficaram abertas. Ninguém abre o app para usar o que acabou de ser entregue, então bugs que um usuário veria em um minuto aparecem depois.

Três riscos crescem com o paralelismo:

- **Escolher com informação defasada.** O `## Expected files` de uma issue é uma previsão do dia em que ela foi cadastrada. Com encadeamento, issues esperam dias; um refactor no meio muda o código debaixo delas, e a escolha do slot usa caminhos antigos.
- **Duas runs no mesmo código.** Visto em 08/12: a #413 e a #412 mudaram o mesmo botão em direções opostas.
- **Entregas incompletas.** Uma run que faz merge com um bug que o usuário acha na hora não deveria contar como entregue.

## Resultado proposto

- **Um fluxo, não só etapas.** As issues ficam encadeadas pelas dependências (#381); um número fixo de slots de execução fica sempre ocupado; as issues entram nos slots quando ficam prontas e saem entregues. Uma nova aba **Fluxo** no roadmap, ao lado da sequencial, mostra isso como um Kanban de slots (#463), com um protótipo do Fable antes.
- **O PO decide cada slot livre** quando uma run termina, com um contexto pequeno e fixo: filtros determinísticos primeiro (links, arquivos em comum, previsões defasadas), o modelo só quando há escolha de verdade, com o motivo mostrado (#458).
- **Previsões atualizadas.** Antes de uma issue entrar num slot, os arquivos previstos são conferidos com o código de hoje via git (milissegundos, sem modelo): caminhos renomeados são reescritos, os defasados são atualizados de forma barata; a checagem de conflito usa os arquivos que as runs em andamento realmente mudaram; refactors rodam sozinhos nos seus módulos e, quando fazem merge, marcam como defasadas as previsões que estão esperando (#459).
- **Self-healing que o dono liga**, caso a caso: gates de teste falho, runs que falharam ou travaram, push recusado, issues que ficaram abertas. Estende o self-healing que o Oráculo já tem, que hoje nunca responde gates nem faz push (#460).
- **Um sandbox por projeto** roda o app, descartável e isolado, construído a partir de um commit (#461).
- **Toda entrega explorada.** Depois de uma run com merge (ou de um pacote de runs), um agente abre o app no sandbox e testa a feature; um bug encontrado é cadastrado, ligado à issue da run, e pega o próximo slot com urgência (#462).

## Para quem

Donos que deixam o Craftorio rodando sozinho (noites, vários projetos), e times que querem que "entregue" signifique "usado uma vez e funcionando".

## Como vamos saber

- Minutos de slot ocioso por dia, e runs iniciadas à mão, caem.
- Runs em paralelo mexendo nos mesmos arquivos: zero.
- Taxa de acerto das previsões (arquivos previstos vs mudados, #429) sobe com a atualização.
- Bugs achados depois da entrega pelo dono ou pelos usuários caem; achados pela exploração sobem.
- Tokens do PO por decisão de slot, poucos e registrados.

## Fora do escopo

Substituir o roadmap sequencial (as duas abas leem os mesmos itens); agendar entre projetos; workers em outras máquinas (escala horizontal).

## Perguntas em aberto

1. **Refactors no fluxo:** rodam sozinhos nos seus módulos (uma barreira) ou só entre pacotes de features e fixes?
2. **Quando explorar:** depois de toda run, a cada N runs ou por release, por padrão?
3. **Urgência:** um bug achado pela exploração passa na frente só dos itens esperando, ou também pausa uma run em andamento nos mesmos arquivos?
4. **Padrões do self-healing:** quais casos já vêm ligados, se algum?
5. **Definição do sandbox:** `.craftorio` primeiro, ou detectar Dockerfile/compose primeiro?
6. **Slots:** fixos pelo dono, ou dimensionados pela máquina (CPU, memória, tempo da suíte)?

Relacionados: #457 (iniciativa), #379, #423, #424, #382, #377, #152, #89.
