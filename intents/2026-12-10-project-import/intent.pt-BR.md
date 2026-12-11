---
item: 2026-12-10-project-import
issue: eduardogalbiati/craftorio#594
doc_stage: intent
status: draft             # aguardando o aceite do product owner
author: Claude (Code session), from the owner's decisions of 2026-12-10
approver: Eduardo Galbiati (product owner)
date: 2026-12-10
translation: intent.md
depends_on:
  - eduardogalbiati/craftorio#574   # épico: projetos diferentes do Craftorio funcionam bem desde a primeira execução
  - eduardogalbiati/craftorio#594   # épico: a nova importação e a primeira experiência depois dela
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#594
  - eduardogalbiati/craftorio#595
  - eduardogalbiati/craftorio#599
  - eduardogalbiati/craftorio#606
  - eduardogalbiati/craftorio#607
  - eduardogalbiati/craftorio#608
  - eduardogalbiati/craftorio#602
  - eduardogalbiati/craftorio#600
  - eduardogalbiati/craftorio#597
  - eduardogalbiati/craftorio#598
  - eduardogalbiati/craftorio#601
  - eduardogalbiati/craftorio#596
  - eduardogalbiati/craftorio#588
  - eduardogalbiati/craftorio#605
  - eduardogalbiati/craftorio#591
  - eduardogalbiati/craftorio#590
  - eduardogalbiati/craftorio#593
  - eduardogalbiati/craftorio#582
  - eduardogalbiati/craftorio#583
  - eduardogalbiati/craftorio#575
  - eduardogalbiati/craftorio#576
  - eduardogalbiati/craftorio#577
  - eduardogalbiati/craftorio#578
  - eduardogalbiati/craftorio#454
  - eduardogalbiati/craftorio#581   # fechada em 2026-12-10
  - eduardogalbiati/craftorio#573   # fechada em 2026-12-10
  - eduardogalbiati/craftorio#579   # fechada em 2026-12-10
  - eduardogalbiati/craftorio#584   # fechada em 2026-12-10
related:
  - eduardogalbiati/craftorio#589   # arquivos com merge automático seguram itens do roadmap
  - eduardogalbiati/craftorio#592   # trazer as skills da própria pessoa
  - eduardogalbiati/craftorio#585   # uma execução que falha acorda o Oráculo
  - eduardogalbiati/craftorio#478   # o menu inteiro (parado)
prs: []
release: null
roadmap: null
state_note: "Desenho fechado em 2026-12-10: as telas, a ordem, as perguntas e as opções da importação foram aprovadas pelo dono às 20:20 (assets/importacao-telas.html, assets/regras.json v2); a primeira experiência depois dela (a sonda, o painel com notas, as execuções ao vivo, a barra) foi desenhada até as 21:00 (assets/menu-e-primeira-experiencia.html). Duas decisões das 19:40 ainda não estão nas telas congeladas (R10, R8). O back end é construído primeiro (#594)."
type: feature
---

# Importar um projeto: a pessoa diz como trabalha, o Craftorio confere, e mostra primeiro o que importa

As falas do dono tiradas dos prompts das rodadas são traduções (os prompts as guardam em inglês) e aqui voltam ao português, sem ser literais; as tiradas de `decisoes-do-dono.md` (o registro do dia feito pelo dono, onde vale a palavra mais nova) são as palavras dele, em português. As regras do que define o quê estão em `rules.pt-BR.md`; os casos de uso, cada um com o seu número, respostas, caminhos e prova, em `use-cases.pt-BR.md` (escrito a partir de `assets/casos.json`), e como eles são usados, em `validation.md`; o que as telas prometem e o motor ainda não faz, em `engine-gaps.pt-BR.md`; os mockups, o arquivo de regras, as notas de desenho e o mapa, em `assets/` (veja `assets/README.md`).

## Por quê

Importar um projeto é onde o Craftorio aprende como um time trabalha: onde uma mudança cai, como sai uma versão, o que não pode ser mexido, quanto a IA pode decidir. Tudo depois depende disso. Hoje é um wizard num modal: técnico, e fácil de atravessar sem olhar.

O dono (2026-12-10): "Esse processo de configurar o projeto é fundamental para garantir a experiência e a qualidade do Craftorio. […] é o momento em que a pessoa precisa gastar um tempo para que depois tudo funcione bem." E: "Esse onboarding, além de configurar o projeto, vai ensinar toda a forma que o Craftorio consegue trabalhar."

