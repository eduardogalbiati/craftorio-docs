---
item: 2026-12-08-issue-trackers
issue: "eduardogalbiati/craftorio#474"
doc_stage: intent
status: draft
translation_of: intent.md
date: 2026-12-08
---

# Intent: integração com issue trackers — o card anda junto com a run

## Problema

O Craftorio pressupõe que a issue mora no GitHub ou no GitLab, e mesmo lá quase não mexe nela.

- **Times no Jira fazem a ponte à mão.** Na demo de 07/12 o time, que planeja no Jira, precisou conectar uma IA ao Jira para copiar os cards para issues do GitHub, para o Craftorio trabalhar nelas, e comentar lá. No fim o card do Jira nunca foi atualizado: quem acompanha o trabalho no Jira não viu nada andar.
- **Mesmo no GitHub, fechar é sorte.** No fluxo local a issue só fecha se um agente escrever `Closes #n` num commit. Em 08/12 a #252 e a #353 chegaram à `main` e ficaram abertas.
- **A run é invisível no tracker.** Começou, abriu PR, está esperando uma pessoa, falhou: nada disso chega ao card.
- **As conexões estão espalhadas.** Os orquestradores são instalados no Setup, GitHub e GitLab vêm do remote e das CLIs, e nada mais pode ser conectado.

## Resultado proposto

- **Uma tela de Conectores** nas Configurações: os orquestradores que o Setup instala (Claude e outros), GitHub e GitLab (já configurados quando o remote do projeto é um deles) e os issue trackers.
- **O card anda junto com a run.** Um atualizador determinístico reage aos eventos da run (começou, PR aberto, esperando num gate, entregue, falhou), muda o status no tracker e deixa comentários, cada um podendo ser ligado ou desligado, sem chamada de modelo.
- **Conectores de Jira e Linear**: board e URL, para qual status cada evento move o card, quais comentários deixar (por exemplo, não comentar gates humanos), o "aguardando review" do modelo por PR, um botão Sincronizar que pega PRs mesclados fora do Craftorio, e cards que podem iniciar uma run direto, com segurança.
- **Uma IA na tela** que lê o board, as colunas e o histórico, sugere o mapeamento, preenche o formulário e tira dúvidas. O mesmo padrão deve chegar a toda tela de configuração.
- **Entregue por fases**, para destravar o básico primeiro: 0 o engine garante o fechamento; 1 a tela e o atualizador no GitHub/GitLab; 2 Jira; 3 Linear e um fallback por MCP; 4 o assistente.

## Para quem

Times cujo planejamento mora fora do GitHub (Jira, Linear), e todo dono que acompanha o trabalho pelo tracker e não pelo Craftorio.

## Como vamos saber

- Issues abertas depois da entrega: zero.
- Um time no Jira roda o Craftorio sem copiar cards para o GitHub e vê os cards andarem.
- Tempo para configurar um tracker, com e sem o assistente.

## Fora do escopo

Substituir as automações do próprio tracker; sincronizar todos os campos nos dois sentidos; trackers além de Jira e Linear, fora o fallback por MCP.

## Perguntas em aberto

1. **Entrada:** um card do Jira também vira issue no GitHub (para os links do host de código), ou fica só no Jira?
2. **Status no GitHub:** labels, colunas do Projects, ou os dois?
3. **Comentários:** um modelo para todos os eventos, ou um por evento?
4. **Assistente em todo lugar:** quais telas de configuração adotam em seguida?

Relacionados: #474 (épico), #118 (issues de fora chegam às runs como spec), #425 (limpeza do histórico).
