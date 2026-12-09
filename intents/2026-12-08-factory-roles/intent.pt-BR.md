---
item: 2026-12-08-factory-roles
issue: null
doc_stage: intent
status: draft             # aguardando a aceitação do product owner
author: Claude (sessão do Code), a partir das perguntas do dono em 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
source: intent.md (English)
---

# Quem decide o quê na fábrica: Oracle, Product Owner, Supervisor, o engine e o daemon da máquina

## Por quê

Durante uma semana, a fábrica rodou com uma sessão de assistente operando à mão. A cada dez minutos ela respondia gates, refazia runs, enviava branches, fechava issues, preenchia slots e vigiava o engine. No caminho, o dono tomou muitas decisões com ela ("um épico fica fora do roadmap até eu agendar", "um gate de falha de teste é respondido com continuar, e depois a main é corrigida", "celular só quando travar"). Essas decisões vivem nas notas e na memória daquela sessão, não no Craftorio. Um levantamento de 2026-12-08 encontrou 22 regras assim fora do produto: 6 não existem e 16 existem só em parte.

O Craftorio já tem três agentes que poderiam ser donos delas: o **Oracle** (o agente principal com quem o dono conversa), o **Product Owner** (o planejador do Backlog) e o **Supervisor** (a recuperação de uma run). Hoje as fronteiras entre eles são confusas, e nenhum age sozinho entre as visitas do dono. Este intent define as fronteiras, transforma as decisões do dono em dados que todos leem e planeja como conferir que eles decidem como o operador decidiu. Também precisa funcionar para quem roda o Craftorio no próprio computador, em Windows, Linux ou macOS, com ou sem WSL.

## Papéis

| Papel | Responde por | Decide sozinho | Leva ao Oracle |
|---|---|---|---|
| **Oracle** | a fábrica inteira e a política do dono | o que a política cobre; acionar o PO ou o Supervisor; avisar o dono (celular) só quando a fábrica travar | o que nenhuma regra cobre vai para o dono |
| **Product Owner** | o que roda e quando: backlog, dependências, prioridade, preencher slots, replanejar de tempos em tempos | ordem e despacho dentro da política | agendar um épico que o dono deixou fora; bug que fura a fila; conflito de prioridade |
| **Supervisor** | como cada run anda: falhas, gates, runs paradas, retomar ou refazer | recuperar a run; responder gate de falha de teste com continuar | workflow errado para a issue; bug do próprio Craftorio; algo que mude o roadmap |
| **Engine** (sem IA) | a parte mecânica de uma run: enviar a branch de destino, fechar as issues, publicar o status | tudo, de forma determinística | quando falhar, avisa o Oracle |
| **Daemon da máquina** (sem IA) | a máquina: a saúde do engine, reinícios, atualizações, memória, e o relato ao administrador do sistema | tudo, de forma determinística, pela política | relata cada incidente ao administrador e ao Oracle |

- O PO e o Supervisor podem acionar o Oracle, do mesmo jeito que o Oracle aciona os dois (`request_agent`). O Oracle continua sem mudar nada sozinho: encaminha cada mudança ao dono dela.
- **Bug do projeto ou bug do Craftorio.** Um bug do projeto em que a fábrica trabalha (um projeto importado, ou o Craftorio quando trabalha em si mesmo) que trava o roadmap fura a fila; os demais vão para o épico deles, fora do roadmap. Essa decisão é do PO. Um bug do Craftorio encontrado enquanto ele trabalha no projeto de alguém não é desse projeto: vira uma issue para o Craftorio (ou um aviso a quem o mantém), e o projeto segue com um contorno. Essa decisão é do Supervisor, junto com o Oracle.

## A política do dono como dados

As regras viram um arquivo de política no workspace, que os três agentes leem, em vez de viverem na memória de um assistente. Cada regra tem um id, o papel que a aplica, o gatilho, a ação e se precisa do dono. Exemplos:

- `epic.unscheduled`: um épico fica fora do roadmap até o dono agendar (PO).
- `gate.test_failure`: responder com continuar, depois abrir a correção da main (Supervisor).
- `notify.phone`: só quando travar sem saída (Oracle).

O dono edita a política numa tela; os agentes citam o id da regra em cada decisão que registram.

## Mapa das regras (levantamento de 2026-12-08)

