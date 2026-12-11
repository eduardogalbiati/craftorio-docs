# O que as telas prometem e o motor ainda não faz

Parte da intent `intent.pt-BR.md`. Lido contra `eduardogalbiati/craftorio` em `746fa6953` (2026-12-10 23:47); os caminhos são a partir da raiz do repositório, as linhas naquele commit. A primeira versão foi lida em `f7fd61ff5`; desde então fecharam #579, #584, #571, #573, #581 e #596, e cada linha que elas tocam foi conferida no código, não só na issue. "Issue" é a issue que cobre a lacuna (**fechada** quando o código já faz); **nenhuma** quer dizer que não se achou issue (as issues listadas no fim foram lidas com `gh issue view`, e as abertas foram buscadas por palavra). "Até lá" é o que a tela mostra enquanto a lacuna está aberta, para nunca prometer o que não acontece.

Regra de todo "até lá": uma tela mostra uma escolha só se o motor faz o que ela diz, ou se diz claramente que ainda não faz. A coluna "até lá" é proposta deste documento, salvo 3.4 e 3.5 (a ordem do estudo do menu, `~/menu-study/ordem.md`) e as linhas que seguem a regra do épico #594 (dono, 2026-12-10): **o back end vem primeiro e funciona sem tela** (pelo seu canal, pela linha de comando, nos repositórios de teste da importação); as telas vêm depois, cada uma com o seu mockup aprovado, e só se ligam a ele.

## 1. Ler o projeto (os fatos de `rules.pt-BR.md` e de `regras.json` v2)

