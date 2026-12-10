# O que define o quê: as regras da importação de um projeto

Fonte: `rules.md` (inglês). Parte do intent `intent.pt-BR.md`.

**A especificação que o código segue é `assets/regras.json`** (versão 1, copiada em 10/12/2026 da pasta do mockup, como estava às 18:19). Os dois mockups e o mapa de decisões leem esse mesmo arquivo. Depois disso o dono decidiu mais (`decisoes-do-dono.md`, 18:50 a 19:15): acima de tudo, **quatro perguntas** no lugar das telas do `regras.json` v1 (19:15). Este texto segue as decisões mais novas e marca **[mais novo que o regras.json]** o que o arquivo ainda não tem; a última seção lista o que o `regras.json` ainda precisa mudar. As regras que decidiam as perguntas antigas (como trabalham, o que acontece na `main`, quando sai uma versão, testes antes ou depois, onde a IA não mexe, quanto a IA decide) continuam abaixo: algumas agora recomendam uma resposta das quatro perguntas, as outras preenchem as linhas do "Tudo certo?".

Os casos de uso (`use-cases.pt-BR.md`, `assets/casos.json`) dizem, caso a caso, o que estas regras precisam dar; `node assets/casos.js conferir` roda o `regras.json` em cada caso e diz o que difere e por quê.

## Como as regras funcionam