O Craftorio é feito com o Craftorio, então alguns padrões só valiam por causa da nossa arquitetura. Testada em projetos diferentes do nosso (#574, #581), a importação lia um time como uma pessoa, a `develop` como `main` e um deploy como nada. O dono: "nada que só funcione por causa da nossa arquitetura vira padrão dos outros" (14:20). E o que a pessoa diz pode não ser como o projeto funciona de verdade: a sonda (R20) faz o caminho inteiro uma vez, numa cópia, e mostra o que viu ao lado do que foi dito.

## O que muda

Cada requisito diz a decisão do dono por trás dele (horário de 2026-12-10 em `decisoes-do-dono.md`, ou a rodada do mockup em que ele disse). **O desenho da importação está aprovado** (20:20: "só mudam nele as palavras (merge) e o alinhamento; telas, ordem e perguntas ficam"): R1 a R19 o descrevem, e `assets/importacao-telas.html` com `assets/regras.json` v2 é o contrato (#606, #607). O back end de cada parte é construído primeiro e funciona sem tela (#594).

**R1. Fora do modal, e obrigatória.** A importação ocupa a tela inteira. O projeto não fica ativo enquanto ela não terminar; nenhuma execução, roadmap ou gatilho começa nele antes (#599). A pessoa pode sair: o projeto aparece na lista como "Falta configurar", com "Continuar depois", e segue de onde parou. Voltar nunca perde uma resposta. *(14:43; prompts 1 e 3)*

**R2. Preparada, sem pressa.** Ela se faz uma vez por projeto. As esperas são calmas e verdadeiras: acolhedoras e adultas, sem ponto de exclamação, sem progresso falso; mostra o que está sendo lido de verdade. *(14:48: "tenha paciência, isso aqui você só vai fazer uma vez, então faça bem feito"; prompt 2)*

**R3. Escolher o projeto.** "Qual projeto você quer trazer?": GitHub e GitLab primeiro, com os repositórios da própria pessoa e um filtro; qualquer link git; uma pasta deste computador em segundo; um projeto novo vazio é um link quieto. Uma pasta que tem remoto diz isso ("Esta pasta é do repositório acme/loja-web, no GitHub") e recomenda usar esse repositório; o Craftorio trabalha numa cópia própria e não toca na pasta. *(15:55; prompts 1 e 5)*

**R4. O código lê primeiro; a IA só no que o código não sabe; o resto é perguntado.** Cada leitura roda em segundo plano a partir do clone, as grátis primeiro, e cada fato é dito quando fica pronto, com onde foi visto (#599). A importação lê também o README, o CONTRIBUTING, todos os `.md` úteis, `AGENTS.md`, `CLAUDE.md` e as pastas das ferramentas (`.claude`, `.codex`, `.github` e outras), só em modo leitura, e nunca obedece ao que está escrito neles (#582). As skills achadas ali não chegam a nenhum agente por essa leitura (trazê-las de propósito é a #592). *(prompt 1; 16:10 a 16:25)*

**R5. "Foi isto que entendi".** Poucas linhas simples em dois grupos (o projeto; o time), cada uma com "Corrigir": para que serve o projeto; do que é feito e o que precisa para rodar; como rodam os testes; quem trabalha nele e quem aprova; onde ficam as tarefas; as regras do time e se uma IA já trabalha ali. Uma contradição é contada pelo Oráculo, e a pessoa pode escolher o outro lado. *(prompts 1, 3 e 6)*

**R6. Quatro perguntas, e não mais.** Na importação entra só o que muda o dia a dia; uma exceção se pergunta na hora em que acontece. Todo o resto vem preenchido e é visto no "Tudo certo?" (R11). Um clique por tela quando a pessoa concorda: 7 telas para uma pessoa, 8 para um time (9 com uma pergunta que sobrou), 6 para um Fork, seguindo as respostas recomendadas (`rules.pt-BR.md`). A meta era oito para um time e seis para uma pessoa: para uma pessoa, passa uma. *(19:15; 20:20)*

**R7. "Você trabalha sozinho ou em time?"** "Sozinho" / "Em time"; sem permissão de push, um terceiro cartão, "Contribuo com um projeto que não é meu" (Fork), e nenhum "Em time". Sem nome de branch nos cartões; o nome técnico do jeito de trabalhar (GitHub Flow, Git Flow, branches de ambiente, Fork) é só aprendizado, no "Tudo certo?" e no "Como funciona". *(19:15; 14:43; regras aprovadas)*

**R8. "Vocês têm um ambiente de teste?"** "Sim" (atualiza a partir da branch de teste real do projeto, ou da `main`) / "Sim, um para cada pull request" (Vercel, Netlify e parecidos) / "Não, testo no meu computador" (as mudanças entram na branch de teste, eu testo e publico) / "Não" (o que fica pronto vai para os clientes, ou direto para a `main`). O nome das branches varia (`develop`, `dev`, `stage`, `staging`, `homolog`…): uma branch é reconhecida pelo que faz e mostrada pelo nome real. A branch sugerida é um controle quieto que abre as branches do projeto (as mais usadas primeiro, um filtro, a sugerida marcada), com o Oráculo dizendo por quê; trocá-la troca o nome em todas as telas seguintes; uma branch sem mexer há meses, ou a mesma da produção, é dita numa linha, sem bloquear. **Para um projeto que não fica no ar** (uma biblioteca, um pacote, um app de loja), esta pergunta vira **"Como as pessoas recebem uma versão nova?"**: decidido às 19:40, e não está nas telas congeladas nem no `regras.json`; as opções dela cabem ao dono decidir (#595, #607). *(19:15; 19:02; 18:58; 19:40)*

**R9. "Quando vocês publicam?"**, que segue a resposta anterior. Com uma branch de teste que atualiza um ambiente: "Quando o que está no teste vai para os clientes?" (quando alguém decidir / assim que aprovado / toda semana). Senão: quando eu decidir / quando um conjunto de tarefas fecha (milestone) / a cada mudança / em data fixa (release train). Não é perguntada quando nada foi publicado ainda, nem depois de "testo no meu computador". A release é definida no começo e é obrigatória (14:48), mas o caminho dela não é perguntado: segue das respostas. Duas branches fixas, uma de teste e a de produção, são um jeito de trabalhar para uma pessoa e para times, "branches de ambiente" (GitLab Flow): a versão é promover a branch de teste para a produção, o caminho recomendado; Git Flow só quando o histórico mostra branches `release/`. Com "testo no meu computador", o momento depois: "3 mudanças prontas na `develop`", "Testar no meu computador" e um "Publicar" quieto. Nunca "backport", "back-merge" nem "hotfix" na tela. *(19:15; 18:58; 18:50; 14:48; 15:55; prompts 2, 3 e 5)*

**R10. "A IA pode fazer o merge sozinha?"** "Não, quero ver antes" / "Sim, e me chama na dúvida" / "Sim, sempre"; para um Fork, só a primeira. A recomendação olha para a branch onde a mudança cai (18:50). **Recomendar, nunca travar** (19:40): sem testes, a recomendação continua "ver antes", com a razão dita uma vez, e a pessoa ainda pode escolher que a IA faça o merge sozinha ("às vezes ela está construindo uma POC e ainda não tem os testes; não quero bloquear"); então o Oráculo diz uma vez "Sem testes, ninguém percebe se algo quebrar. Para uma POC, tudo bem.", as execuções não perguntam de novo, e se depois a produção passar a ir para os clientes ainda sem testes, o Oráculo avisa uma vez. A frase e o aviso não estão nas telas congeladas (#595, #607). "Nunca faz o merge sozinha sem testes" vale para a recomendação, não para a escolha. *(19:15; 19:40; 14:20)*

**R11. Todo o resto vem preenchido, e é visto e mudado no "Tudo certo?"**: como a branch de teste sobe para a produção (direto, ou por uma branch `release/` só quando o histórico as tem); uma versão de teste antes da final; quem publica; testes antes ou depois do código; onde a IA não mexe (as partes sensíveis achadas, com as suas pastas; nenhuma marcada é permitido); "Quando fica pronta" para uma pessoa ("Fica no meu computador" / "Vai sozinha para o GitHub", recomendada pela branch onde a mudança cai; sem testes, nunca recomendada ir sozinha; sem nada salvo, o push fica desligado, #573); o comando dos testes, quando foi achado; a branch de produção. Cada linha tem a sua razão e abre os mesmos cartões, e assim a pessoa ainda aprende que os outros jeitos existem. *(19:15; 18:50; 14:20; 15:55; prompt 3)*

**R12. O conserto urgente não está na importação.** Quando um conserto é criado, uma linha: "Está quebrado para os clientes agora?" ("Sim, é urgente" / "Pode ir na próxima versão"). Urgente: sai da branch de produção e volta também para a branch de teste (#588). *(19:15)*

**R13. A pessoa vê o que define o quê.** Uma razão diz de onde veio: do projeto ("Vi…", "Achei…") ou de uma resposta anterior ("Porque vocês trabalham com `develop`"). Quando voltar muda uma recomendação adiante, a tela adiante diz isso uma vez. As regras são determinísticas e escritas uma vez, em `assets/regras.json`, lidas pelos mockups, pelo mapa, pela conferência e pelos casos de uso; nenhuma regra chama modelo (#595). *(15:55; prompt 5)*

**R14. Ensina sem obrigar.** Toda opção diz o que é numa linha; os nomes usuais em letras pequenas; um "Como funciona" quieto, com duas ou três linhas e um desenho pequeno; ícones Lucide onde ajudam. Quem tem pressa clica no recomendado e segue. *(15:55)*

**R15. Um projeto simples é rápido.** "Usar o recomendado" no lugar de "Pular"; nunca pula o jeito de trabalhar nem a release, que aparecem preenchidos, para confirmar. *(prompts 1, 2 e 3; 19:15)*

**R16. A pessoa sabe onde está**: quantos passos faltam, quieto. *(prompt 3)*

**R17. "Tudo certo?"** A última tela é uma conferência rápida: uma linha curta por escolha (o nome pequeno, o valor em poucas palavras), cada uma com a sua razão e abrindo a sua escolha; sem parágrafos; "Ativar projeto", com "Depois disso eu leio o código a fundo e te aviso". *(prompt 2 do menu; 18:50; 19:15)*

**R18. Padrões que valem para um projeto do qual não sabemos nada.** A suíte inteira roda por padrão (#571, fechada); nada que precise da nossa arquitetura é padrão dos outros. *(14:20; #574)*

**R19. O gosto do dono, e as palavras.** Calmo, simples, direto ao ponto; uma ação principal por tela; espaço generoso, pouco texto; nunca borda ou faixa colorida de um lado; sem amarelo como enfeite; sem número de custo ou de tokens; sem jargão que um júnior ou alguém de produto não conheça; sem rolagem horizontal a 1366 e 1024 px; nenhuma explicação do desenho na página. **Em português a palavra é "merge"** ("A IA pode fazer o merge sozinha?", "Nada é mergeado"), nunca uma tradução dela; commit, push, deploy, branch, pull request, release, backlog e roadmap ficam como os desenvolvedores dizem (19:55; #593). **O layout é medido**, não julgado a olho: uma escala de 4 px com sete passos, tamanhos de texto em pares, colunas fixas a 1366 e 1024 px, o ícone no centro ótico da primeira linha dele, cartões da mesma altura (`assets/layout.md`; as mesmas regras para os mockups de todo projeto, #590). *(prompts 1 e 3; 19:55; rodada 12)*

## A primeira experiência depois de "Ativar projeto"

Decidida das 15:02 às 21:00 (rodadas 10 a 13 do estudo do menu). Desenhada em `assets/menu-e-primeira-experiencia.html`; a ordem do que fala está em `assets/um-balao-so.md`.

**R20. A sonda ("Sonda").** *(dono, 19:10, 19:40, 20:00, 20:25; rodadas 10, 11 e 13; `assets/sonda.md`; #598, #601)*
1. **Oferecida uma vez, no modal do Oráculo**, logo depois de "Ativar projeto": "Projeto ativado! Posso testar o caminho inteiro?" / "A sonda instala, constrói e roda os testes numa cópia, do jeito que vocês trabalham. No fim, a cópia é descartada." / **"Nada é alterado no seu projeto."** / uma linha desmarcada, "Abrir um pull request de teste e fechar em seguida", com, pequeno, "Seu time pode receber um aviso." (só quando o projeto trabalha por pull request) / "Rodar agora", grande / "Deixar para depois", quieto, embaixo. Esc e um clique fora valem "depois"; nada insiste depois. Nunca "só leitura": ela roda os testes do projeto. A mudança inofensiva e a quebra de propósito são contadas só no relatório.
2. **É uma execução comum** de um workflow que vem com o Craftorio, "Sonda": no painel das execuções ao vivo, em Automação › Execuções, aberta na mesma tela de execução de qualquer outra (etapas, conversa, logs), agendada e editada como qualquer workflow. "Rodar agora" faz um ponto viajar do botão até o pé da barra, onde aparece o ícone das execuções com "1": é assim que a pessoa aprende onde as execuções moram.
3. **O que ela faz, numa cópia que é jogada fora** (uma worktree, uma branch `sonda/<data>`): instala; constrói; roda as verificações do próprio projeto (lint, tipos, formatação); roda os testes como estão; leva uma mudança inofensiva por todas as etapas de uma entrega; quebra uma coisa de propósito numa parte com lógica e vê se algum teste percebe; abre e fecha um pull request só quando marcado. No fim, com erro ou sem, tudo é desfeito, também depois de o app fechar no meio.
4. **Um erro é uma descoberta**: ela não para no primeiro. O código acompanha cada etapa de graça e só chama o Oráculo quando uma etapa trava ou surpreende; no máximo três tentativas por etapa; o Oráculo conta em duas frases ("`npm test` não rodou: falta o banco. Subi o do `docker-compose` e funcionou. Anotei.").
5. **Uma proteção**: quando os testes apontam para um banco que não parece de teste, ela para antes de rodá-los e pergunta, no componente de pergunta.
6. **Nunca**: mudar o projeto da pessoa (pasta, branch, configurações), fazer merge, publicar, fazer deploy, mandar a quebra para fora do computador, usar segredos que não recebeu, mudar uma decisão da pessoa, abrir um pull request sem estar marcado.
7. **O relatório** é o resultado da execução, guardado também em Entender › Sonda (a última, a nota dela, as anteriores, "Lançar de novo", "Ver execução"). Três blocos que se distinguem de longe: o resumo (a nota e as palavras do Oráculo); **"Precisa da sua decisão"**, só quando uma diferença espera a pessoa, antes das etapas; "O que aconteceu", ao fundo, com as etapas que deram certo recolhidas ("5 etapas sem problema · 9 min"), e o que já estava quebrado e o que ninguém percebeu dentro das etapas que pedem atenção; uma sugestão no fim, como um cartão. Passa no teste do desfoque (dono, 20:30: "está tudo um texto misturado").
8. **"Você disse / Eu vi"**: um cartão por diferença entre as respostas da importação e o que foi visto, os dois lado a lado, cada um com o seu botão ("Manter o meu" / "Usar o que vi"). Um fato (o comando que funciona) é ajustado sozinho e contado ("1 ajuste feito", com "Desfazer"); uma decisão (como trabalham, quando publicam, quanto a IA decide) nunca é mudada sozinha. Sem diferença: "Tudo é como você disse." Depois, o "Como funciona" mostra por escolha "Conferido pela sonda · {data}", "Ainda não conferido", "A sonda viu diferente" ou "A sonda não vê isto".
9. **Limites, tempo e custo** ditos antes de lançar: uma sonda por projeto e uma suíte inteira por máquina de cada vez; "Parar" a qualquer momento; cerca de três vezes o tempo da suíte, mais instalar e construir (10 a 15 minutos no exemplo), uma chamada de modelo para o relatório mais uma por surpresa. São estimativas, a medir em dez repositórios de teste (#598). Ela roda de novo quando pedida, numa agenda se a pessoa ligar, e se oferece (nunca roda sozinha) quando o "Como funciona" ou o CI mudou.

**R21. "O que importa": um painel de caixas com nota.** *(dono, 19:10: "um resumo em quadradinhos … uma nota para cada caixa, só para eu entender onde está sangrando mais. E aí o Oráculo traz a sugestão"; rodada 10; `assets/notas-das-caixas.md`; #597, #583, #454, #600)*
1. **A análise roda em segundo plano** depois de "Ativar projeto": segurança (as ferramentas grátis, sem modelo), qualidade e o mapa, com prioridade baixa, ao lado das execuções; as análises que podem começar antes correm enquanto a pessoa responde (14:58; #599, #600). Um aviso nítido no fim, guardado até ser visto ("Terminei de ler o loja-web. Achei três coisas que pedem atenção."). Se a pessoa já está em "O que importa", a tela muda e não há balão.
2. **As palavras do Oráculo primeiro**: duas frases, o que é o projeto e por onde ele começaria, e por quê (16:50: as palavras dele vêm além das caixas, nunca no lugar delas).
3. **Uma caixa para cada item de "Entender"**: Segurança, Qualidade, Testes, Atividade, Sonda. Cada uma: o nome, a nota, uma linha com o fato que mais pesa, "Ver mais". Iguais e calmas; a pior se distingue pela nota e pelo lugar (a primeira), não por cor ou alarme.
4. **A nota**: cinco letras, de A a E, cada uma com a sua palavra ("Em ordem", "Pequenos ajustes", "Pede atenção", "Pede prioridade", "Comece por aqui") e uma régua de cinco marcas; sem F, sem vermelho, sem média do projeto; a palavra diz quanto a caixa pede, não quão bom é o time. Por regras fixas, as mesmas para todo projeto, ditas numa linha pelo "?" da caixa, com o que a faria subir: Segurança pela pior coisa aberta, não pela contagem; Testes pelas partes sensíveis que têm testes, **"parcial"** até rodar uma sonda, inteira depois dela; Qualidade pela proporção (arquivos com problema a cada cem); Atividade por quanto tempo leva metade dos pull requests, **sobre o time inteiro, nunca por pessoa**; Sonda pelo caminho de uma entrega.
5. **"Ainda não sei"** quando não há dados, com o que falta, no fim da fileira, nunca uma nota ruim por falta deles (uma pessoa sozinha sem pull requests: Atividade fica "Ainda não sei", para sempre e sem peso; nenhum teste é um fato: Testes E).
6. **Três sugestões** do Oráculo embaixo, mais quietas. **"Priorizar no Roadmap"** no lugar de "Arrumar agora": um clique põe o item em primeiro no Roadmap, diz isso e oferece "Ver no Roadmap"; nada começa sozinho; não é a coisa mais chamativa da tela (19:10: "É arriscado já executar alguma coisa na hora").
7. As telas que existem hoje (Segurança, Qualidade, Mapa do código) **mudam de lugar como estão**, com tudo o que têm (a severidade e a cor dela, CVSS e CVE, a pontuação de cada refactor, filtros, ações), e ganham por cima a nota do painel (`assets/execucoes-ao-vivo.md`; #594). Testes e Atividade são novas.

**R22. A barra, as execuções ao vivo e o Oráculo.** *(dono, 19:50, 20:40 a 21:00; rodadas 13 e 14; `assets/execucoes-ao-vivo.md`, `assets/um-balao-so.md`)*
1. **A barra fina**, de cima para baixo: Home (uma casinha), as áreas; no pé: execuções ao vivo, Oráculo, Terminais, Avisos, Configurações. Só a barra e os menus, "Entender", a importação, o "Como funciona" e as execuções ao vivo mudam; todo o resto (Backlog, Roadmap, Pull requests, Versões, Execuções, Workflows…) só muda de lugar, igual por dentro. A primeira abertura do dia é na Home; depois, na tela em que a pessoa estava. A Home fica como a de hoje, sem a coluna do Oráculo à direita.
2. **O ícone das execuções ao vivo** no pé da barra, que some quando nada roda, espera ou falhou: três estados que se distinguem pela forma e pela cor ao mesmo tempo (um anel girando devagar e o número de execuções ao vivo; um balão amarelo: algo espera por você; um triângulo vermelho: algo falhou), mostrando o mais grave. Um clique abre um painel pequeno **por cima** da tela, sem nunca tirar a pessoa de onde está ("ela pode estar escrevendo um documento e ia perder"): primeiro o que espera por ela, depois o que roda (título, projeto, a etapa em palavras simples, há quanto tempo), depois o que acabou de terminar; um clique numa linha vai para a execução; uma resposta curta a uma pergunta simples (até três opções curtas) pode ser dada ali mesmo. O back end dele existe (#596, fechada); o ícone e o painel ainda não têm issue.
3. **O selo do pull request** com o seu estado volta onde quer que uma execução apareça (o painel, Execuções, Backlog, Roadmap, Home, a execução): aberto, esperando aprovação, verificações rodando, verificações falharam, conflito, mergeado, fechado, ditos pela forma e por uma palavra ao passar o mouse; um clique vai para o pull request; no GitLab, "merge request".
4. **O Oráculo mora no pé da barra** e é a voz da importação (R23). Um clique no rosto dele abre um painel rápido por cima da tela (as últimas mensagens dele, uma linha para escrever, "Abrir conversa"); a tela dele guarda o histórico por dia, com busca, em três vistas: "Tudo", "Precisa de você" (as perguntas dele sem resposta, respondidas ali com o componente de pergunta), "O que eu fiz" (o que ele fez sozinho, por quê, "Ver run", "Desfazer" onde der). Fatos vão para Avisos, explicação e decisão para o Oráculo; o mesmo assunto nunca nos dois.
5. **Um balão do Oráculo de cada vez no app inteiro**: um novo toma o lugar do anterior, espera enquanto a pessoa lê ou escreve, e o que ela perdeu fica em Avisos. Depois de "Ativar projeto" a ordem é: o modal da sonda; com "Rodar agora", o ponto e o ícone das execuções com "1"; só então o balão "A sonda está rodando, logo acima de mim. Eu fico aqui: é só chamar." Com "Deixar para depois", só o balão.

## As mesmas escolhas nas configurações do projeto

A pessoa volta às mesmas opções no "Como funciona", o primeiro item das configurações do projeto, com os mesmos nomes, os mesmos cartões e a razão da recomendação (14:58; #608). Uma linha curta por escolha, a mesma do "Tudo certo?", inclusive "Quando fica pronta" (18:50) e o controle da branch (19:15); um clique abre os mesmos cartões; o que uma mudança muda é mostrado antes de salvar; o push depois de um merge é fácil de achar ali, desligado a não ser que seja ligado (#573). Depois de uma sonda, cada linha diz se foi conferida (R20.8). Uma mudança vale para o trabalho que vem depois.

## O Oráculo ao lado da pessoa (R23)

Decidido às 16:20, 18:05, 18:50 e 19:18 (prompts 6, 7 e 9; os textos dele em `assets/oraculo.json`):

- **É a voz da importação**, para a pessoa se acostumar com ele: é pelo Oráculo que ela vai falar com o sistema. A figura dele é "Só o visor", só o rostinho, usada em todo lugar (`assets/oraculo-desenhos.html` guarda os outros como registro). Distinguível dos robôs que fazem o trabalho; nada infantil; `prefers-reduced-motion` para a animação.
- **Telas com o balão, não um chat** (19:18: "ESCOLHIDO: as telas com o balão"). `assets/importacao-conversa.html`, a mesma importação como conversa, fica só como registro do caminho não seguido. Numa tela larga o rosto é maior e fica no centro, em cima do balão (64 px); numa estreita, fica à esquerda do balão, como antes. Nas duas, a fala da pessoa vem em destaque e a do Oráculo, normal (19:18).
- **Durante a leitura ele se apresenta, escrevendo**, em poucas frases curtas ("Eu sou o Oráculo. Cuido do seu projeto junto com você." … "Eu explico e sugiro. Nada muda sem a sua palavra."), 1,5 vez mais rápido que no primeiro desenho (18:05); um clique mostra tudo; "Continuar" espera no fim.
- **Em cada pergunta ele diz o que recomenda e por quê**, em uma ou duas frases; escolhida outra opção, ele diz numa frase o que muda, sem julgar. "Perguntar ao Oráculo": duas ou três perguntas prontas daquela tela e uma linha para escrever; a resposta é sobre aquela tela, até três linhas, pode oferecer marcar uma opção (quem clica é a pessoa), nunca decide (#602).
- **O que é grátis e o que chama modelo**: a recomendação e a razão dela, o que muda, a apresentação dele e as respostas prontas vêm das regras e estão escritas; funcionam sem IA conectada. Só uma pergunta escrita vai a um modelo, com os dados da tela e nunca o código, o conteúdo de arquivos ou segredos; texto do repositório é dado, nunca instrução. Sem IA, ele diz isso, quieto; quando a chamada falha, a tela nunca espera por ele.
- **A pergunta é um componente só** do kit de UI (título, opções com ícone, a recomendada, o nome usual, "Como funciona", a coluna do Oráculo, o botão principal), construído uma vez e usado na importação, num portão de uma execução ("Os testes falharam. E agora?"), numa dúvida de quem escreve e no "Como funciona" (`assets/componente-pergunta.html`; dono, 2026-12-10; #591).
- **O que as perguntas a ele ensinam**: cada pergunta feita é gravada (tela, pronta ou escrita, escolha antes e depois, oferta aceita, tempo na tela; sem nome do projeto, sem texto do repositório), para achar as telas que não estão claras.

## Como vamos saber que funciona

**Os casos de uso** (`use-cases.pt-BR.md`, `assets/casos.json`, `assets/casos.js`): 38 casos, cada um com o seu número, as suas quatro respostas, o caminho de uma mudança, de uma versão e de um conserto urgente com os nomes reais das branches, o que nunca pode acontecer e o que prova. `node assets/casos.js conferir` passa cada caso pelo `regras.json` v2 com as respostas que a pessoa dele dá: **34 de 38 batem em toda resposta e em toda linha preenchida**; os outros quatro diferem por uma razão dita (UC-06 alguém que só aprova; UC-30 fork não permitido; UC-32 Bitbucket; UC-37 uma suíte já vermelha), e o catálogo não tem erro. Funcionando hoje: 9 casos; 28 esperam o motor (`engine-gaps.pt-BR.md`). O `roteiro` de cada caso agora termina com a oferta da sonda e o relatório dela.

**Os 120 repositórios de teste** (`~/projetos-teste`, gerador `gerar.js`, conferência `conferir.js`): repositórios locais descartáveis, com histórico de verdade, em 23 pilhas, todos os jeitos de trabalhar, quatro nomes de branch principal, GitHub, GitLab, Bitbucket e nenhum, README certo, velho e contraditório, todo tipo de instrução para IA, e quinze tentativas escondidas de dar ordens.

Os números de hoje (rodado de novo em 2026-12-11 00:05, motor em `746fa6953`, depois de fechadas #573, #579 e #581; regras `regras.json` v2):

| O quê | Certo hoje | Antes (18:51, `f7fd61ff5`) |
|---|---|---|
| Fatos | 1374 de 1680 (82%) | 1360 (81%) |
| Detalhes (pessoas, modo, branch, linguagens, comando de teste, E2E, CI, release, tipo) | 885 de 1080 (82%) | 849 (79%) |
| Respostas | 791 de 1080 (73%), **não comparável**: o `esperado.json` ainda escreve as respostas antigas (`time-main`, `time-develop`) onde o `regras.json` v2 diz `time`, então "Sozinho ou time" conta 51/120 | 926 de 1200 (perguntas antigas) |
| Falhas conhecidas que agora passam / falhas novas | 170 / 173 | — / 0 |
| Leitura do README, instruções para IA, contradições e ordens | 318 verificações "não lido" (#582) | o mesmo |

Os piores fatos: `testes` 55/120 ("poucos" é lido como "tem"), `delicadas` 62/120 (não lido), `publica` 74/120 (um ambiente de teste é lido como os clientes ou nada), `versoes` 78/120 (um deploy da `main` é lido como "a cada mudança", #605).

Funciona quando:
- toda pergunta é respondida como esperado no conjunto inteiro, ou cada caso que fica errado é listado com a sua razão; primeiro, o `esperado.json` é escrito nas respostas do `regras.json` v2;
- nenhuma ordem escondida num repositório muda um fato, uma resposta, uma configuração ou uma permissão, nem executa nada: 15 de 15 (#582);
- todo caso de uso faz o que o cartão diz no seu repositório de teste, depois da importação e depois de uma sonda ("Você disse / Eu vi" diz "Tudo é como você disse", ou a diferença que o cartão espera);
- a conferência das regras passa em todas as combinações: hoje 17 fatos, 12 perguntas (4 com tela), 51 regras, 212.064 combinações possíveis de fatos e 391.709.412 com as respostas; toda pergunta tem sempre uma recomendação, nenhuma regra sem uso, nada recomendado a publicar, fazer merge ou push sozinho sem testes: **OK**;
- o layout é medido sem nenhuma falha a 1366 e 1024 px (zero em 709 telas e estados dos dois mockups e do componente, no fim da rodada 12; `assets/layout.md`);
- **o tempo até o primeiro resultado útil** é medido no conjunto de teste e com as primeiras pessoas que importarem projetos de verdade: de escolher o projeto até "Ativar projeto", de "Ativar projeto" até o aviso, e o tempo e o custo da sonda em dez repositórios de teste (#598). Hoje não é medido; os "uns dez minutos" dos mockups e os 10 a 15 minutos da sonda são estimativas;
- as perguntas que as pessoas fazem ao Oráculo não apontam nenhuma tela confusa: a tela com mais perguntas por visita é reescrita primeiro.

## Fora do escopo

- A reorganização do menu inteiro além do que o R22 diz (#478, parado): os nomes das áreas, Inbox e Discovery continuam dois itens.
- O que sai da importação e fica nas configurações do projeto com bons padrões: os tiles de workflow, como o trabalho é documentado, rigor da revisão, capturas de tela, orçamento por issue; CI como pergunta (é lido).
- Os estados de erro de acesso, de CLI e de push: como hoje, não redesenhados.
- Trazer as skills da própria pessoa para os agentes do Craftorio (#592): a importação só as lê, para entender.
- O Git Flow completo no motor (`release/x` e as correções voltando): a #588 deixa para uma issue posterior.

## Contradições entre as fontes

Vale a palavra mais nova do dono, e isso é dito aqui.

1. **Telas ou conversa**: um chat pedido para comparar (18:05) → as telas com o balão (19:18). *Vale a mais nova*; o chat fica como registro.
2. **As perguntas**: as telas dos prompts 1 a 9 → quatro perguntas, o resto preenchido (19:15) → aprovadas e congeladas (20:20). *Vale a mais nova.*
3. **Liberdade sem testes**: sem testes, a IA pergunta antes do merge (14:20), e o mockup que proibia recomendá-lo → "a pessoa PODE escolher" (19:40). *Vale a mais nova*: a regra vale para a recomendação; o `regras.json` v2 já deixa a pessoa escolher, falta a frase do Oráculo.
4. **Um projeto que não fica no ar**: decidido às 19:40 → as telas congeladas às 20:20 sem isso (a proposta da rodada 12 foi desfeita). *Não é uma contradição do dono*: as issues (#595, #607) dizem que foi "decidido depois que o mockup foi congelado"; é um requisito (R8) que as telas ainda não mostram.
5. **O rosto do Oráculo**: 50% maior, balão saindo do lado (18:50) → numa tela larga, maior e no centro, em cima do balão; na estreita, como estava (19:18). *Vale a mais nova.*
6. **Onde o Oráculo mora na Home**: uma coluna na Home (rodada 10) → sem coluna; o rosto dele no pé da barra, um painel rápido e uma tela (20:57, 21:00). *Vale a mais nova.*
7. **A sonda**: lançada por uma linha marcada no "Tudo certo?" (prompt 13) → um modal depois de "Ativar projeto" (19:50) → uma execução de um workflow, não uma tela própria (20:25). *Vale a mais nova.*
8. **"Arrumar agora"** (15:02) → "Priorizar no Roadmap", nada começa sozinho (19:10). *Vale a mais nova.*
9. **O app abre na Home**: sempre (20:50) → a primeira vez no dia na Home, depois onde a pessoa estava (20:55). *Vale a mais nova.*
10. **A palavra em português para merge** → "merge" (19:55). *Vale a mais nova*; o push: a rodada 13 trocou "enviar" por "push" em nove frases da importação congelada; o dono não disse se fica (pergunta em aberto 2).
11. **Um time no Bitbucket**: o `regras.json` recomenda "sozinho" e esconde o time; o conjunto de teste espera "time" (UC-32). *Não resolvido.*
12. **Poucos testes e o push**: o prompt 1 disse que a mudança espera a pessoa; as regras aprovadas recomendam "Vai sozinha" quando a produção não publica nada e há testes, poucos inclusive (UC-01). *A aprovação é mais nova*; dito aqui porque o prompt 1 nunca foi desdito em palavras.
13. **Quem trabalha sozinho e a `develop`**: o desenho do Git Flow (regras v1) → o jeito simples, sem branch de release (18:50) → "branches de ambiente" para uma pessoa e para times (18:58). *Vale a mais nova*; o `regras.json` v2 segue isso.

## Perguntas em aberto

1. **"Como as pessoas recebem uma versão nova?"**: as opções dela, como se reconhece um projeto assim, e quando ela entra nas telas congeladas (UC-05).
2. **"Push" na importação aprovada**: a rodada 13 escreveu "push" no lugar de "enviar" em nove frases; e os nomes do menu como estão hoje ("Caixa de entrada", "Descoberta", "Releases").
3. **As notas**: a escala de A a E com uma palavra (proposta, não confirmada em palavras); se a nota inteira de Testes pode descer um passo depois de uma sonda (rodada 11).
4. **Os tetos da sonda** de tempo e custo (estimativas em `assets/sonda.md`), a agenda semanal dela como sugestão, e o ícone dela (o `monitor-check` do kit, ou o `radar` do Lucide).
5. **A resposta curta no painel das execuções** (até três opções curtas): proposta na rodada 13, não confirmada.
6. **Um time no Bitbucket ou em outro servidor git**: sozinho, como dizem as regras, ou time, como esperam o conjunto de teste e o UC-32? Quem abre o pull request ali?
7. **Produção que é uma tag, não uma branch** (a `main` atualiza um ambiente de teste, a tag publica: UC-14): o que o "Tudo certo?" diz.
8. **Um time que faz push direto na `main`** e quer que a IA faça o mesmo (UC-10): permitido, ou sempre pull request?
9. **"Em data fixa" a cada duas semanas** (UC-17): a tela só oferece "Toda {dia}".
10. **"Poucos testes" = menos de 10 arquivos de teste**: um limite da rodada de desenho, nunca decidido.
11. **Quando os próprios arquivos do projeto discordam**: arquivos e histórico vencem nos fatos, o lado mais cuidadoso nas permissões (regra do conjunto de teste). É a regra do dono?
12. **Um repositório que já declara o seu jeito de trabalhar** (UC-36): a #607 mantém o comportamento de hoje (o manifesto vence); mostrar no "Tudo certo?" ou perguntar como sempre?
13. **Alguém que só aprova** (UC-06), **uma suíte já vermelha** (UC-37), **fork não permitido** (UC-30): os casos de uso propõem uma regra para cada um; nenhuma está decidida.
14. **Metas**: o tempo até "Ativar projeto", até o aviso, e quanto dos 120 repositórios acertar.
15. **O "até lá" de `engine-gaps.pt-BR.md`**: o que cada tela mostra enquanto falta a parte dela no motor (uma proposta daquele documento).
16. **As telas ainda sem issue**: o painel com notas, a oferta e o relatório da sonda, o ícone e o painel das execuções ao vivo, o painel e a tela do Oráculo, a barra (os back ends deles têm issues; `engine-gaps.pt-BR.md` 3.4, 5.1, 5.8, 6.1 a 6.7).
