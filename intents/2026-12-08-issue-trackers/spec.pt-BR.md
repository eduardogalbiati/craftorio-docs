---
item: 2026-12-08-issue-trackers
issue: "eduardogalbiati/craftorio#474"
doc_stage: spec
status: draft
translation_of: spec.md
date: 2026-12-08
---

# Spec: integração com issue trackers, por fases

## Fase 0 — o fechamento garantido (#467)

- Quando a branch da run é juntada na base local, o engine confere se algum commit fecha cada issue da run; se não, acrescenta `Closes #<n>` ao último commit (depois da limpeza do histórico, sem commit vazio).
- No fluxo com PR o engine garante `Closes #<n>` na descrição do PR.
- Depois do push, cada issue que deveria ter fechado e continua aberta é fechada com um comentário citando o commit (GitHub e GitLab).

## Fase 1 — Primeiro eventos e triggers, depois Conectores (#479, #468, #469)

**Decisão (dono, 08/12): arquitetura primeiro.** A run emite eventos (run, etapa/agente começou, terminou, travou; gates; PR; push; release; fábrica ligou/desligou) e uma tela de **Triggers** guarda regras "quando <evento, filtros> então <ações>", gravadas no `.craftorio/project.yaml` ao lado dos triggers de entrada de hoje (#479). Atualizar um tracker, atualizar a documentação, notificar, chamar um webhook ou iniciar outro workflow são **ações**; um evento pode alimentar várias regras (por exemplo, "run entregue" move o card do Jira e atualiza a documentação). O atualizador do tracker abaixo é o primeiro conjunto de ações.

**Configurações › Conectores.** Um cartão por conector, agrupados: Orquestradores (Claude, Codex, …), Hosts de código (GitHub, GitLab), Issue trackers (Jira, Linear, …). Cada cartão: status (conectado / não autenticado / não instalado), para que é usado, Conectar · Configurar · Desconectar. Um projeto cujo remote é GitHub ou GitLab mostra esse conector conectado, sem nenhum passo. Os passos de instalação e login do Setup reusam os mesmos cartões. Tokens guardados como segredos.

**Eventos da run → ações no tracker.** Um atualizador determinístico, sem chamada de modelo:

| Evento da run | Ação padrão (cada uma pode ser desligada) |
|---|---|
| Run começou | status "em desenvolvimento" (GitHub: label; GitLab: label/lista do board); comentário com o link da run |
| PR aberto | status "aguardando review"; comentário com o link do PR |
| Esperando num gate humano | comentário (desligado por padrão) |
| Entregue (PR mesclado, ou merge local e push) | status "concluído"/fechar; comentário com os commits |
| Falhou de vez | status volta para "a fazer"; comentário com o motivo |

Uma chamada ao tracker que falha é registrada e tentada de novo, e nunca derruba a run.

## Fase 2 — Jira (#470, #471)

- **Conectar:** URL do site, e-mail e token de API; projeto e board escolhidos a partir da API; Testar conexão.
- **Mapeamento:** os status reais do board listados; cada evento da run ligado a uma transição; eventos sem mapeamento não mudam nada.
- **Comentários:** por evento, liga/desliga e um modelo curto.
- **Modelo por PR:** a entrega é o merge do PR; o card espera no status mapeado como "aguardando review" até lá.
- **Sincronizar:** um botão que compara PRs mesclados/fechados com os cards e aplica as transições que faltam, listando o que mudou.
- **Entrada:** o backlog lista os cards do board (filtro por status/JQL); um card pode iniciar uma run; o texto dele só chega aos agentes como spec da #118.

## Fase 3 — Linear e outros (#472)

Linear com o mesmo contrato (time, estados do workflow, comentários, modelo por PR, Sincronizar, entrada). Trackers sem adaptador: um fallback opcional, conduzido por modelo, pelo servidor MCP do tracker, com o custo mostrado.

## Fase 4 — o assistente de configuração (#473)

"Sugerir para mim" num tracker conectado lê os status, as movimentações recentes dos cards e o fluxo de PR, e preenche o mapeamento e as opções de comentário, cada um com um motivo; nada é salvo até ser aceito. Uma caixa de perguntas responde no contexto. Feito como peça reutilizável por outras telas de configuração.

## Mockups a fazer antes de construir

A tela de Conectores (cartões e o painel de configuração de um tracker com a tabela de mapeamento), e o resultado do Sincronizar.