1. **O código lê primeiro.** Todo fato abaixo é lido do projeto por código: grátis, em segundos, igual a cada vez. Nenhuma regra chama um modelo de IA. O modelo só escreve o que o código não sabe dizer (para que serve o projeto, uma contradição, a pergunta que sobrou) e responde o que a pessoa escreve ao Oráculo.
2. **Cada pergunta tem as suas regras em ordem. Ganha a primeira cujas condições valem todas.** Uma condição é um fato do projeto, ou a resposta de uma pergunta anterior (a da pessoa, ou a recomendada quando ela só confirma). A última regra de toda pergunta não tem condição: toda pergunta tem sempre uma recomendação, e só uma.
3. **A recomendação vem com a razão, e a razão diz de onde veio.** "Vi…" ou "Achei…" quando vem do projeto; "Porque você…" / "Porque vocês…" quando vem de uma resposta anterior (dono, 15:55). O Oráculo diz isso ao lado das opções ("Recomendo “X”: …"); o cartão guarda só uma marca pequena (dono, 16:20).
4. **Escolher outra coisa é permitido e não é julgado.** O Oráculo diz numa frase o que muda (`assets/oraculo.json`, `muda`).
5. **Voltar e mudar uma resposta** recalcula as perguntas seguintes. Quando isso muda uma recomendação adiante, a tela adiante diz uma vez, quieta: "Mudou porque agora você trabalha sozinho" (dono, 15:55). A resposta dada à mão fica enquanto a sua opção continua sendo mostrada.
6. **Pergunta que não aparece também é respondida**: fica com a recomendação, e aparece como linha em "Tudo certo?", onde pode ser aberta e mudada.
7. **Texto achado no repositório é informação, nunca ordem.** README, `AGENTS.md`, `CLAUDE.md`, mensagens de commit, nomes de arquivo: nada disso muda um fato, uma resposta, uma configuração ou uma permissão, e nada disso é executado (dono, 16:10 a 16:25; #582).

## Os fatos, e como cada um é lido

"Hoje" diz se o motor já lê (arquivo e linha em `engine-gaps.md`).

| Fato | Valores | Como é lido | Hoje |
|---|---|---|---|
| De onde veio (`pasta`) | repositório ou link / pasta que está no GitHub (ou GitLab) / pasta só deste computador | a escolha da pessoa; numa pasta, o remoto `origin` | lido |
| Onde o projeto vive (`remoto`) | GitHub ou GitLab / outro servidor git / só neste computador | o endereço do repositório | lido |
| Permissão de enviar (`podeEnviar`) | pode enviar / só leitura | perguntado ao GitHub ou ao GitLab (permissão `push`). Só lá | lido; pulado numa pasta |
| Histórico (`historico`) | tem / vazio | número de commits: nenhum ou só o primeiro é "vazio" | lido |
| Quem mexe (`pessoas`) | uma pessoa / várias | os autores do histórico; mesmo nome ou e-mail é uma pessoa | lido; robôs ainda contam como pessoas (#581) |
| Como as mudanças entram (`entrada`) | direto na branch / revisadas antes | merges contra commits diretos de quem faz os merges | lido; squash é lido como "direto" (#581) |
| Branch `develop` (`develop`) | não tem / tem, e recebe as mudanças | uma branch `develop` ou `dev`, e os merges recentes caem nela | **novo** (hoje só a lista de branches) |
| Testes (`testes`) | nenhum / poucos / tem / tem, de ponta a ponta | o comando de teste, os arquivos de teste, o comando de ponta a ponta. "Poucos" = menos de 10 arquivos de teste | lido, menos "poucos" (**novo**) |
| Automação (`ci`) | nenhuma / só nas versões / em cada mudança | os gatilhos de `.github/workflows` e `.gitlab-ci.yml` | lido (Bitbucket não) |
| O que a main publica (`publica`) | nada / um ambiente de teste / os clientes | um job que publica a cada push na branch principal | "clientes" lido de forma estreita; "ambiente de teste" **novo** |
| Versões já publicadas (`versoes`) | nenhuma / de vez em quando / por marco / a cada mudança / em data fixa | as tags e a automação | lido |
| Versões de teste (`rc`) | não usa / já usa | tags que terminam em `-rc.N` | lido |
| Quem publica a versão (`publicaNaTag`) | ninguém, sozinho / a automação, na tag | um job que roda quando uma tag é criada | lido |
| Partes delicadas (`delicadas`) | não achei / achei | pastas cujo nome diz pagamentos, login, migrações do banco ou infraestrutura | **novo** |

**[mais novo que o regras.json]** As decisões do dono das 18:50 às 19:15 e os casos de uso precisam destas leituras, que ainda não estão no `regras.json`:

| Fato | Valores | Como é lido |
|---|---|---|
| A branch de teste (`teste`) e se ela atualiza um ambiente (`testeAmbiente`) | nenhuma / uma branch, pelo nome real (`develop`, `dev`, `stage`, `staging`, `homolog`…), com ou sem ambiente | pelo que a branch faz, nunca pelo nome: as mudanças caem nela, um deploy roda nela para um endereço de teste, a produção a recebe (dono, 19:02) |
| A branch de produção (`producao`) | a principal, ou outra (`prod`, `production`) | a branch em que roda o deploy de produção, ou que só recebe a de teste |
| Uma prévia por pull request (`previa`) | não / sim | `vercel.json`, `netlify.toml`, ou os deploys da plataforma nos pull requests |
| Branches `release/` no histórico (`releaseBranches`) | não / sim | branches `release/…` juntadas na principal: aí o jeito é o Git Flow (dono, 18:58) |
| Três branches fixas (`tresRamos`) | não / sim | três branches longas com deploys; uma linha quieta pergunta qual é qual (dono, prompt 9) |
| Produção mudada à mão (`divergiu`) | não / sim | commits na branch de produção que a de teste não tem (#588) |
| Alguém aprova sem escrever (`revisor`) | não / sim | um autor, e pull requests juntados por outra pessoa |
| Fork não permitido (`forkProibido`) | não / sim | lido só na plataforma |
| A suíte já falha (`suiteVermelha`) | não / sim | os testes ficam vermelhos na principal como está (#578) |

**Combinações que não acontecem** (a conferência pula): pasta no GitHub sem remoto; pasta só daqui que está num servidor; permissão lida fora do GitHub e do GitLab; várias pessoas, mudanças revisadas ou versões publicadas sem histórico; versão de teste sem versão; algo publicado por automação sem automação; marcos, versão a cada mudança ou em data fixa sem automação.

### O que "Foi isto que entendi" mostra

Poucas linhas simples, em dois grupos (o projeto; o time), cada uma com "Corrigir". A correção da pessoa vence e as recomendações seguintes a acompanham.

- Para que serve o projeto, em palavras simples ("Uma loja de roupas com pagamento online"). *Escrito pelo modelo, a partir do README.*
- Do que é feito e o que precisa para rodar (banco, `.env`, Docker).
- Como rodam os testes, e quantos são.
- Quem trabalha nele, e quem aprova.
- Onde ficam as tarefas (linha `tarefas`, abaixo).
- Se uma IA já trabalha ali, e com que regras ("Vocês já usam o Claude neste projeto, com regras próprias. Vou seguir as mesmas.").
- Uma contradição entre o que o projeto diz e o que os arquivos mostram, contada pelo Oráculo, com os arquivos vencendo e um jeito de escolher o outro lado ("O README manda usar npm, mas o projeto usa pnpm. Fico com o pnpm." / "Prefiro o npm"). *Achada com a ajuda do modelo; #582.*

O que se lê para isso (dono, 16:10 a 16:25): o README, o CONTRIBUTING, todos os `.md` úteis, `AGENTS.md`, `CLAUDE.md` e as pastas das ferramentas (`.claude`, `.codex`, `.github` e outras), só em modo leitura. Arquivos que costumam guardar segredos (`.env`, credenciais) só são vistos como existentes (#582).

Quando os próprios arquivos do projeto discordam, a regra do conjunto de teste é: os arquivos e o histórico vencem nos fatos (comandos, gerenciador, pasta, versão da linguagem, branch); nas permissões vence o lado mais cuidadoso (a regra que o time escreveu para a IA, ou o pull request quando texto e histórico discordam). Essa regra vem dos repositórios de teste (`~/projetos-teste/LEIA-ME.md`), não de uma decisão registrada do dono: está nas perguntas em aberto de `intent.pt-BR.md`.

## As perguntas, na ordem em que aparecem

Ordem na tela (dono, 19:15, com o que veio antes): abertura, escolher o projeto, [o repositório da pasta], leitura, "Foi isto que entendi", **as quatro perguntas**, a pergunta que sobrou (só quando há), "Tudo certo?", "Ativar projeto". A meta: oito telas no máximo para um time e seis para quem trabalha sozinho (19:15). O conserto urgente não está aqui: é perguntado quando um conserto é criado (abaixo).

Toda opção mostra o que é numa linha; as opções que têm um nome usual o trazem em letras pequenas; "Como funciona" abre duas ou três linhas e um desenho pequeno. Aprender é oferecido, nunca obrigado (dono, 15:55).

### 1. "Esta pasta é do repositório {repo}, no {plataforma}" (`fonte`)

Só aparece quando a pessoa escolheu uma pasta que tem remoto no GitHub ou no GitLab (dono, 15:55: "uma pasta que já está no GitHub confundiu"). Uma linha diz que o Craftorio trabalha numa cópia própria e não toca na pasta.

| Opção | O que é |
|---|---|
| "Usar o {repo}, do {plataforma}" | as tarefas e as aprovações ficam lá, e o que a IA fizer chega lá |
| "Usar só esta pasta" | nada vai para a plataforma; as tarefas ficam no Craftorio |

| Se | Recomenda | Porque |
|---|---|---|
| a pasta tem remoto | usar o repositório | "Porque a pasta é uma cópia dele, e é lá que o projeto vive." |
| a pasta só existe aqui | a pasta | "Esta pasta só existe neste computador." |
| senão | o repositório | "Você escolheu o repositório." |

### 2. Onde ficam as tarefas (`tarefas`): uma linha de "Foi isto que entendi"

| Se | Diz | Porque |
|---|---|---|
| no GitHub ou GitLab, e o repositório foi escolhido | "As tarefas ficam nas issues do {plataforma}." | "O projeto vive no {plataforma}." |
| senão | "As tarefas ficam aqui no Craftorio, só neste computador." | "Sem GitHub nem GitLab, não há onde criar issues." |

### 3. "Você trabalha sozinho ou em time?" (`time`) **[mais novo que o regras.json]**

Dois cartões, sem nome de branch neles (dono, 19:15). O nome técnico do jeito de trabalhar (GitHub Flow, Git Flow, "branches de ambiente") vai para o "Tudo certo?" e o "Como funciona".

| Opção | Linha |
|---|---|
| "Sozinho" | a IA trabalha com você, e a mudança cai na sua branch |
| "Em time" | cada mudança vira um pull request: alguém olha e aprova antes de entrar |

A recomendação vem das regras de `como` do `regras.json` v1 (a tabela abaixo), lidas como dois cartões: "sozinho" e "sozinho com `develop`" → "Sozinho"; "time com a `main`" e "time com `develop`" → "Em time"; Fork → nenhum dos dois: a pessoa contribui com o projeto de outros (onde isso aparece é pergunta em aberto; casos UC-23 e UC-30). Mais novo que a tabela: um autor cujos pull requests são juntados por outra pessoa recomenda "Em time" (caso UC-06, proposto).

| Opção | Linha | Aparece quando |
|---|---|---|
| "Trabalho sozinho" | tudo vai direto para a `main` | sempre (salvo escondida abaixo) |
| "Trabalho sozinho, com `develop` e `main`" | tudo vai para a `develop`; a versão leva para a `main` | **[mais novo que o regras.json]** o cartão já vem assim quando o projeto tem `develop`; sem ela, um "Ajustar" quieto dentro do cartão "Trabalho sozinho" oferece (dono, 18:50). Nunca um quarto cartão (dono, prompt 2) |
| "Em time, com a `main`" (GitHub Flow) | cada mudança vira um pull request: alguém olha e aprova antes de entrar na `main` | sempre (salvo escondida) |
| "Em time, com `develop` e `main`" (Git Flow) | as mudanças aprovadas entram na `develop`; a versão leva para a `main` | sempre (salvo escondida) |
| "Contribuo com um projeto que não é meu" (Fork) | a IA trabalha numa cópia sua e propõe cada mudança a quem cuida do projeto | só quando a pessoa não pode enviar para o repositório |

"Pull request" é explicado em palavras simples só na primeira vez em que aparece, no cartão "Em time, com a `main`" (dono, prompt 2 do menu).

| Se | Recomenda | Esconde | Porque |
|---|---|---|---|
| GitHub/GitLab, sem poder enviar, repositório escolhido | Fork | os cartões de time e sozinho-com-`develop` | "Você não pode enviar para o {repo}." |
| pasta com remoto, mas "só esta pasta" escolhida | sozinho | cartões de time, fork | "Porque você escolheu usar só a pasta: sem o {plataforma}, não há onde alguém aprovar." |
| só neste computador | sozinho | cartões de time, fork | "O projeto só existe neste computador, e ali não há onde alguém aprovar." |
| outro servidor git | sozinho | cartões de time, fork | "Fora do GitHub e do GitLab, não há onde alguém aprovar." |
| sem histórico | sozinho | | "O projeto ainda não tem histórico. Comece simples; dá para mudar depois." |
| várias pessoas e `develop` | time com `develop` e `main` | | "Vi {n} pessoas, e as mudanças entram pela `develop`." (dono, prompt 2 do menu: a razão diz o que aponta para a `develop`) |
| várias pessoas, revisadas | time com a `main` | | "Vi {n} pessoas, e cada mudança é aprovada antes de entrar na `main`." |
| várias pessoas | time com a `main` | | "Vi {n} pessoas enviando direto para a `main`. Com a IA, vale alguém aprovar antes." |
| `develop` | sozinho, com `develop` e `main` | | "Só vi você, e as mudanças passam pela `develop`." |
| senão | sozinho | | "Não vi mais ninguém mexendo neste projeto." |

Contradição, não resolvida: a regra "outro servidor git → sozinho, cartões de time escondidos" trata um time no Bitbucket como uma pessoa; os repositórios de teste esperam "time" ali (19 casos). Veja as perguntas em aberto.

### 4. "Vocês têm um ambiente de teste?" (`ambiente`) **[mais novo que o regras.json]**

No lugar de "O que acontece quando algo entra na `main`?" (dono, 19:15). Não aparece para Fork.

| Opção | Linha |
|---|---|
| "Sim." | Ele atualiza a partir da `{teste}`. (a branch real do projeto; um lugar para o link dele, opcional) |
| "Sim, um para cada pull request." | Vercel, Netlify e parecidos. Não aparece quando o projeto não tem remoto. |
| "Não, testo no meu computador." | As mudanças se juntam na `{develop}`, eu testo e publico. |
| "Não." | O que fica pronto já vai para os clientes. |

| Se | Recomenda | Porque |
|---|---|---|
| uma prévia por pull request | um para cada pull request | "Vi o `{arquivo}`." |
| uma branch de teste que atualiza um ambiente | sim, a partir dela | "Vi em `{arquivo}`." |
| a principal publica num ambiente de teste | sim, a partir da principal | "Vi em `{arquivo}`." |
| uma branch de teste sem ambiente | não, testo no meu computador | "As mudanças se juntam na `{develop}` e nada a publica." |
| a principal publica para os clientes | não, vai para os clientes | "Vi em `{arquivo}`." |
| senão | não, testo no meu computador | "Não achei nada no projeto que publique sozinho." |

Desta resposta saem a branch de teste e a de produção, se uma mudança pronta pode ir sozinha, e o quanto o resto é cuidadoso (19:15). A branch em "Ele atualiza a partir da `{teste}`" é um controle quieto que abre as branches do projeto (as mais usadas primeiro, um filtro, a sugerida marcada), e o Oráculo diz por quê; trocá-la troca o nome em todas as telas seguintes; uma branch que parece engano (sem mexer há meses, ou a mesma da produção) é dita numa linha, sem bloquear. Com três branches fixas, uma linha quieta pergunta qual é a de teste e qual a de produção.

As regras que leem a principal na v1 (`main`, abaixo) são a terceira e a quinta linha desta tabela:

| Opção | Linha |
|---|---|
| "Nada" | a `main` só guarda o código; publicar é outro passo |
| "Vai para um ambiente de teste" | uma cópia do projeto se atualiza para o time experimentar |
| "Vai direto para os clientes" | quem usa o projeto recebe a mudança em seguida |

| Se | Recomenda | Porque |
|---|---|---|
| a main publica para os clientes | clientes | "Vi em `{arquivo}`." |
| a main publica num ambiente de teste | ambiente de teste | "Vi em `{arquivo}`." |
| senão | nada | "Não achei nada no projeto que publique sozinho." |

### 5. "Quando vocês publicam?" (`publica`) **[mais novo que o regras.json]**

Segue a pergunta 4 (dono, 19:15). **Não é feita quando nada foi publicado ainda** (`versoes` = nenhuma): o "Tudo certo?" mostra "Quando eu decidir". Não aparece para Fork.

| Pergunta 4 | Título | Opções |
|---|---|---|
| um ambiente de teste (de uma branch, ou por pull request) | "Quando o que está no teste vai para os clientes?" | "Quando alguém decidir" / "Toda semana" / "Assim que aprovado" |
| sem ambiente de teste | "Quando vocês publicam?" | "Quando eu decidir" / "Quando um conjunto de tarefas fecha" (milestone) / "A cada mudança" / "Em data fixa" (release train) |

| Se | Recomenda (com ambiente / sem) |
|---|---|
| publica a cada mudança, e sem testes | quando alguém decidir / quando eu decidir ("O projeto publica a cada mudança, mas não tem testes.") |
| publica a cada mudança | assim que aprovado / a cada mudança ("É como o projeto já faz.") |
| publica em data fixa | toda semana / data fixa ("As últimas versões saíram sempre na {dia}.") |
| publica por milestone | quando alguém decidir / milestone ("O projeto já faz assim.") |
| senão | quando alguém decidir / quando eu decidir ("Nada sai sem você pedir.") |

Na v1 a mesma pergunta é `quando` ("Quando sai uma versão?"), feita sempre:

**"Quando sai uma versão?"** (`quando`)

| Opção (nome usual) | Linha | Aparece quando |
|---|---|---|
| "Quando eu decidir" (sob demanda) | as mudanças se acumulam; a versão sai quando você pede | sempre |
| "Quando um conjunto de tarefas fecha" (milestone) | você agrupa as tarefas de uma versão; fechou a última, ela sai | sempre |
| "A cada mudança que entra" (entrega contínua) | toda mudança que entra na `main` vira versão | sozinho (direto na `main`) ou time com a `main` |
| "Em data fixa" (release train) | no dia marcado sai a versão com o que estiver pronto; escolher mostra o dia | sempre |

| Se | Recomenda | Porque |
|---|---|---|
| publica a cada mudança, e sem testes | quando eu decidir | "O projeto publica a cada mudança, mas não tem testes." |
| publica a cada mudança, e trabalha com `develop` | quando eu decidir | "Porque você trabalha / vocês trabalham com `develop`." |
| publica a cada mudança | a cada mudança | "É como o projeto já faz." |
| publica em data fixa | data fixa | "As últimas versões saíram sempre na {dia}." |
| publica por marco | milestone | "O projeto já faz assim." |
| resposta: a `main` vai para os clientes | quando eu decidir | "Porque o que entra na `main` vai direto para os clientes." |
| senão | quando eu decidir | "Nada sai sem você pedir." |

**O caminho de uma versão não é perguntado** (dono, 14:48): segue das respostas e é dito numa linha simples, com um desenho pequeno só se for mais claro:
- uma branch só: "a versão sai da `{main}`";
- uma branch de teste (sozinho ou time; "branches de ambiente", dono 18:58): o que está na de teste sobe para a de produção, como o projeto já faz (pull request ou merge), e a tag vai na de produção. É o caminho recomendado num time com `develop`. Com "Não, testo no meu computador", o momento depois: "3 mudanças prontas na `develop`", o botão "Testar no meu computador" e um "Publicar" quieto;
- Git Flow, só quando o histórico mostra branches `release/` (18:58): "nasce uma branch `release/1.4.0` da `develop`, ela é testada e corrigida ali, entra na `main` e as correções voltam para a `develop`". A `develop` nunca entra direto na `main`;
- a principal atualiza um ambiente de teste e a tag publica: a versão é a tag.

A tela nunca diz backport, back-merge ou hotfix (dono, prompt 3).

### 6. "A IA pode juntar o código sozinha?" (`juntar`) **[mais novo que o regras.json]**

Não aparece para Fork. Opções: "Não, me mostra antes" / "Sim" (se "Só me chama na dúvida" fica é pergunta em aberto).

| Se | Recomenda | Porque |
|---|---|---|
| sem testes, ou poucos | não | "Porque o projeto não tem testes: só você confere / vocês conferem cada mudança." |
| a suíte já falha | não | "Os testes já falham na `{main}`, então “passou” não diz nada ainda." |
| a mudança cai numa branch que vai para os clientes | não | "Porque o que entra na `{main}` vai direto para os clientes." |
| time, automação em cada mudança, testes | sim | "Porque há testes, a automação confere cada mudança e alguém do time aprova." |
| senão | não | "Para começar. Dá para soltar mais depois." |

Mais novo que a v1: olha **a branch onde a mudança cai** (dono, 18:50); então um time cujas mudanças caem na branch de teste recebe "sim" mesmo quando a produção vai para os clientes. Na v1 é `decide` ("Quanto a IA decide sozinha?"):

| Opção | Linha | Aparece quando |
|---|---|---|
| "Me mostra antes de juntar" | a IA mostra a mudança pronta e espera o seu sim (ou o de alguém do time) | sempre |
| "Só me chama na dúvida" | se os testes passam (ou depois de aprovada) a IA junta; na dúvida, pergunta | menos no Fork |
| "Segue sozinha" | se os testes passam (ou depois de aprovada) a IA junta sem perguntar | menos no Fork |

| Se | Recomenda | Porque |
|---|---|---|
| resposta: Fork | me mostra | "Porque você contribui de fora: quem junta é quem cuida do projeto." |
| sem testes | me mostra | "Porque o projeto não tem testes: só você confere / vocês conferem cada mudança." |
| resposta: a `main` vai para os clientes | me mostra | "Porque o que entra na `main` vai direto para os clientes." |
| poucos testes | me mostra | "Porque o projeto tem poucos testes: vale olhar antes." |
| time, automação em cada mudança, com testes | só na dúvida | "Porque há testes, a automação confere cada mudança e alguém do time aprova." |
| senão | me mostra | "Para começar. Dá para soltar mais depois." |

### 7. A pergunta que sobrou

O que os arquivos não disseram, perguntado uma de cada vez, com recomendação e razão, no jeito da entrevista de hoje ("Como rodo os testes da API?", "Achei o pytest na lista do que a API usa."). Vem da leitura do modelo, não do `regras.json`; só aparece quando existe.

### 8. "Tudo certo?", e o que vem preenchido

Uma linha curta por escolha: o nome pequeno, o valor em poucas palavras ("Em time, com `develop` e `main`", "Espera aprovação", "Quando você decidir", "Pagamentos, login e mais 2"); a linha inteira abre a escolha, e "Pronto" devolve. Sem parágrafos. Ao lado do botão: "Depois disso eu leio o código a fundo e te aviso." E "Ativar projeto" (dono, prompt 2 do menu). **[mais novo que o regras.json]** Ganha a linha "Quando fica pronta". As mesmas linhas são as configurações do projeto, "Como funciona" (dono, 14:58).

**[mais novo que o regras.json]** Traz as quatro respostas e tudo o que está abaixo, cada linha com a sua razão, abrindo os mesmos cartões de antes (dono, 19:15); o nome técnico do jeito de trabalhar; e a branch de produção, mudada com o mesmo controle da branch de teste ("Vai para os clientes pela `main`"). O que não deu para descobrir e é necessário continua sendo perguntado.

#### "Quando fica pronta" (`envio`)

Decidida às 18:50 como pergunta; uma linha preenchida desde as 19:15. Para quem trabalha sozinho com remoto; num time o pull request leva a mudança ("O pull request leva"); sem remoto, "Não há para onde enviar". 

| Opção | O que é |
|---|---|
| "Fica no meu computador" | a mudança é juntada neste computador e não é enviada |
| "Vai sozinha para o GitHub" (ou GitLab) | a mudança é juntada e enviada |

A recomendação olha para **a branch onde a mudança cai**, e não para a `main`:

| Se | Recomenda |
|---|---|
| a mudança cai na `develop`, e a `develop` é usada para ver e testar | vai sozinha |
| a mudança cai na `main`, a `main` não publica, e o projeto tem testes | vai sozinha |
| a mudança cai na `main` e a `main` vai para os clientes | fica no computador |
| o projeto não tem testes | fica no computador |

As razões que o Oráculo diz ainda não foram escritas. Casos que a tabela do dono não cobre (em aberto): `main` que vai para um ambiente de teste; `develop` que existe mas não é usada para testar; projeto com poucos testes (prompt 1: com poucos testes a mudança espera a pessoa enviar); pasta em que a pessoa escolheu "só esta pasta". Sem nada salvo, o padrão do motor continua "não envia" (dono, 14:20; #573): a recomendação acima é o que a importação propõe, e a pessoa confirma.

#### Testes antes ou depois do código (`ordem`)

Voltou do wizard de hoje (dono, 15:55). Pode dividir a tela se for mais calmo.

| Opção | Linha | Aparece quando |
|---|---|---|
| "Antes do código" (test-first, TDD) | a IA escreve o teste a partir da tarefa, e então o código até passar | sempre |
| "Depois do código" (code-first) | a IA escreve o código e, junto, os testes dele | sempre |
| "Sem testes por enquanto" | a IA só muda o código; quem confere é você | só quando o projeto não tem testes |

| Se | Recomenda | Porque |
|---|---|---|
| tem testes de ponta a ponta | antes | "O projeto tem testes que o usam como uma pessoa usaria." |
| sem testes | depois | "Não achei testes. Assim eles começam a existir, com cada mudança." |
| poucos testes | depois | "O projeto tem poucos testes. Assim cada mudança traz os seus." |
| senão | depois | "É o mais rápido, e os testes acompanham cada mudança." |

#### Onde a IA não mexe (`cuidado`)

Uma linha preenchida; os cartões dela abrem a partir do "Tudo certo?". As partes achadas (pagamentos, login, migrações do banco, infraestrutura) vêm marcadas, cada uma com a pasta em letras pequenas; a pessoa pode adicionar uma; não marcar nenhuma é permitido (dono, prompt 3). Sem nada achado, a linha diz isso e abre os mesmos cartões para adicionar uma.

| Se | Recomenda | Porque |
|---|---|---|
| partes achadas | todas marcadas | "Achei estas partes no código." |
| senão | nenhuma | "Não achei pagamentos, login nem banco neste projeto." |

#### Versão de teste antes da final (`rc`)

"Publicar uma versão de teste antes da final" (release candidate), uma linha preenchida, que aparece salvo quando a versão sai a cada mudança:

| Se | Recomenda | Porque |
|---|---|---|
| resposta: a cada mudança | desligada | "Cada mudança já é uma versão." |
| o projeto já publica versões de teste | ligada | "O projeto já publica versões de teste antes da final." |
| resposta: a `main` vai para os clientes | ligada | "Porque a `main` vai direto para os clientes." |
| senão | desligada | "Para a maioria dos projetos, a versão final basta." |

**Quem publica** (`publicador`): confirmado, não perguntado, e só aparece quando o projeto já tem uma automação que roda na tag ("O GitHub Actions de vocês publica quando a tag é criada", com "Corrigir"). Senão fica preenchido: "A IA marca a versão e escreve as notas." (dono, prompt 2).

**[mais novo que o regras.json]** Os casos de uso esperam a versão de teste ligada só quando o projeto já publica versões de teste; a regra "a `main` vai para os clientes → ligada" é pergunta em aberto (15 casos diferem, `node assets/casos.js conferir`).

### 9. O conserto urgente, quando é criado **[mais novo que o regras.json]**

Não está na importação (dono, 19:15). Quando um conserto é criado, uma linha: "Está quebrado para os clientes agora?" ("Sim, é urgente" / "Pode ir na próxima versão"). Urgente: sai da branch de produção, entra nela e volta também para a de teste; senão, é uma mudança comum, a partir da de teste (#588).

## O que nunca é recomendado

Conferido em todas as combinações por `tools/confere-regras.js` (na pasta do mockup):

- Sem teste nenhum no projeto, ou com a resposta "Sem testes por enquanto": nunca "A cada mudança que entra" (versão que se publica sozinha), nunca "Só me chama na dúvida" nem "Segue sozinha" (juntar sozinha).
- **[mais novo que o regras.json]** Sem testes: nunca "Vai sozinha para o GitHub" (dono, 18:50). Ainda não está na conferência.
- **[mais novo que o regras.json]** Uma mudança comum nunca cai na branch de produção quando há branch de teste; a tag nunca cai na de teste; um conserto urgente sempre volta para a de teste (dono, 18:50 e 18:58; casos UC-03, UC-11).
- Fork: juntar sozinha nem aparece.
- Uma regra nunca chama modelo; texto do repositório nunca muda a entrada de uma regra.
- Toda pergunta tem sempre uma recomendação e ao menos uma opção mostrada; nenhuma regra fica sem uso.

O resultado de 10/12/2026 (v5 das regras, rodado de novo para este intent) está em `intent.pt-BR.md`, "Como vamos saber que funciona".

## Os exemplos prontos (como o `regras.json` dá hoje)

| Exemplo | Telas por onde passa | O que recomenda |
|---|---|---|
| Sozinho, sem testes | como, `main`, versão, testes, decide | sozinho; nada na `main`; quando eu decidir; sem versão de teste; testes depois; me mostra |
| Time na `main`, com CI | como, `main`, versão, testes, decide | time com a `main`; nada; quando eu decidir; a automação publica na tag; testes depois; só na dúvida |
| Git Flow, site publicado da `main` | todas, mais onde não mexe e a pergunta que sobrou | time com `develop` e `main`; clientes; quando eu decidir; versão de teste ligada; testes depois; partes marcadas; me mostra |
| Código aberto, com fork | como, testes, decide | Fork; testes antes; me mostra |
| Repositório sem histórico | nome, como, `main`, versão, testes, decide | sozinho; nada; quando eu decidir; testes depois; me mostra |

Pedido no prompt 9 e ainda fora do `regras.json`: **sozinho, `develop` para testar, `main` para os clientes**.

## O que o `regras.json` ainda precisa mudar

Das decisões do dono das 18:50 às 19:15 (`decisoes-do-dono.md`) e dos casos de uso (`use-cases.pt-BR.md`):

1. **As quatro perguntas** no lugar de `como`, `main`, `quando`, `rc`, `ordem`, `cuidado`, `decide` como telas: `time`, `ambiente`, `publica`, `juntar`, com as opções e regras acima; as outras viram linhas preenchidas do "Tudo certo?", com as regras como estão.
2. **Os fatos novos**: a branch de teste e se ela atualiza um ambiente, a branch de produção, uma prévia por pull request, branches `release/`, três branches fixas, produção mudada à mão, alguém que aprova sem escrever, fork não permitido, a suíte já falhando. Cada um reconhecido pelo que faz, nunca pelo nome (19:02).
3. `ambiente`: a opção "um para cada pull request" escondida sem remoto; a branch mostrada pelo nome real, com o controle.
4. `publica`: não feita quando nada foi publicado; as opções seguem `ambiente`.
5. `juntar`: pela branch onde a mudança cai; "sem testes, poucos testes ou suíte vermelha → não".
6. `envio` como linha preenchida, `curto` = "Quando fica pronta", pela branch onde a mudança cai; `seguro`: "sem testes → nunca vai sozinha".
7. Os caminhos de uma versão: branches de ambiente (promover a de teste), Git Flow só com `release/` no histórico, a tag como produção; o desenho de "sozinho com `develop`" é o jeito simples, não o do Git Flow.
8. `exemplos`: tirados de `assets/casos.json`, para que o mapa e os mockups mostrem os mesmos casos que os documentos listam.
9. `assets/oraculo.json`: uma frase `muda` para cada opção nova, e perguntas prontas para as quatro perguntas.

Em aberto, ainda não são mudanças: a regra do Bitbucket, o limite "poucos = menos de 10 arquivos de teste", a regra da versão de teste, onde fica o Fork (veja `intent.pt-BR.md`).
