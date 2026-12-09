---
item: 2026-12-06-mockups-screen
source: plan.md (English)
---

# Plano: a tela de Mockups, com o mockup em primeiro lugar

Escrito à mão depois de as issues serem abertas (dono, 06/12/2026): cada passo é uma issue que já existe no GitHub, então aceitar este plano não abre nada. A tela de cada passo segue os seus frames em `assets/issues/mockups-redesign/`, linkados na issue em "Design frames" (#361).

## Ordem de trabalho

No roadmap do craftorio, ao lado das etapas K a P do editor (06/12/2026).

1. **O mockup em primeiro lugar, barra flutuante, modo foco, um próximo passo** (#343): frames Ca, Cb.
2. **O designer numa gaveta, com os momentos, a fila e as falhas** (#344): frames Cd, Ce, Cf.
3. **Uma instalação nova roda vários workflows ao mesmo tempo** (#356), para dar para fazer o mockup enquanto a spec é escrita.
4. **O UI kit dentro da tela, obrigatório para congelar** (#345; desde 09/12 obrigatório antes de qualquer mockup, #502): frames Ci, Cj.
5. **A barra flutuante segue o frame Ca** (#360).
6. **Congelar sem impor issues e vincular o mockup a uma tela da spec** (#346): frames Cg, Ch.
7. **Congelado no aceite do plano, depois só clonar** (#349): frame Ca.
8. **Fluxos de interação encadeando as telas do mockup** (#347): depois, fora do roadmap.
9. **O UI kit primeiro: gerado antes de qualquer mockup, com a geração visível** (#502), decisão D1 do dono em 09/12.
10. **Novo mockup começa por de onde ele vem (livre, documento do SDLC, texto importado), com o vínculo ao spec dos dois lados** (#504), decisão D4.

O conjunto de ícones do kit para todas as telas (#503, decisão D2) roda no refactor do frontend (#482), como último passo.

## Riscos

- Os passos de Mockups mexem juntos em `fronts/plan/views/mockups/`: vão uma etapa depois da outra.
- Uma tela pode seguir as tarefas e errar o frame (#343 → #360): desde a #361 o revisor de UI compara com os frames.

## Prova

A run de cada passo: os testes de unidade e E2E, a comparação do revisor de UI com os frames e o ensaio exploratório da demo.

## Progresso

Preenchido pelos workflows de Code & Build a cada passo: a run, o commit e o PR (no modo remoto) ou o merge local.

| Passo | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. O mockup em primeiro lugar, barra flutuante, modo foco, um próximo passo | feito | 20261206-163533-8eb1e370 | e0a3d91c, merge local na main | #343 |
| 2. O designer numa gaveta | feito |  | 72dbb0dd, merge local na main | #344 |
| 3. Vários workflows ao mesmo tempo numa instalação nova | feito |  | 43b55a1c, merge local na main | #356 |
| 4. O UI kit dentro da tela | feito |  | f00726fc, merge local na main | #345 |
| 5. A barra flutuante segue o frame Ca | feito |  | 9052b717, merge local na main | #360 |
| 6. Congelar sem impor issues e vincular a uma tela da spec | feito |  | b2f2339b, merge local na main | #346 |
| 7. Congelado no aceite do plano, depois só clonar | não iniciado |  |  | #349 |
| 8. Fluxos de interação | não iniciado |  |  | #347 |
| 9. O UI kit primeiro | não iniciado |  |  | #502 |
| 10. De onde vem um mockup novo, o vínculo ao spec | não iniciado |  |  | #504 |
