---
item: 2026-12-06-horizontal-scaling
issue: "eduardogalbiati/craftorio#373"
doc_stage: intent
status: draft
translation_of: intent.md
date: 2026-12-06
---

# Intenção: escalabilidade horizontal de roadmaps e workers

## Problema

A fábrica do Craftorio é um engine numa máquina só. Essa máquina roda:

- todos os roadmaps de todos os projetos;
- todas as runs e todas as sessões de agente;
- todas as suítes de teste e todas as passadas de E2E.

Isso causa quatro problemas:

- **Uma máquina é o teto.** Quantas runs andam ao mesmo tempo (Configurações › Execução, perProject, workers de teste) depende da CPU e da memória de uma máquina. Uma suíte completa de ~19 mil testes numa run deixa todas as outras mais lentas.
- **Um roadmap por projeto põe em fila trabalhos sem relação.**
  - Na noite de 06/12/2026, a tela de Documentos e a de Mockups foram construídas juntas no único roadmap do craftorio.
  - A etapa L esperou umas 2 h pelo último item, enquanto itens prontos da outra tela ficavam parados atrás.
  - O dono teve de reordenar o roadmap inteiro ("Documentos primeiro, Mockups por último") para ter pelo menos uma tela pronta de manhã (#371).
- **Mais capacidade significa uma máquina maior, não mais máquinas.** Não há como somar um segundo computador e dar trabalho a ele.
- **Se a máquina para, a fábrica para.** As runs retomam depois de reiniciar o mesmo engine (recover.js), mas nenhuma outra máquina consegue assumi-las.

## Resultado proposto

- **Um master e workers.** Um coordenador (o master) guarda projetos, roadmaps, backlog, portões, os canais do app e o registro de custos. Ele delega trabalho a máquinas worker, como o controller do Jenkins entrega jobs aos seus agentes.
- **O roadmap como unidade de delegação.** Um projeto pode ter vários roadmaps (#371). Cada roadmap, ou cada run dele, pode rodar num worker diferente, e duas telas em dois roadmaps avançam lado a lado em duas máquinas.
- **Somar uma máquina dá mais vazão.** Registrar um worker aumenta a capacidade sem mudar projetos nem workflows. O ganho é medido em runs por dia e tempo de suíte.
- **Falhas mudam de lugar, não param.** Se um worker some, as runs dele retomam em outro worker a partir do último passo.
- **Um só lugar para decidir.** Portões humanos, aprovações, custos e limites continuam no app e no master, seja qual for a máquina que roda o trabalho.
- **Construir só o que é nosso.** Onde um engine pronto já faz bem a distribuição (filas, leases, retentativas, registro de workers), o Craftorio adota esse engine e mantém por cima os próprios workflows, agentes e portões.

## Usuários e sistemas afetados

- **O dono / pessoa de produto:** vê qual máquina roda o quê, adiciona ou remove workers e responde aos portões como hoje.
- **Engine:**
  - `packages/engine/domains/roadmap/`: vários roadmaps, agendamento entre workers;
  - `packages/engine/engine/run/`: runs que rodam longe do master;
  - retomada, contabilidade de custos e limites.
- **App:** as telas de Roadmap e de run (máquina por run, saúde dos workers) e Configurações › Execução (workers, limites globais).
- **Infraestrutura:** as máquinas worker (WSL, Linux, macOS, VMs na nuvem), a rede entre elas e o master, e os repositórios e artefatos de run em cada worker.

## Restrições

- **Limites globais.** O limite de runs, o uso do plano ou da API e os tetos de custo valem para a frota inteira, não por máquina.
- **Segurança primeiro.**
  - Os workers se autenticam no master.
  - Nenhum segredo fica em texto puro num worker.
  - Nada fica exposto à internet por padrão.
  - Repositórios privados continuam privados.
- **Os mesmos workflows.** O feature.yaml e os outros workflows rodam sem mudança em qualquer worker. O resultado de uma run (branch, evidências, registro) é o mesmo onde quer que ela rode.
- **Sem trabalho paralelo em conflito.** Itens que preveem os mesmos arquivos (Expected files, prévia de impacto) não começam juntos, entre roadmaps e entre máquinas.
- **Funciona com uma máquina.** Uma instalação de uma máquina só continua funcionando sem configurar worker nenhum.
- **Incremental.** A primeira fase é um worker extra rodando um roadmap, medido antes de qualquer coisa maior.

## Perguntas em aberto

1. **Construir ou adotar?**
   - Candidatos a avaliar na spec: o controller do Jenkins com agentes, Temporal, HashiCorp Nomad, Kubernetes Jobs ou Argo Workflows, runners self-hosted do Buildkite ou do GitHub, uma fila de jobs (BullMQ/Redis).
   - Critérios: encaixe num produto desktop-first, licença, peso operacional, workers Windows/WSL/macOS, retomar runs longas (horas), custo.
2. **Unidade de alocação:** um roadmap inteiro por worker, ou cada run em qualquer worker livre?
3. **Repositórios e artefatos:** um clone por worker ou um armazenamento compartilhado? Como branches, evidências e logs chegam ao GitHub e ao master?
4. **Credenciais dos agentes:** onde ficam (plano Claude ou chaves de API) e como o uso é contado entre máquinas?
5. **Workers na nuvem:** só as máquinas do dono no começo, ou também VMs na nuvem ligadas sob demanda?
6. **Como o app mostra:** uma visão da frota, a máquina de cada run, a saúde dos workers.

Relacionadas: #371 (vários roadmaps por projeto), #372 (desenho dos workers), #89 (estudo de isolamento de runs), #13 (épico de pós-demo).