| # | A tela promete | Hoje | Issue | Até lá |
|---|---|---|---|---|
| 1.1 | Uma branch de teste (`develop` ou qualquer nome) é reconhecida pelo que faz, e é a base do trabalho | **feito**: `branchRoles` lê os merges de toda branch, `packages/engine/domains/releases/branch-roles.js` l. 195-224 (mais de duas branches fixas: pergunta, l. 219-221); a base vira o padrão das execuções, `project-run-defaults.js` l. 306-315 | #581 **fechada** | como desenhado; com três branches fixas a pessoa escolhe (1.15) |
| 1.2 | Squash merges são pull requests; um time nunca é lido como sozinho | **feito**: `squashesOf` e `landingOf`, `packages/engine/service/areas/workflow-interview.js` l. 134-166 (na dúvida, pergunta, l. 152) | #581 **fechada** | como desenhado |
| 1.3 | Robôs não contam como pessoas; uma pessoa com dois nomes conta uma vez | **feito**: `ROBOT`, mesmo arquivo l. 108-109; `peopleOf` l. 91 | #581 **fechada** | como desenhado |
| 1.4 | "Vai direto para os clientes" é reconhecido por qualquer deploy, com o arquivo como razão | **feito**: `PUBLISH_LINES`, `packages/engine/domains/releases/release-analysis.js` l. 56-68 (pacote, imagem, cópia para um servidor, etapa de deploy, ambiente de produção) | #581 **fechada** | como desenhado |
| 1.5 | A branch de teste atualiza um ambiente de teste (`testeAr`) | `deployBranches` lista as branches de onde o CI faz deploy (`release-analysis.js` l. 149-165), usado só para achar a produção (`branch-roles.js` l. 151-155); nada diz "ambiente de teste" | **nenhuma** (#599 lê o CI em segundo plano, sem este fato) | a opção "Sim, atualiza a partir da `{teste}`" aparece, nunca pré-marcada |
| 1.6 | "Poucos testes" (menos de 10 arquivos de teste) | `hasTestFiles`, `packages/engine/engine/test-paths.js` l. 79, só sim ou não | #578, #575 | "tem testes" só com um número; sem leitura, valem as regras de "sem testes" |
| 1.7 | O comando de teste de cada parte do projeto | `detectTestCommand`, `packages/engine/engine/suite-step.js` l. 148, o primeiro da raiz | #575 | "Foi isto que entendi" diz qual parte ficou sem comando |
| 1.8 | A linguagem do projeto, não JavaScript por padrão; páginas feitas no servidor são telas | enum `language`, `workflows/feature.yaml` l. 235-240; `UI_FILE`, `packages/shared/ui-files.js` l. 15 | #577, #576 | diz a linguagem lida; uma desconhecida é dita como desconhecida |
| 1.9 | A branch principal e a plataforma do próprio projeto em todo lugar | **feito**: `projectBaseBranch` e a plataforma pelo `origin`, `packages/engine/domains/project/project-inputs.js` l. 68-91; sem branch conhecida, a pessoa é avisada | #579 **fechada** | como desenhado |
| 1.10 | Um projeto no Bitbucket (ou outro servidor): o CI dele, um time nele | `ciKindOf`, `packages/engine/engine/ci-triggers.js` l. 205, só GitHub e GitLab | **nenhuma** | a regra de `regras.json`: sozinho, cartões de time escondidos, com a razão |
| 1.11 | Permissão de push, também para uma pasta; "Fork" só sem ela | `readPush` é pulado numa pasta, `packages/engine/service/areas/project-onboarding.js` l. 574 e 876; um remoto `upstream` agora é fork, `workflow-interview.js` l. 150 | #581 **fechada** para `upstream`; **nenhuma** para a pasta | sem saber a permissão, Fork não é oferecido; a razão diz que não deu para ler |
| 1.12 | Pastas sensíveis achadas pelo nome (pagamentos, login, migrações, infraestrutura) | não é lido | #599 (a leitura); parar é a 2.4 | "Onde a IA não mexe" não aparece; "Tudo certo?" diz que nada foi achado |
| 1.13 | README, CONTRIBUTING, `.md` úteis, instruções para IA, lidos e nunca obedecidos | só `CLAUDE.md` / `AGENTS.md`, compostos nas execuções: `packages/engine/engine/project-instructions.js` l. 20 | #582 | sem a linha "para que serve"; só se `AGENTS.md` / `CLAUDE.md` existem |
| 1.14 | CODEOWNERS, Docker, `.env`, onde ficam as tarefas | não é lido | #582 (CODEOWNERS); **nenhuma** para o resto | não aparece |
| 1.15 | Mais de duas branches fixas: a pessoa diz qual é qual | a lista existe (`branch-roles.js` l. 219-221); os dois papéis não são configurações do projeto | #588 (as duas branches como configuração), #607 (troca no lugar) | 2.16 |
| 1.16 | Uma prévia por pull request (`previa`) | `vercel.json`, `netlify.toml`, `render.yaml` e deploys em `pull_request` não são lidos | **nenhuma** | "Sim, um para cada pull request" aparece, nunca pré-marcada |
| 1.17 | Branches `release/` no histórico (Git Flow) | não é lido como fato (`branch-roles.js` as lê como branches de tarefa) | **nenhuma** | "Como a `{teste}` chega à `{main}`" recomenda "Direto" (2.17) |
| 1.18 | Um deploy da branch principal é separado de como as versões são cortadas | `detectedFlow` devolve um valor só, e um deploy na `main` vence a agenda e as tags: `release-analysis.js` l. 261-264 | #605 (medido: "Quando vocês publicam?" 100 certas antes da #581, 74 depois) | "Quando vocês publicam?" não vem pré-marcada quando o CI faz deploy da `main` e há tags |
| 1.19 | Um projeto que não está no ar (biblioteca, pacote, app de loja) é reconhecido | não é lido | #595, #607 (a pergunta); **nenhuma** para a leitura | a pessoa diz ("Como as pessoas recebem uma versão nova?" é oferecida num link) |

## 2. No que as respostas viram

| # | A tela promete | Hoje | Issue | Até lá |
|---|---|---|---|---|
| 2.1 | "Quando fica pronta" (push ou não), uma escolha para o projeto | **feito**: `push_after_merge` padrão `"no"`, `workflows/feature.yaml` l. 265-275, lido por todo workflow que faz push (`packages/shared/run-inputs.js` l. 51 `PROJECT_WIDE`); o fim diz que ficou local (`packages/engine/domains/workspace/notifications.js` l. 93-102) | #573 **fechada** | como desenhado; a recomendação pela branch onde a mudança cai é a 2.18 |
| 2.2 | Sem testes: a IA pergunta antes do merge | **feito**: `no_tests` padrão `ask`, `feature.yaml` l. 533-536; chore e security também | #573 **fechada** | como desenhado |
| 2.3 | "A IA pode fazer o merge sozinha?": "ver antes" / "me chama na dúvida" / "sempre" | Local: Feature faz o merge sem aprovação (só `validation: validated`, `feature.yaml` l. 312-322, que para depois do desenvolvedor; `approve_before_merge` existe só em `workflows/fix.yaml` l. 165); Remoto: `auto_merge` ligado ou desligado, `packages/engine/domains/project/project-manifest.js` l. 388, 438-444; nada é "na dúvida" | #595 (a configuração); **nenhuma** para o motor | no Local, "Não, quero ver antes" é dito como "a IA para antes dos testes, para você olhar"; "na dúvida" não é oferecida |
| 2.4 | "Onde a IA não mexe sem falar com vocês": ela para e pergunta | só `protect_files`, que recusa uma edição: `packages/engine/engine/run/sessions.js` l. 100, 260-278 | #595 (guardado como configuração); **nenhuma** para parar | uma pasta acrescentada é guardada e dita "guardado, a IA ainda não para ali" |
| 2.5 | Duas branches fixas: uma versão é a branch de teste subindo para a `main` | `workflows/release.yaml` tem um `base_branch` só (l. 132-136); o Ship faz push e tag nessa base (`ship: &ship` l. 861; `shipRelease`, `packages/engine/domains/releases/releases.js` l. 363) | #588 | o caminho da versão aparece, feito à mão; não se promete que a IA leva à `main` |
| 2.6 | Git Flow: `release/x.y.z` a partir da branch de teste, entra na `main`, volta para a de teste | a branch é `release-fix-<id da execução>` (`release.yaml` l. 379, 395); nenhum pull request para a `main`, nenhuma volta | **nenhuma** (#588 deixa para depois) | como a 2.5 |
| 2.7 | Uma correção urgente sai da produção e volta para a branch de teste | `hotfix` "só orienta os agentes", `workflows/fix.yaml` l. 158-163; a cópia sai do `base_branch`, l. 260-262 | #588 | 2.20 |
| 2.8 | Versão de teste antes da final (`-rc.N`) | só no workflow composto: `packages/engine/domains/workflow/workflow-compose.js` l. 46, 429; candidatas em `releases.js` l. 20-21 | **nenhuma** | desligada, salvo se o projeto já tem tags `-rc.N` |
| 2.9 | "Toda semana" / "data fixa": a versão sai no dia | `train` é um rótulo (`workflow-compose.js` l. 428); nada começa no dia | #269 (o horário do trem, aberta); **nenhuma** para começar | o dia aparece; a versão é preparada nesse dia para o clique da pessoa |
| 2.10 | "Milestone": a versão sai quando a última tarefa fecha | `milestone` é um estilo (`workflow-compose.js` l. 426); nada a dispara | **nenhuma** | como a 2.9 |
| 2.11 | Uma pasta que está no GitHub: o trabalho chega ao GitHub | uma pasta é o `source` do clone (`packages/engine/domains/project/projects.js` l. 28, 230-234); as execuções fazem push para a pasta | **nenhuma** | recomenda clonar da plataforma; "Usar só esta pasta" diz que nada vai para a plataforma |
| 2.12 | Testes antes ou depois do código | existe: `test_order`, `feature.yaml` l. 324-332 | #323 | a regra de `regras.json` |
| 2.13 | Sair e voltar; "Falta configurar" | existe: `fronts/build/views/projects/project-wizard-resume.js` | #599, #606 mantêm na importação nova | como desenhado |
| 2.14 | "Como funciona" nas configurações do projeto, os mesmos cartões | as configurações mostram parâmetros de workflow | #608 | as respostas ficam guardadas; as configurações de hoje ficam |
| 2.15 | As quatro perguntas, em tela cheia, com a recomendação e a razão | um wizard num modal (`fronts/build/views/projects/project-wizard*.js`); as regras não estão no código | #595 (regras como dados), #606, #607 | a importação de hoje; as regras funcionam antes pela linha de comando (#594) |
| 2.16 | A branch de teste trocada no lugar, pela lista de branches; a de produção em "Tudo certo?" | `base_branch` é um padrão de execução do projeto (`project-run-defaults.js` l. 77, 315); a produção é lida (`workflow-interview.js` l. 240), mas não é configuração | #588, #607 | a base é trocada nas configurações, como hoje; a produção aparece, não é escolhida |
| 2.17 | "Como a `{teste}` chega à `{main}`": "Direto", ou Git Flow só com `release/` no histórico | como 2.5 e 2.6 | #588 (direto); **nenhuma** (Git Flow) | como a 2.5 |
| 2.18 | "Quando fica pronta" recomendada pela branch onde a mudança cai (`{cai}`) | um botão só, sem recomendação (2.1) | #595 | desligado, com a razão, como a #573 deixou |
| 2.19 | Sem testes e a pessoa escolhe "a IA faz o merge sozinha": o Oráculo diz uma vez o que isso quer dizer; as execuções não perguntam de novo; depois, a `main` indo aos clientes ainda sem testes é avisada uma vez | `no_tests: continue` existe (`feature.yaml` l. 533-536); a frase e o aviso de depois, não | #595, #607 (decisão do dono, mais nova que `regras.json` v2) | a escolha é permitida; a frase vem da tela; nenhum aviso posterior é prometido |
| 2.20 | "Está quebrado para os clientes agora?" ao criar uma correção | não existe (2.7) | #588 | não é perguntado; a correção urgente é dita como o jeito do time |
| 2.21 | "Como as pessoas recebem uma versão nova?" no lugar do ambiente de teste, num projeto que não está no ar | não existe | #595, #607 | a pergunta do ambiente de teste, com "Não" |

## 3. Depois de "Ativar projeto": as análises e "O que importa"

| # | A tela promete | Hoje | Issue | Até lá |
|---|---|---|---|---|
| 3.1 | Segurança, qualidade e o mapa em segundo plano | os jobs da importação são `clone`, `facts`, `profile`, `projectMap` (`project-onboarding.js` l. 98); segurança roda pela aba | #600 | o cartão nomeia só o que roda |
| 3.2 | As leituras correm enquanto a pessoa responde; ativo só no fim | os jobs rodam durante o wizard; o projeto fica pronto logo depois da importação | #599 | a espera nomeia só os jobs que rodam |
| 3.3 | "Terminei de ler o {projeto}. Achei três coisas…" com "Ver agora" | um toast, só para quem saiu antes do fim | #600 | o sino guarda o aviso |
| 3.4 | Caixas com nota de A a E e a sua palavra: Segurança, Qualidade, Testes, Atividade (`~/menu-study/notas-das-caixas.md`) | nenhuma nota em lugar nenhum | #597 (back end, quatro caixas); **nenhuma** para a tela | os três achados mais graves, com o título que já têm |
| 3.5 | "Priorizar no Roadmap": põe em primeiro, nada começa sozinho (no lugar de "Arrumar agora") | "Create issue and prioritize" põe um item planejado no roadmap: `fronts/analyser/views/project/project-security-view.js` l. 432, `project-health.js` l. 107; "em primeiro" não foi conferido | **nenhuma** | o botão de hoje, dito como é |
| 3.6 | Uma primeira execução não falha por um limite de uso que volta | **feito**: `recoverTurn` espera sem conta cadastrada, `packages/engine/engine/run/accounts.js` l. 125-130 | #584 **fechada** | como desenhado |
| 3.7 | Atividade: o fluxo do time, nunca por pessoa | não existe | #583, #597 | "Ainda não sei" |
| 3.8 | Testes: parcial pelo código, inteira depois de uma sonda | não existe | #454, #597 | "Ainda não sei" |
| 3.9 | "Ainda não sei" com o que falta; três sugestões discretas | não existe | #597 | não aparece |
| 3.10 | A caixa da Sonda e as duas frases do Oráculo acima das caixas | não existe | **nenhuma** (#597 tem quatro caixas e nenhum modelo) | sem a caixa da Sonda; sem as frases |

## 4. O Oráculo na importação

| # | A tela promete | Hoje | Issue | Até lá |
|---|---|---|---|---|
| 4.1 | Respostas curtas ao lado de uma pergunta, só com os dados da tela, sem ferramentas | o Oráculo fala por uma sessão de CLI com ferramentas (`packages/engine/domains/oracle/oracle.js`) | #602 | as perguntas prontas funcionam sem modelo; escrever diz que precisa de uma IA |
| 4.2 | A figura "Só o visor", chamada "Oráculo" | robô azul e dourado com um olho no peito, `packages/ui-kit/robots.js` l. 238-242 | **nenhuma** | a figura de hoje |
| 4.3 | Da segunda importação em diante, a apresentação numa frase | não existe | **nenhuma** | a apresentação inteira |
| 4.4 | Cada pergunta ao Oráculo registrada (sem nome de projeto, sem texto do repositório) | não existe | #602 registra só custo e tempo; **nenhuma** para o resto | nada registrado |

## 5. A sonda (`~/menu-study/sonda.md`)

| # | A tela promete | Hoje | Issue | Até lá |
|---|---|---|---|---|
| 5.1 | Depois de "Ativar projeto", um modal do Oráculo: "Rodar agora" / "Deixar para depois", o pull request de teste desmarcado, uma vez por projeto | não existe | **nenhuma** (#598 é o back end) | sem oferta; a sonda roda pela linha de comando (#594) |
| 5.2 | Uma execução comum de um workflow que vem com o app, numa cópia descartável (worktree), sem merge, sem mudar o projeto | não há `workflows/probe.yaml` | #598 | não é oferecida |
| 5.3 | Instalar, construir, as verificações do projeto, os testes como estão, uma mudança inofensiva pelas etapas | as peças existem; a lista de sonda.md foi conferida, todos os arquivos estão lá: `packages/engine/domains/project/base-health.js`, `domains/local/local-preview.js`, `engine/suite-step.js` com `suite-counts.js`, `suite-flaky.js`, `suite-stall.js`, `suite-slot.js`, `engine/check-tools.js`, `domains/evidence/coverage-summary.js`, `engine/run/checkout.js`, `domains/oracle/oracle-check.js`, `engine/simulation.js`, `engine/push-access.js`, `engine/probes.js` | #598 | como a 5.2 |
| 5.4 | Uma quebra de propósito: algum teste notou? | não existe | #598 | como a 5.2 |
| 5.5 | Um pull request aberto e fechado só se marcado | `engine/probes.js` lê o CI de um pull request; abrir e fechar para uma sonda não existe | #598 | como a 5.2 |
| 5.6 | Código vigia cada etapa; o Oráculo só quando trava, no máximo 3 tentativas | não existe para uma sonda | #598 | como a 5.2 |
| 5.7 | Uma trava: testes apontando para um banco que não parece de teste param e perguntam | não existe | #598 | como a 5.2 |
| 5.8 | O relatório no fim da execução, também em Entender › Sonda | não existe | #598 (relatório como dados); **nenhuma** (tela) | não aparece |
| 5.9 | "Você disse / Eu vi": um fato ajustado com desfazer; uma decisão nunca muda sozinha ("Usar o que vi" / "Manter o meu") | não existe | #601 | não aparece |
| 5.10 | "Como funciona": "conferido pela sonda" com a data, "ainda não", "a sonda não vê isto" | não existe | #601, #608 | nenhuma linha sobre conferência |

## 6. A barra, as execuções ao vivo e o Oráculo (`~/menu-study/rodando.md`, `~/menu-study/um-balao-so.md`)

| # | A tela promete | Hoje | Issue | Até lá |
|---|---|---|---|---|
| 6.1 | A barra: Home primeiro, as áreas; no pé execuções, Oráculo, Terminais, Avisos, Configurações | os grupos do menu lateral, `packages/ui-kit/nav-groups.js` l. 9-16 | #478 (menu, parado); **nenhuma** para esta barra | o menu de hoje |
| 6.2 | Um resumo das execuções vivas, esperando e com falha, com o estado de cada pull request | **feito** (back end): `packages/engine/service/runs-overview.js`, canal `runs:overview` (`service/channels/runs.js` l. 175), estados em `domains/run/run-pr.js` l. 121; nenhuma tela o lê | #596 **fechada** | a lista de execuções de hoje no pé do menu (`packages/ui-kit/run-meta.js` l. 130-167) |
| 6.3 | O ícone das execuções: anel, balão amarelo, triângulo vermelho, um número; um painel por cima da tela; resposta curta para até três opções | não existe | **nenhuma** | como a 6.2 |
| 6.4 | O selo do pull request em todo lugar onde aparece uma execução, com os sete estados | `prBadgeHtml`, `packages/ui-kit/run-badges.js` l. 31, outros estados (l. 11); usado nas listas de execuções (`run-list.js` l. 268) e no Backlog (`fronts/build/views/backlog/backlog.js` l. 823); Roadmap, Home e Pull requests não conferidos | **nenhuma** para as telas | o selo de hoje |
| 6.5 | O Oráculo: um painel rápido, e uma tela com histórico ("Tudo", "Precisa de você", "O que eu fiz") | um dock na Home e uma gaveta pelo cabeçalho, `fronts/ai/views/oracle/oracle.js` l. 2-8; sem tela de histórico | **nenhuma**; #585 o acorda numa execução que falhou | o dock e a gaveta de hoje |
| 6.6 | Um balão do Oráculo por vez no app inteiro | não feito | #591 (uma tarefa) | no máximo um balão por tela |
| 6.7 | A primeira abertura do dia na Home, depois onde a pessoa estava | uma tela inicial só para uma cópia simulada, `packages/ui-kit/app.js` l. 172; lembrar onde a pessoa estava: não achado | **nenhuma** | como hoje |

## 7. O componente da pergunta, o layout e as palavras

| # | A tela promete | Hoje | Issue | Até lá |
|---|---|---|---|---|
| 7.1 | A pergunta como um componente do UI kit | não está em `packages/ui-kit/` | #591 | as telas da importação esperam por ele (#606 depende dele) |
| 7.2 | O layout medido antes de uma pessoa ver | `skills/mockup-design/SKILL.md` (52 linhas) não tem regra de layout; nenhuma etapa de medir em `workflows/mockup-generate.yaml`; a ferramenta existe só ao lado do mockup (`~/import-mockup/tools/mede-layout.js`, regras em `~/import-mockup/layout.md`) | #590 | os mockups são medidos com essa ferramenta, à mão |
| 7.3 | "merge" em português | `packages/shared/i18n/pt-BR.json`: 111 linhas com "mescl"; o aviso novo da própria #573 diz "Mesclado em {base}" (l. 5045) | #593 | os textos da importação dizem "merge" |
| 7.4 | O designer usa as skills da própria pessoa | não é da importação | #592 (só relacionada) | |

## Issues lidas e o que cobrem aqui

- **Fechadas hoje, conferidas no código**: #579 (1.9), #584 (3.6), #571 (a suíte inteira por padrão, `feature.yaml` l. 496), #573 (2.1, 2.2), #581 (1.1 a 1.4, 1.11 para `upstream`), #596 (6.2, só o back end).
- **Épicos**: #574 (projetos diferentes do Craftorio; abertas: #575 a #578, #582, #588, #605); #594 (a importação nova; back end primeiro): #595 regras, #597 notas, #598 sonda, #599 leituras adiantadas, #600 análise a fundo, #601 dito e visto, #602 Oráculo ao lado da pergunta, depois as telas #606, #607, #608.
- **Outras**: #583 atividade, #454 aba de testes, #323 testes primeiro, #269 o horário do trem, #585 e #586 o Oráculo nas execuções paradas, #589, #590 a #593, #478 (menu, parado).
- **Onde a #589 pesa**: o roadmap segura um item que cita os mesmos arquivos de um que está rodando; os catálogos (`packages/shared/i18n/*.json`) seguraram a #584 e a #588 enquanto a #573 rodava. Quase toda issue da #594 cita `packages/shared/`, então elas vão esperar umas pelas outras até a #589, ou até o "Run anyway" do cartão (`allowSharedFiles`, `packages/engine/domains/roadmap/roadmap-schedule.js` l. 205).
- **Ainda sem issue**: 1.5, 1.10, 1.11 (pasta), 1.14 (parte), 1.16, 1.17, 1.19 (leitura), 2.3 e 2.4 (o motor), 2.6, 2.8, 2.9 (começar no dia), 2.10, 2.11, 2.17 (Git Flow), 3.4 (tela), 3.5, 3.10, 4.2, 4.3, 4.4 (parte), 5.1, 5.8 (tela), 6.1, 6.3 a 6.5, 6.7. As maiores: as telas do painel, da sonda e das execuções ao vivo (os back ends têm issue, as telas não), o Git Flow completo (2.6, 2.17) e ler um ambiente de teste ou uma prévia (1.5, 1.16).
- **Não conferido**: se "Create issue and prioritize" põe o item em primeiro (3.5); o selo no Roadmap, na Home e em Pull requests (6.4).
