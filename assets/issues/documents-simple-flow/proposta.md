# Documentos: um fluxo só, da ideia ao Roadmap

Proposta de 10/12/2026 · protótipo em `mockup.html` · capturas em `out/` · números lidos no código, não medidos com pessoas.

## Causas, com a evidência
1. **Um ato, cinco nomes.** `docs.accept_intent` "Aceitar intenção", `docs.sign_off_spec` "Assinar spec", `docs.action_signoff` "Aprovar a spec", `docs.badge_spec_signoff` "Spec aguarda sign-off", `docs.go_to_spec` "Ir para a Spec".
2. **O botão principal não faz o que diz.** "Ir para a Spec" aceita a intenção (`docs-primary.js:23`); depois do merge é preciso outro clique, "Escrever a spec" (`noGateAction`, linha 154).
3. **Aprovar fica desligado por três motivos em fila**: decisões, mudanças a revisar, notas em aberto (`docs-primary.js:84-109`). Cada nota aplicada vira uma mudança para conferir ("Está bom · Desfazer · Pedir ajuste").
4. **Nenhuma nota diz o que fazer.** "Aplicar · Editar · Descartar" têm o mesmo peso (`docs-review.js:134-136`), embora o revisor já marque `major`/`minor` (`write-doc.yaml`).
5. **A nota assusta e não orienta.** "5,5 / 10 · Precisa de ajustes" em vermelho; não bloqueia nada nem diz o próximo passo (`docs-review.js:94`).
6. **Botões que competem na barra**: Pedir ao writer, Detalhes, Voltar à edição, Parar, Aplicar N notas, Ir para… (`shots/329`). "Voltar à edição" só abre a gaveta (`docs.js:712`); "Aplicar agora / Fila / Aplicar a fila" são três jeitos de pedir.
7. **Laço sem fim**: depois de mudar o texto aparece "Revisar de novo" ao lado de aprovar; revisar pode trazer notas novas.

## O fluxo novo (igual para Intenção, Spec e Plano)
| Estado | Botão principal | O que a tela diz |
|---|---|---|
| Escrevendo | nenhum | "O writer está escrevendo · ~2 min" |
| Sendo revisado | nenhum (começa sozinho) | "O revisor está lendo · ~30 s. Você já pode ler" |
| Notas para resolver | **Aplicar as N recomendadas** | "Faltam 4"; cada nota: Aplicar / Deixar como está |
| Pronto para aprovar | **Aprovar a intenção e escrever a spec** | a nota em uma linha |
| Aprovado | o próximo documento já está em "Escrevendo" | passo verde; dá para voltar e olhar |
| Revisão falhou | **Revisar de novo** | "O rascunho está inteiro"; quieto: seguir sem revisão |

- Topo: **Intenção · Spec · Plano · Roadmap**, com o estado de cada um; clicar num passo aprovado só mostra, nada se perde.
- Palavras: escrever, revisar, aplicar, deixar como está, aprovar, pedir uma mudança, pausar. Saem "sign-off", "fila", "veredito", "gate".
- Nota: "5,5 de 10 · precisa de ajustes: faltam duas coisas importantes. Ela não impede aprovar." Só importa num caso: abaixo de 7 com nota importante deixada como está, o Aprovar avisa em uma linha (aviso, não trava).
- Recomendada = nota `major` ou a opção recomendada de uma pergunta do writer. Nota opcional sem resposta fica como está, e a tela diz.
- Plano: "Aprovar o plano e criar 4 issues"; depois o passo Roadmap, "Colocar na etapa 3 do Roadmap". A issue da tela leva o mockup congelado da Spec.

**Números** (intenção com 3 notas e 1 pergunta, spec com 2 notas, plano sem notas): cliques até "Pronto para o Roadmap" 15 → 6 (+1 para a etapa); nomes do ato de aprovar 5 → 1; controles na hora das notas ~26 → 11, um só preenchido; rótulos de ação 36 → 10.

## O que virou cada botão
- **Muda de nome**: Aceitar / Assinar / Aprovar / Ir para… → *Aprovar … e escrever …* · Descartar → *Deixar como está* · Aplicar N notas e Aceitar todas as recomendações → *Aplicar as N recomendadas* · Pedir ao writer, Editar com o writer, Pedir ajuste → *Pedir uma mudança* · Tentar o merge de novo → *Tentar de novo*.
- **Fica**: Aplicar · Desfazer · Revisar de novo (quieto, na linha da nota) · Enviar (vira *Pedir*) · Anexar imagem · Outro (*Outra resposta*) · Abrir o Roadmap.
- **Vai para o ⋯**: Parar / Parar como falha (*Pausar este documento*) · Detalhes e língua das issues · Editar nota · Comparar versões · Uma por vez · Fonte em Markdown · Ver no original · opções do Novo item.
- **Sai**: Voltar à edição · Está bom / Revisar a próxima mudança / Marcar revisada · Aplicar agora / Fila / Aplicar a fila / Tirar da fila · Gravar N decisões / Próxima: D2 · Ocultar notas · a confirmação "Grava status…" · Escrever a spec / o plano e Criar as issues como passos separados (entram no Aprovar).
- Construção, Entregue e Manter saem do topo do editor e continuam no cartão do item e no Roadmap.

## O que muda no engine
Nada obrigatório: `write-doc.yaml` já revisa logo após o rascunho, já tem `accept`, `review_again`, `stop` e `severity`; aprovar com etapa "nenhuma" e colocar depois já existem (`docs:signoff-choose`, "Colocar no roadmap"). A mudança é na tela: encadear aprovar → escrever o próximo, marcar as mudanças como revisadas ao aprovar, enfileirar pedidos sozinha. Opcional: um motivo legível quando a revisão falha. Não verifiquei se `docs:accept` recusa mudanças não revisadas; conferir antes de implementar.

## Perguntas em aberto
1. **Aprovar já manda escrever o próximo documento?** Recomendo sim; "Aprovar sem escrever agora" fica no ⋯.
2. **Nota opcional sem resposta deixa aprovar?** Recomendo sim; só as importantes pedem resposta.
3. **Revisar de novo sozinho depois de aplicar notas?** Recomendo não; fica como link quieto, sem laço nem custo escondido.
4. **O novo item começa direto ou pela entrevista (hoje a recomendada)?** Recomendo direto: o que faltar vira pergunta na mesma lista; a entrevista fica em "Mais opções".
