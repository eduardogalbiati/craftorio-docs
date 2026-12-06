---
item: 2026-12-06-documents-screens
source: plan.md (English)
---

# Plano: as telas de Documentos, da lista ao editor

Escrito à mão depois de as issues serem abertas (dono, 06/12/2026): cada passo é uma issue que já existe no GitHub, então aceitar este plano não abre nada. A lista (#319) foi entregue antes deste plano. A tela de cada passo segue os seus frames em `assets/issues/editor-redesign/`, linkados na issue em "Design frames" (#361).

## Ordem de trabalho

No roadmap do craftorio, etapas J a R (06/12/2026); uma etapa por vez, porque os passos do editor mexem nos mesmos arquivos.

1. **Layout por seções e barra do próximo passo** (#325): frames C2, C3, C6.
2. **Mudanças uma por vez** (#326): frame C1.
3. **Cartões de decisão, gravados numa só passada do writer** (#327): frame C2.
4. **Aceite do plano: prévia das issues, épico e roadmap** (#331): frame C5b.
5. **Gaveta do writer com a fila, e os momentos da run** (#328): frames C3, C3b, C4a–C4f.
6. **As etapas do editor com os nomes da lista** (#352).
7. **Veredito do revisor e notas presas às seções** (#329): frame C5a.
8. **A revisão de mudança segue o frame C1** (#362).
9. **Entrevista opcional do intent** (#333): frames C7a–C7c.
10. **Idioma do documento como preferência** (#332): frames C6, C6b.
11. **O aceite do plano valida os mockups e diz o que vem a seguir** (#350): frame C5b.
12. **Mockups a partir da spec** (#334): frames C8a–C8c.
13. **Histórico como linha do tempo e comparação do documento inteiro** (#330): depois, fora do roadmap.

## Riscos

- Os passos do editor mexem juntos em `fronts/plan/views/docs/`: runs em paralelo conflitam, então vão uma etapa depois da outra.
- Uma tela pode seguir as tarefas e errar o frame (#343, #326): desde a #361 o revisor de UI compara com os frames.

## Prova

A run de cada passo: os testes de unidade e E2E, a comparação do revisor de UI com os frames e o ensaio exploratório da demo (`workspace/ensaio-exploratorio.md`).

## Progresso

Preenchido pelos workflows de Code & Build a cada passo: a run, o commit e o PR (no modo remoto) ou o merge local.

| Passo | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. Layout por seções e barra do próximo passo | feito | 20261206-150615-98e0e3ab | 79d85af6, merge local na main | #325 |
| 2. Mudanças uma por vez | feito | 20261206-163532-55c56afe | 6fd7ed3b, merge local na main | #326 |
| 3. Cartões de decisão, gravados numa só passada do writer | não iniciado |  |  | #327 |
| 4. Aceite do plano: prévia das issues, épico e roadmap | não iniciado |  |  | #331 |
| 5. Gaveta do writer com a fila, e os momentos da run | não iniciado |  |  | #328 |
| 6. As etapas do editor com os nomes da lista | não iniciado |  |  | #352 |
| 7. Veredito do revisor e notas presas às seções | não iniciado |  |  | #329 |
| 8. A revisão de mudança segue o frame C1 | não iniciado |  |  | #362 |
| 9. Entrevista opcional do intent | não iniciado |  |  | #333 |
| 10. Idioma do documento como preferência | não iniciado |  |  | #332 |
| 11. O aceite do plano valida os mockups | não iniciado |  |  | #350 |
| 12. Mockups a partir da spec | não iniciado |  |  | #334 |
| 13. Histórico como linha do tempo e comparação do documento inteiro | não iniciado |  |  | #330 |
