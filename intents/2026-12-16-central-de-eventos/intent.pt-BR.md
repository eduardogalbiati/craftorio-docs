---
item: 2026-12-16-central-de-eventos
stage: intent
status: accepted
date: 2026-12-16
source: intent.md
approver: Eduardo Galbiati
---

# Intenção: Central de eventos e supervisão do Oráculo em modo Shadow

## Problema

A fábrica pode parar sem que o dono saiba quando ou por quê, a menos que alguém esteja vigiando. O Oráculo não consegue ajudar: ele só recebe eventos que pertencem a uma execução.

Dois casos de 2026-12-16 mostram a lacuna:

- **Antes de existir uma execução (#951)**: por volta das 07:30, os itens #904 e #905 do Roadmap falharam durante o refinamento. O Oráculo não disse nada, e quem percebeu foi um agente de fora do produto.
- **Dentro de uma execução (#967)**: a revisão devolveu o trabalho três vezes pelo mesmo teste que faltava, e que dependia de dados reais da #912 e da #913. A execução terminou com falha.

Na execução da #967, cerca de US$ 1,23 do total de US$ 3,43 foi gasto depois da primeira devolução. Hoje uma devolução da revisão não acorda o Oráculo, então ninguém sabe se o conselho dele teria ajudado.

As falhas de importação de projetos têm o mesmo limite. Uma falha ao clonar ou ao instalar dependências fica na configuração inicial daquele projeto e nunca chega ao Oráculo.

## Resultado proposto

O dono consegue ver quando e por que a fábrica parou, e comparar o que o Oráculo teria recomendado com o que aconteceu de verdade.

**Ordem de entrega**

1. **Erros do Roadmap**: falhas de refinamento e itens que não conseguem começar, como a #951 define.
2. **Primeira devolução da revisão**: a primeira de cada execução real, analisada uma vez.
3. **Importação de projetos, em etapa posterior**: falhas ao clonar e ao instalar dependências usam a mesma central.

**O que o dono pode conferir**

- **Toda parada tem um registro**: horário, projeto, causa e evidências, mesmo quando não existe execução.
- **Esperas normais ficam em silêncio**: esperas por vaga, memória, arquivos compartilhados ou orçamento entram no histórico sem alerta e sem chamar um modelo.
- **O parecer vem antes**: o parecer Shadow do Oráculo é salvo antes de o desfecho ser conhecido. Um parecer atrasado não conta como comparação.
- **A comparação vem depois**: na devolução da revisão, o parecer só aparece ao lado do resultado real.
- **O app registra o resultado**: ele compara os dois, e o dono pode corrigir ou marcar o caso como inconclusivo.
- **Concordância não prova acerto**: a comparação mostra "concordou" separado de "estava certo".

Depois de 20 comparações com resultado real, o dono avalia os conselhos do Oráculo. Casos inconclusivos não contam. Chegar a 20 não dá nenhuma permissão nova ao Oráculo.

**Premissa:** nos erros do Roadmap, o conselho que a #951 mostra na hora é também o parecer comparado depois. Assim há uma só análise paga por erro.

## Usuários e sistemas afetados

- **O dono**: deixa de depender de alguém vigiando e corrige as comparações quando precisar.
- **O Oráculo**: recebe eventos com ou sem execução e registra pareceres.
- **Roadmap**: mostra no item o erro, a causa e o próximo passo, como a #951 define.
- **Painel do Oráculo**: mostra as paradas, o histórico silencioso e as comparações.
- **Refinamento de issues e início dos itens do Roadmap**: informam suas falhas à central.
- **Revisão de código nas execuções**: informa a primeira devolução; a execução segue como hoje.
- **Importação de projetos**: ligada na etapa posterior.

## Restrições

**O parecer Shadow só observa**

- Ele nunca age, bloqueia uma execução, responde a uma pergunta ou altera a fila.
- Ele nunca atrasa o evento de que trata. A execução ou o Roadmap não espera por ele.

**Registros**

- A detecção usa regras fixas, sem um modelo decidindo o que é evento.
- Os registros de cada projeto ficam separados dos demais.
- As evidências não contêm tokens, senhas nem outros segredos.
- Com o Oráculo indisponível ou sem orçamento, o evento é registrado mesmo assim, com o motivo de não haver parecer.

**Sem avisos nem custos duplicados**

- Um erro repetido continua sendo um só registro, com contagem e uma análise, como a #951 define.
- Enquanto a correção automática da #956 está em andamento, o Oráculo não faz uma segunda chamada paga.
- Os avisos da #951 continuam. A central não acrescenta itens ao sino de notificações nem cria uma tela nova.
- Execuções simuladas não chamam nenhum modelo real.

**Limites com outros trabalhos**

- As decisões do dono na #951 ficam como estão.
- Vigiar o próprio motor e agir durante o dia pertencem a `2026-12-11-oracle-day-watch`.
- Dar mais autonomia ao Oráculo pertence à #731.

## Perguntas em aberto

**D1. Os erros do Roadmap contam para as 20 comparações, se o dono vê o conselho antes de decidir?**

**Recomendado:** Sim, com os resultados mostrados separadamente para erros do Roadmap e devoluções da revisão. Ver o conselho pode influenciar a escolha do dono, então os dois grupos não devem ser misturados.

- Alternativas: contar só as devoluções da revisão; exigir 20 comparações de cada fonte
**Escolhido:** contar só as devoluções da revisão

**D2. Por quanto tempo o histórico fica guardado?**

**Recomendado:** As esperas normais seguem o prazo de retenção já definido para as notificações. Falhas, pareceres e comparações ficam pelo menos até a avaliação, para nenhuma evidência se perder antes dela.

- Alternativas: guardar tudo sem limite; usar o prazo das notificações para tudo
**Escolhido:** As esperas normais seguem o prazo de retenção já definido para as notificações. Falhas, pareceres e comparações ficam pelo menos até a avaliação, para nenhuma evidência se perder antes dela