| Regra | Papel dono | Hoje | Issue existente |
|---|---|---|---|
| E1 Vigiar o engine e reiniciar quando ele não responde | Daemon da máquina | à mão | nenhuma |
| E2 Autocorreção: gate de falha de teste → continuar; run parada → parar e retomar; run que falhou → refazer ou retomar; issue que ficou aberta → fechar | Supervisor (gates, runs) + Engine (fechar) | em parte: o modo noturno só refaz | #460 |
| E3 Preencher slots livres com itens prontos das próximas etapas | PO | em parte: uma etapa por vez | #379, #458 |
| E4 Reiniciar um roadmap parado enquanto houver trabalho | PO | à mão | — |
| E5 O engine se atualiza quando a main recebe correções | Daemon da máquina | à mão (o engine rodava código de 06/12) | nenhuma |
| E6 Ler os links nativos "bloqueada por" do GitHub | PO | em parte: só a seção `## Depends on` | nenhuma |
| E7 Celular só quando travar | Oracle | à mão | #479 (em parte) |
| E8 Etapa que espera um evento para começar | PO | à mão | — |
| E9 Concorrência segue a memória (baixar depois de falta de memória) | Daemon da máquina | à mão | — |
| E10 Vigiar o limite semanal da conta | Oracle | à mão | — |
| P1 Toda issue recebe etiquetas de complexidade, impacto e área | PO | em parte | — |
| P2 Etapas de 2 a 3 itens | PO | em parte | — |
| P3 Épico de destino por tema; fora do roadmap até agendar | PO (pergunta ao Oracle) | só na memória | nenhuma |
| P4 Bug que trava o roadmap fura a fila | PO | em parte | #462 |
| P5 E2E noturno vermelho na main → a correção vai primeiro; release só com verde | PO | à mão | — |
| W1 Refactor que move testes | Workflow | travou a #174 | #495 |
| W2 Run com base fora da main envia a base e fecha as issues | Engine | à mão | nenhuma |
| W3 Depois de corrigir um comportamento, procurar o antigo nos features e testes | Workflow | à mão | — |
| T1 Mostrar qual conta a run usou | Tela | não existe | #494 |
| T2 Relatório da manhã de uma noite de trabalho | Oracle | em parte | #449 |
| T3 Runs fora do roadmap acompanhadas à mão | PO | à mão | — |
| S1 O status público gerado pelo engine, não por um script com cron | Engine | script externo | #476 |

Os detalhes de cada regra, com os arquivos que têm o suporte parcial, estão no levantamento (guardado fora deste repositório).

## Conferir que eles decidem como o operador

1. **Uma biblioteca de casos desta semana.** Cada decisão do operador vira um caso: o estado que ele viu (eventos da run, roadmap, gates), o que decidiu e por quê. Exemplos: o gate da #174 (um workflow que não pode mover testes), os gates da release 1.10.0, gates de falha de teste, preencher um slot, fechar uma issue à mão. Cada caso é reproduzido contra os agentes; o resultado é a mesma decisão, uma diferente, ou "pergunta ao dono".
2. **Modo sombra.** Durante um período, os agentes decidem em paralelo com o operador, mas não agem; cada decisão vai para um registro com a regra que cita. Uma comparação diária lista as concordâncias e as diferenças por tipo de decisão.
3. **Promoção por tipo de decisão.** Um tipo (responder gate de falha de teste, refazer run que falhou, preencher slot…) passa de sombra a ativo depois de concordâncias suficientes e nenhuma diferença danosa. O dono vê a comparação e promove; o registro de decisões continua ligado.

## O daemon da máquina (ideia do dono, 2026-12-08)

A vigilância do engine não deve morar no engine, nem no app desktop, que pode estar fechado. Ela vira **uma aplicação pequena e própria, um daemon que roda sempre em cada máquina** que tem um engine:

- **Vigia** o engine da sua máquina: se responde, se as runs andam, como estão memória, disco e o limite da conta.
- **Age** na parte mecânica, pela política: reinicia um engine travado (e o WSL, quando o engine mora nele), baixa a concorrência depois de falta de memória, atualiza o engine entre runs e nunca no meio de uma, e volta a versão se a nova não subir.
- **Relata a um administrador do sistema:** a saúde da máquina, cada incidente e o que fez a respeito, num canal que o administrador acompanha (uma tela no app, o celular, um e-mail ou um webhook). O administrador pode ser o dono num computador só, ou alguém cuidando de várias máquinas de um time.
- **Várias máquinas:** com workers em outras máquinas (2026-12-06-horizontal-scaling), cada máquina roda o seu daemon, e o administrador vê todas num lugar só. O Oracle lê os relatos dos daemons, mas o daemon não depende do Oracle nem de IA: continua funcionando quando o engine ou a conta caem.

## Rodar em outros computadores

- **Nada de WSL nem de shell no produto.** O vigia de hoje é `wsl --shutdown` mais uma tarefa agendada do Windows, e os ajudantes são scripts bash. No produto, o daemon é Node e se instala como serviço do próprio sistema: uma unidade de usuário do systemd no Linux, um agente do launchd no macOS, um serviço ou tarefa agendada no Windows. Reiniciar o WSL é um adaptador entre outros.
- **O app desktop** mostra o estado do daemon e pode instalar ou consertar, mas a fábrica não precisa do app aberto.
- **Política e registro de decisões** ficam na pasta do workspace, então vão junto com ela e são iguais em qualquer sistema.
- **Notificações** passam pelos canais do próprio Craftorio (notificação do desktop, os gates do celular, o canal do administrador), não por uma ferramenta do sistema.

## Fora do escopo

O despacho em fluxo contínuo em si (#464, #458), o relatório da manhã em si (#449), as telas de contas (#494) e os tipos de workflow de refactor (#495) têm suas próprias issues; este intent só diz qual papel é dono deles.

## Perguntas em aberto

- Quantas concordâncias promovem um tipo de decisão, e quem pode promover: só o dono, ou o Oracle por uma regra da política?
- A política é um arquivo por workspace ou um por projeto? (Um projeto importado pode querer regras diferentes.)
- Quando o PO e o Supervisor discordam (uma correção que fura a fila contra uma run que quer refazer), o Oracle decide ou pergunta ao dono?
