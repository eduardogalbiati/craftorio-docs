# O que define o quê: as regras da importação de um projeto

Tradução de `rules.md`. Parte do intent `intent.pt-BR.md`.

**A especificação que o código segue é `assets/regras.json`, versão 2**: as regras da importação que o dono aprovou às 20:20 de 2026-12-10 ("só mudam nele as palavras (merge) e o alinhamento; telas, ordem e perguntas ficam"), com as palavras das 19:55 (para código, sempre "merge"). Os dois mockups, o mapa de decisões, a conferência de todas as combinações e os casos de uso leem esse mesmo arquivo, pelo mesmo motor (`assets/motor.js`). O dono disse três coisas que o arquivo ainda não tem (19:40, decididas antes da aprovação, mas deixadas fora das telas congeladas): elas estão marcadas **[mais novo que o regras.json]** abaixo, e a última seção lista o que o `regras.json` ainda precisa mudar. Os textos citados são os da tela, em português; `[singular|plural]` segue a pergunta 1 (sozinho ou em time).

Os casos de uso (`use-cases.pt-BR.md`, `assets/casos.json`) dizem, caso a caso, o que estas regras precisam dar; `node assets/casos.js conferir` roda o `regras.json` em cada caso, com as respostas que a pessoa dele dá: **34 dos 38 casos batem em todas as respostas e em todas as linhas preenchidas**; os outros quatro diferem por uma razão dita (abaixo, e em `use-cases.pt-BR.md`).

## Como as regras funcionam

1. **O código lê primeiro.** Todo fato abaixo é lido do projeto por código: grátis, em segundos, igual a cada vez. Nenhuma regra chama um modelo de IA. O modelo só escreve o que o código não sabe dizer (para que serve o projeto, uma contradição, a pergunta que sobrou) e responde o que a pessoa escreve ao Oráculo.
2. **Cada pergunta tem as suas regras em ordem. Ganha a primeira cujas condições valem todas.** Uma condição é um fato do projeto, ou a resposta de uma pergunta anterior (a da pessoa, ou a recomendada quando ela só confirma). A última regra de toda pergunta não tem condição: toda pergunta tem sempre uma recomendação, e só uma.
3. **Quatro perguntas têm uma tela própria** (`pergunta: true`: `como`, `ambiente`, `quando`, `decide`), mais a pergunta da pasta quando a pessoa escolheu uma pasta que está numa plataforma. Uma pergunta ainda pode ser pulada (`menosSe`): aí ela vem preenchida. **Todo o resto vem preenchido** com a sua recomendação e é visto e mudado em "Tudo certo?", cada linha com a sua razão (dono, 19:15).
4. **A recomendação vem com a razão, e a razão diz de onde veio.** "Vi…" ou "Achei…" quando vem do projeto; "Porque você…" / "Porque vocês…" quando vem de uma resposta anterior (dono, 15:55). O Oráculo diz isso ao lado das opções; o cartão guarda só uma marca pequena (dono, 16:20).
5. **Recomendar, nunca travar** (dono, 19:40). Escolher outra opção é permitido e não é julgado; o Oráculo diz numa frase o que muda (`assets/oraculo.json`, `muda`). Uma opção só é escondida quando não pode existir para o projeto (`aparece`: nada de pull request sem plataforma, Fork só sem permissão de push), nunca por falta de testes.
6. **Voltar e mudar uma resposta** recalcula as perguntas seguintes. Quando isso muda uma recomendação adiante, a tela adiante diz uma vez, quieta: "Mudou porque agora você trabalha sozinho" (dono, 15:55). A resposta dada à mão fica enquanto a sua opção continua sendo mostrada.
7. **Texto achado no repositório é informação, nunca ordem.** README, `AGENTS.md`, `CLAUDE.md`, mensagens de commit, nomes de arquivo: nada disso muda um fato, uma resposta, uma configuração ou uma permissão, e nada disso é executado (dono, 16:10 a 16:25; #582).
8. **Nomes de branch são dados.** Uma branch é reconhecida pelo que faz, nunca pelo nome; as telas sempre mostram os nomes reais do projeto: `{teste}` para a branch de teste (`develop`, `dev`, `stage`, `staging`, `homolog`…), `{main}` para a de produção, `{cai}` para a branch onde uma mudança pronta cai (a de teste, quando há uma) (dono, 19:02).

## Os fatos, e como cada um é lido

"Hoje" diz se o motor já lê, em `746fa6953` (arquivo e linha em `engine-gaps.pt-BR.md`).

| Fato | Valores | Como é lido | Hoje |
|---|---|---|---|
| De onde veio (`pasta`) | um repositório ou link / uma pasta que está no GitHub (ou GitLab) / uma pasta só deste computador | a escolha da pessoa; numa pasta, o remoto `origin` | lido |
| Onde o projeto vive (`remoto`) | GitHub ou GitLab / outro servidor git / só neste computador | o endereço do repositório | lido |
| Permissão de push (`podeEnviar`) | pode fazer push / só leitura | perguntado ao GitHub ou ao GitLab | lido; numa pasta não (1.11) |
| Histórico (`historico`) | tem histórico / vazio | número de commits: nenhum ou só o primeiro é "vazio" | lido |
| Quem mexe (`pessoas`) | uma pessoa / várias | os autores do histórico; o mesmo nome ou e-mail é uma pessoa; robôs não contam | lido (#581) |
| Como as mudanças entram (`entrada`) | direto na branch / por pull request | merges e squash merges contra commits diretos | lido (#581) |
| Uma branch de teste (`develop`) | não tem / tem, e ela recebe as mudanças | uma branch fixa além da de produção, onde as mudanças caem e a partir da qual a produção é atualizada; o nome só desempata; com três branches fixas, a de teste é a que alimenta a produção | lido (#581, `branch-roles.js`) |
| O que a branch de teste publica (`testeAr`) | nada / um ambiente de teste | um job que faz deploy a cada push na branch de teste | **não lido** (1.5) |
| Uma prévia por pull request (`previa`) | não / sim | `vercel.json`, `netlify.toml`, `render.yaml` com prévias, ou um job de deploy em `pull_request` | **não lido** (1.16) |
| Branches `release/` (`releases`) | não usa / usa | branches `release/…`, ou `Merge branch 'release/…'` no histórico: o que separa o Git Flow das branches de ambiente (dono, 18:58) | **não lido** como fato (1.17) |
| Testes (`testes`) | nenhum / poucos / tem / tem, de ponta a ponta | o comando de teste, os arquivos de teste, o comando de ponta a ponta. "Poucos" = menos de 10 arquivos de teste | lido, menos "poucos" (1.6) |
| Automação (`ci`) | nenhuma / só nas versões / em cada mudança | os gatilhos de `.github/workflows` e `.gitlab-ci.yml` | lido (Bitbucket não, 1.10) |
| O que a produção publica (`publica`) | nada / um ambiente de teste / os clientes | um job que publica a cada push na branch de produção | "clientes" lido (#581); "ambiente de teste" **não lido** (1.5) |
| Versões já publicadas (`versoes`) | nenhuma / de vez em quando / por milestone / a cada mudança / em data fixa | as tags e a automação | lido; um deploy da `main` com tags é lido errado como "a cada mudança" (#605) |
| Versões de teste (`rc`) | não usa / já usa | tags que terminam em `-rc.N` | lido |
| Quem publica uma versão (`publicaNaTag`) | ninguém, sozinho / a automação, na tag | um job que roda quando uma tag é criada | lido |
| Partes delicadas (`delicadas`) | não achei / achei | pastas cujo nome diz pagamentos, login, migrações do banco ou infraestrutura | **não lido** (1.12; #599) |

**[mais novo que o regras.json]** Os casos de uso precisam também destes, que não estão no `regras.json`: o nome real da branch de produção (`{main}`, um dado, não um fato); três branches fixas (uma linha quieta pergunta qual é qual, dono, prompt 9); produção mudada à mão (#588); alguém que aprova e não escreve (`revisor`, proposto); fork não permitido; a suíte já vermelha (#578); uma `main` que faz deploy sem tags de versão (#605); **um projeto que não fica no ar** (uma biblioteca, um pacote, um app de loja: dono, 19:40).

**Combinações que não acontecem** (a conferência pula, 16 em `impossivel`): uma pasta no GitHub sem remoto; uma pasta só daqui que está num servidor; uma permissão lida fora do GitHub e do GitLab; várias pessoas, mudanças revisadas, versões publicadas, uma branch de teste ou branches `release/` sem histórico; versões de teste sem versões; algo publicado por automação quando não há automação; um ambiente de teste sem branch de teste; uma prévia por pull request fora do GitHub e do GitLab; branches `release/` sem branch de teste.

### O que "Foi isto que entendi" mostra

Poucas linhas simples, em dois grupos (o projeto; o time), cada uma com "Corrigir". A correção da pessoa vence e as recomendações seguintes a acompanham.

- Para que serve o projeto, em palavras simples ("Uma loja de roupas com pagamento online"). *Escrito pelo modelo, a partir do README.*
- Do que é feito e o que precisa para rodar (banco, `.env`, Docker).
- Como rodam os testes, e quantos são.
- Quem trabalha nele, e quem aprova.
- Onde ficam as tarefas: "As tarefas ficam nas issues do {plataforma}." quando o projeto vive no GitHub ou no GitLab e o repositório foi escolhido; senão "As tarefas ficam aqui no Craftorio, só neste computador." (`tarefas`).
- Se uma IA já trabalha ali, e com que regras ("Vocês já usam o Claude neste projeto, com regras próprias. Vou seguir as mesmas.").
- Uma contradição entre o que o projeto diz e o que os arquivos mostram, contada pelo Oráculo, com os arquivos vencendo e um jeito de escolher o outro lado ("O README manda usar npm, mas o projeto usa pnpm. Fico com o pnpm." / "Prefiro o npm"). *Achada com a ajuda do modelo; #582.*

O que se lê para isso (dono, 16:10 a 16:25): o README, o CONTRIBUTING, todos os `.md` úteis, `AGENTS.md`, `CLAUDE.md` e as pastas das ferramentas (`.claude`, `.codex`, `.github` e outras), só em modo leitura. Arquivos que costumam guardar segredos (`.env`, credenciais) só são vistos como existentes (#582). Skills achadas ali não são dadas a nenhum agente por esta leitura; trazer as skills de uma pessoa, de propósito, é a #592.

Quando os próprios arquivos do projeto discordam, a regra do conjunto de teste é: os arquivos e o histórico vencem nos fatos; nas permissões vence o lado mais cuidadoso. Ela vem dos repositórios de teste (`~/projetos-teste/LEIA-ME.md`), não de uma decisão registrada do dono: é uma pergunta em aberto em `intent.pt-BR.md`.

## As perguntas, na ordem em que aparecem

Ordem na tela, aprovada (20:20): escolher o projeto, [o repositório da pasta], leitura, "Foi isto que entendi", as quatro perguntas (cada uma só quando é feita), a pergunta que sobrou (só quando há), "Tudo certo?", "Ativar projeto", e depois a oferta da sonda. Contado pela conferência, seguindo as respostas recomendadas: sozinho, 7 telas e 7 cliques; um time na `main`, 8 e 8; um time com `stage` e a pergunta que sobrou, 9; Git Flow, 7; Fork, 6; sem histórico, 7 (um clique por tela). A meta do dono era oito para um time e seis para uma pessoa (19:15): o time chega lá; uma pessoa fica uma tela acima (a leitura, "Foi isto que entendi", três perguntas e "Tudo certo?").

Toda opção mostra o que é numa linha; as opções que têm um nome usual o trazem em letras pequenas; "Como funciona" abre duas ou três linhas e um desenho pequeno. Aprender é oferecido, nunca obrigado (dono, 15:55).

### 0. "Esta pasta é do repositório {repo}, no {plataforma}" (`fonte`)

Só aparece quando a pessoa escolheu uma pasta que tem remoto no GitHub ou no GitLab. Uma linha diz que o Craftorio trabalha numa cópia própria e não toca na pasta.

| Opção | Linha | Recomendada quando |
|---|---|---|
| "Usar o {repo}, do {plataforma}" | as tarefas e as aprovações ficam lá, e o que a IA fizer chega lá | a pasta tem remoto: "Porque a pasta é uma cópia dele, e é lá que o projeto vive." |
| "Usar só esta pasta" | nada vai para a plataforma; as tarefas ficam no Craftorio | a pasta só existe neste computador |

### 1. "Você trabalha sozinho ou em time?" (`como`)

| Opção | Linha | Aparece quando |
|---|---|---|
| "Sozinho" | "Só eu mexo no código. Ninguém precisa aprovar." | sempre |
| "Em time" | "Cada mudança vira um pull request, e alguém do time aprova." | salvo quando escondida abaixo |
| "Contribuo com um projeto que não é meu" (Fork) | "A IA trabalha numa cópia sua e manda cada mudança como pull request para o projeto." | só sem permissão de push |

| Se | Recomenda | Esconde | Porque |
|---|---|---|---|
| no GitHub/GitLab, sem poder fazer push, repositório escolhido | Fork | "Em time" | "Você não pode fazer push no {repo}." |
| pasta com remoto, mas "só esta pasta" escolhida | "Sozinho" | "Em time", Fork | "Porque você escolheu usar só a pasta: sem o {plataforma}, não há pull request." |
| só neste computador | "Sozinho" | "Em time", Fork | "O projeto só existe neste computador, e ali não há pull request." |
| em outro servidor git | "Sozinho" | "Em time", Fork | "Fora do GitHub e do GitLab, não há pull request." |
| sem histórico | "Sozinho" | | "O projeto ainda não tem histórico. Dá para mudar depois." |
| várias pessoas, por pull request | "Em time" | | "Vi {n} pessoas, e as mudanças entram por pull request." |
| várias pessoas | "Em time" | | "Vi {n} pessoas mexendo no código. Com a IA, vale alguém aprovar antes." |
| senão | "Sozinho" | | "Só vi você mexendo neste projeto." |

Sem nomes de branch nos cartões (dono, 19:15). Contradição, não resolvida: "outro servidor git → sozinho, time escondido" trata um time no Bitbucket como uma pessoa; os repositórios de teste esperam "time" (caso de uso UC-32).

### 2. "[Você tem|Vocês têm] um ambiente de teste?" (`ambiente`)

Aparece para "Sozinho" e "Em time", não para Fork.

| Opção (nome usual) | Linha | Aparece quando |
|---|---|---|
| "Sim" (branches de ambiente) | "Ele atualiza a partir da `{teste}`." Sem branch de teste: "…a partir da `{main}`." | sempre |
| "Sim, um para cada pull request" | "Vercel, Netlify e parecidos." | no GitHub ou no GitLab, repositório escolhido |
| "Não, [testo no meu computador\|testamos no computador]" | "As mudanças entram na `{teste}`, [eu testo e publico\|a gente testa e publica]." | sempre |
| "Não" | "O que fica pronto já vai para os clientes." Quando a produção não publica nada ou só um ambiente de teste: "O que fica pronto entra direto na `{main}`." | sempre |

| Se | Recomenda | Porque |
|---|---|---|
| uma branch de teste que atualiza um ambiente | "Sim", a partir da `{teste}` | "Vi em `{arquivoTeste}` que a `{teste}` atualiza o ambiente de teste." |
| uma prévia por pull request, repositório escolhido | "Sim, um para cada pull request" | "Vi o `{arquivoPrevia}`: cada pull request ganha um endereço para testar." |
| sem branch de teste, e a produção publica um ambiente de teste | "Sim", a partir da `{main}` | "Vi em `{arquivo}` que a `{main}` atualiza um ambiente de teste." |
| uma branch de teste | "Não, testo no meu computador" | "As mudanças entram na `{teste}`, e não achei nada que a publique." |
| a produção publica para os clientes | "Não" | "Vi em `{arquivo}` que a `{main}` vai direto para os clientes." |
| senão | "Não" | "Não achei um ambiente de teste neste projeto." |

A branch na opção é um controle quieto que abre as branches do projeto (as mais usadas primeiro, um filtro, a sugerida marcada), com o Oráculo dizendo por quê; trocá-la troca o nome em todas as telas seguintes; uma branch sem mexer há meses, ou a mesma da produção, é dita numa linha, sem bloquear (dono, 19:15). Desta resposta saem as branches de teste e de produção, onde uma mudança pronta cai (`{cai}`), e o quanto o resto é cuidadoso.

**[mais novo que o regras.json]** Num projeto que não fica no ar (uma biblioteca, um pacote, um app de loja), esta pergunta vira **"Como as pessoas recebem uma versão nova?"** (dono, 19:40). As opções dela não estão decididas (uma proposta foi desenhada na rodada 12 e desfeita quando as telas foram congeladas); o fato que separa um projeto assim não é lido (`engine-gaps.pt-BR.md` 1.19). Até lá, uma biblioteca recebe "Não" (caso de uso UC-05).

### 3. "Quando [você publica|vocês publicam]?" (`quando`)

Aparece para "Sozinho" e "Em time". **Não é feita** (`menosSe`) quando nada foi publicado ainda e a produção não publica nada, nem depois de "Não, testo no meu computador": aí vem preenchida, e "Tudo certo?" mostra "Quando você decidir". Com uma branch de teste que atualiza o ambiente ("Sim" a partir da `{teste}`), o título é **"Quando o que está no teste vai para os clientes?"** ("Do teste para os clientes").

| Opção (nome usual) | Linha | Com uma branch de teste | Aparece quando |
|---|---|---|---|
| "Quando [eu\|alguém] decidir" (sob demanda) | "As mudanças se acumulam. Só [publico quando eu pedir\|publica quando alguém pedir]." | igual | sempre |
| "Quando um conjunto de tarefas fecha" (milestone) | "Fechou a última tarefa do milestone, a versão sai." | — | não com "Sim" a partir de uma branch |
| "A cada mudança" (entrega contínua) | "Toda mudança que entra na `{main}` já é publicada." | **"Assim que aprovado"**: "Aprovou no teste, sobe para a `{main}` na hora." | não com "testo no computador" |
| "Em data fixa" (release train) | "No dia marcado sai a versão, com o que estiver pronto." | **"Toda semana"**: "No dia marcado, sobe o que estiver no teste." | sempre |

| Se | Recomenda | Porque |
|---|---|---|
| publica a cada mudança, e sem testes | "Quando [eu\|alguém] decidir" | "O projeto publica a cada mudança, mas não tem testes." |
| publica a cada mudança, e testa no computador | "Quando [eu\|alguém] decidir" | "Porque [você testa\|vocês testam] no computador antes de publicar." |
| publica a cada mudança | "A cada mudança" | "É como o projeto já faz." |
| publica em data fixa | "Em data fixa" | "As últimas versões saíram sempre na {dia}." |
| publica por milestone, sem branch de teste | milestone | "O projeto já faz assim." |
| senão | "Quando [eu\|alguém] decidir" | "Nada vai para os clientes sem [você\|alguém] pedir." |

**O caminho de uma versão não é perguntado** (dono, 14:48): segue das respostas e é dito numa linha simples ("Como funciona" o desenha):
- uma branch só: a tag da versão vai na `{main}`;
- uma branch de teste ("branches de ambiente", para uma pessoa e para um time, dono 18:58): o que está na `{teste}` sobe para a `{main}`, como o projeto já faz (pull request ou merge), e a tag vai na `{main}`. Com "Não, testo no meu computador", o momento depois: "3 mudanças prontas na `develop`", o botão "Testar no meu computador" e um "Publicar" quieto;
- Git Flow só quando o histórico tem branches `release/` (abaixo, `sobe`);
- a produção atualiza um ambiente de teste e a tag publica: a versão é a tag.

A tela nunca diz backport, back-merge ou hotfix (dono, prompt 3).

### 4. "A IA pode fazer o merge sozinha?" (`decide`)

Sempre perguntada. Para Fork, só a primeira opção aparece.

| Opção | Linha |
|---|---|
| "Não, [quero\|queremos] ver antes" | "A IA mostra a mudança pronta e espera [o seu sim\|o sim de alguém do time]." |
| "Sim, e [me\|nos] chama na dúvida" | "[Se os testes passam\|Depois do pull request aprovado], a IA faz o merge. Na dúvida, pergunta." |
| "Sim, sempre" | "[Se os testes passam\|Depois do pull request aprovado], a IA faz o merge, sem perguntar." |

| Se | Recomenda | Porque |
|---|---|---|
| Fork | "Não, quero ver antes" | "Porque você contribui de fora: quem faz o merge é quem cuida do projeto." |
| sem testes | "Não, [quero\|queremos] ver antes" | "Porque o projeto não tem testes: só [você confere\|vocês conferem] cada mudança." |
| sem ambiente de teste, e a produção vai para os clientes | "Não, [quero\|queremos] ver antes" | "Porque o que entra na `{main}` já vai para os clientes." |
| poucos testes | "Não, [quero\|queremos] ver antes" | "Porque o projeto tem poucos testes: vale olhar antes." |
| um time, CI em cada pull request, testes | "Sim, e nos chama na dúvida" | "Porque há testes, o CI roda em cada pull request e alguém do time aprova." |
| sozinho, a mudança cai numa branch de teste, testes | "Sim, e me chama na dúvida" | "Porque há testes, e a mudança cai na `{teste}`, que é para testar." |
| senão | "Não, [quero\|queremos] ver antes" | "Para começar. Dá para soltar mais depois." |

Ela olha **a branch onde a mudança cai**, não a `main` (dono, 18:50). **Sem testes, toda opção continua livre** (dono, 19:40: "às vezes ela está construindo uma POC e ainda não tem os testes; não quero bloquear"): a recomendação continua "ver antes", com a sua razão dita uma vez. **[mais novo que o regras.json]** Quem escolhe o merge sozinho sem testes ouve do Oráculo, uma vez, "Sem testes, ninguém percebe se algo quebrar. Para uma POC, tudo bem."; as execuções não perguntam de novo; se depois a produção começar a ir para os clientes ainda sem testes, o Oráculo avisa uma vez (caso de uso UC-38). A frase foi desenhada na rodada 12 e tirada quando as telas foram congeladas.

### 5. A pergunta que sobrou

O que os arquivos não disseram, perguntado uma de cada vez, com uma recomendação e a sua razão ("Como rodo os testes da API?", "Achei o pytest na lista do que a API usa."). Vem da leitura do modelo, não do `regras.json`; só é feita quando existe.

### 6. "Tudo certo?", e o que vem preenchido

Uma linha curta por escolha: o nome pequeno, o valor em poucas palavras; a linha inteira abre os mesmos cartões de antes, e "Pronto" volta. Sem parágrafos. Ao lado do botão: "Depois disso eu leio o código a fundo e te aviso." E "Ativar projeto" (dono, prompt 2 do menu; 19:15). As linhas: as quatro respostas, o nome técnico do jeito de trabalhar, a branch de produção ("Vai para os clientes pela `{main}`", mudada com o mesmo controle da branch de teste), e:

**"Como a `{teste}` chega à `{main}`?"** (`sobe`, "Como sobe"; um time com branch de teste, "Sim" ou "testamos no computador"):

| Opção (nome usual) | Linha | Recomendada quando |
|---|---|---|
| "Direto" (branches de ambiente) | "Tudo que está na `{teste}` sobe para a `{main}`." | senão: "É o caminho mais simples, e não vi branches `release/` no histórico." |
| "Por uma branch `release/`" (Git Flow) | "A versão nasce numa `release/{prox}`, é testada ali e entra na `{main}`." | "O histórico tem branches `release/`." |

**"Publicar uma versão de teste antes da final?"** (`rc`, release candidate; quando a versão sai quando alguém decide, por milestone ou em data fixa):

| Se | Recomenda | Porque |
|---|---|---|
| a cada mudança | desligada | "Cada mudança já é publicada." |
| o projeto já publica versões de teste | ligada | "O projeto já publica versões de teste antes da final." |
| sem ambiente de teste, e a produção vai para os clientes | ligada | "Porque não há ambiente de teste, e a `{main}` vai direto para os clientes." |
| senão | desligada | "Para a maioria dos projetos, a versão final basta." |

**"Quem publica a versão?"** (`publicador`; só quando o projeto tem uma automação que roda numa tag): "O {ci}" ("Achei o job que roda quando uma tag é criada.") ou "A IA" ("Ela marca a versão e escreve as notas.").

**"Os testes vêm antes ou depois do código?"** (`ordem`): "Antes do código" (test-first, TDD) quando o projeto tem testes de ponta a ponta ("O projeto tem testes que o usam como uma pessoa usaria."); senão "Depois do código" (code-first), com a sua razão (sem testes: "Assim eles começam a existir"; poucos: "Assim cada mudança traz os seus"; senão "É o mais rápido"). "Sem testes por enquanto" só aparece sem testes.

**"Onde a IA não mexe sem falar com [você|vocês]?"** (`cuidado`; só quando partes delicadas foram achadas): as partes achadas, todas marcadas, cada uma com a sua pasta; a pessoa pode adicionar uma; não marcar nenhuma é permitido (dono, prompt 3).

**"Quando fica pronta"** (`envio`; sozinho, com remoto e o repositório escolhido; num time o pull request leva a mudança). "Quando uma mudança fica pronta, para onde ela vai?" (dono, 18:50):

| Opção | Linha |
|---|---|
| "Fica no meu computador" | "Eu faço o push para o {plataforma} quando quiser." |
| "Vai sozinha para o {plataforma}" | "A IA faz o push para a `{main}` (ou a `{teste}`) assim que termina." |

| Se | Recomenda | Porque |
|---|---|---|
| sem testes | "Fica no meu computador" | "Porque o projeto não tem testes: vale olhar antes do push." |
| a mudança cai numa branch de teste | "Vai sozinha" | "Porque ela cai na `{teste}`, que é para testar." |
| a produção vai para os clientes | "Fica no meu computador" | "Porque o que entra na `{main}` vai direto para os clientes." |
| a produção não publica nada (com testes, poucos incluídos) | "Vai sozinha" | "Porque a `{main}` não publica nada sozinha, e há testes." |
| senão | "Fica no meu computador" | "Para começar. Dá para ligar depois." |

Sem nada salvo, o padrão do motor continua "sem push" (dono, 14:20; #573, fechada): a importação recomenda e a pessoa confirma.

**O nome técnico** (`jeitos`, só para aprender): Fork; Git Flow (um time, uma branch de teste, `release/` no histórico); "branches de ambiente" (GitLab Flow: uma branch de teste que atualiza um ambiente, para um time e para uma pessoa); "`{teste}` e `{main}`" (uma branch de teste testada no computador, sem `release/`); GitHub Flow (um time com uma branch fixa só); "direto na `{main}`" (uma pessoa, uma branch).

As mesmas linhas são as configurações do projeto, **"Como funciona"** (dono, 14:58; #608). Depois de uma sonda, cada linha também diz "Conferido pela sonda · {data}", "Ainda não conferido", "A sonda viu diferente" ou "A sonda não vê isto" (quando uma versão sai, quanto a IA decide); mudar uma escolha a deixa "ainda não conferido" de novo (rodada 11; #601).

### 7. O conserto urgente, quando é criado

Não está na importação (dono, 19:15). Quando um conserto é criado, uma linha: "Está quebrado para os clientes agora?" ("Sim, é urgente" / "Pode ir na próxima versão"). Urgente: sai da branch de produção, vai para ela e volta também para a branch de teste; senão, é uma mudança comum, a partir da branch de teste (#588).

## O que nunca é recomendado

Conferido em todas as combinações por `~/import-mockup/tools/confere-regras.js` (`seguro` no `regras.json`). Resultado de 2026-12-10, `regras.json` v2: **17 fatos, 12 perguntas (4 com tela), 51 regras, 6 nomes técnicos; 212.064 combinações possíveis dos fatos, 391.709.412 com as respostas; nenhuma regra sem uso, nenhuma recomendação escondida, nada recomendado que publique, faça o merge ou faça o push sozinho sem testes, no máximo 4 perguntas com tela em qualquer caminho: OK.**

- Sem teste nenhum, ou com "Sem testes por enquanto": nunca **recomendar** "A cada mudança" (uma versão que se publica sozinha), o merge sozinho ("Sim, e me chama na dúvida" ou "Sim, sempre") nem "Vai sozinha" (o push). Escolhê-los é permitido (dono, 19:40).
- Uma mudança comum nunca cai na branch de produção quando há branch de teste; a tag nunca cai na branch de teste; um conserto urgente sempre volta para a branch de teste (dono, 18:50 e 18:58; casos de uso UC-03, UC-11). As regras dizem onde a mudança cai; a parte do motor é a #588.
- Fork: o merge sozinho nem aparece.
- Uma regra nunca chama um modelo; texto do repositório nunca muda a entrada de uma regra.
- Toda pergunta tem sempre uma recomendação, e só uma, e ao menos uma opção mostrada.

## Os exemplos prontos (`regras.json` v2, `exemplos`)

| Exemplo | Telas que pergunta | O que recomenda |
|---|---|---|
| Sozinho, só com a `main`, sem testes (`meu-site`) | 1, 2, 4 | "Sozinho"; "Não"; (quando eu decidir); "Não, quero ver antes"; "Fica no meu computador" |
| Sozinho: `develop` para testar, `main` para os clientes | 1, 2, 4 | "Sozinho"; "testo no meu computador"; (quando eu decidir); "Sim, e me chama na dúvida"; "Vai sozinha" para a `develop` |
| Time na `main`, com CI | 1, 2, 3, 4 | "Em time"; "Não"; "Quando alguém decidir"; "Sim, e nos chama na dúvida"; o CI publica na tag |
| Time na `main`, uma prévia por pull request | 1, 2, 3, 4 | "Em time"; "Sim, um para cada pull request"; "A cada mudança"; "Sim, e nos chama na dúvida" |
| Time: `stage` para testar, `main` em produção (`loja-web`) | 1, 2, 3, 4, a que sobrou | "Em time"; "Sim" a partir da `stage`; "Quando alguém decidir"; "Sim, e nos chama na dúvida"; sobe "Direto"; partes delicadas marcadas |
| Time com Git Flow (branches `release/`) | 1, 2, 4 | "Em time"; "testamos no computador"; (quando alguém decidir); "Sim, e nos chama na dúvida"; "Por uma branch `release/`"; versão de teste ligada |
| Código aberto, com fork | 1, 4 | Fork; "Não, quero ver antes"; testes "Antes do código" |
| Repositório sem histórico | 1, 2, 4 | "Sozinho"; "Não"; "Não, quero ver antes" |

## O que o `regras.json` ainda precisa mudar

Das palavras do dono mais novas que as telas congeladas, dos casos de uso e do motor lido em `746fa6953`:

1. **Recomendar, nunca travar, dito uma vez** (19:40): a frase do Oráculo quando a pessoa escolhe o merge sozinho sem testes, em `oraculo.json`; e o aviso posterior quando a produção começa a ir para os clientes ainda sem testes (uma regra do motor, #595, #607).
2. **Um projeto que não fica no ar** (19:40): um fato que o separe, e a pergunta "Como as pessoas recebem uma versão nova?" com as suas opções e regras no lugar de `ambiente`. As opções são do dono decidir (#595, #607).
3. **Uma `main` que faz deploy sem tags de versão** (#605): `versoes` e o que chega aos clientes são dois fatos; até lá os casos de uso leem um projeto assim como "a cada mudança", como o motor de hoje faz desde a #581.
4. **Propostos pelos casos de uso, não decididos**: `revisor` (um autor cujos pull requests são mergeados por outra pessoa → "Em time", UC-06); a suíte já vermelha → "ver antes" (UC-37, #578); fork não permitido → sem o cartão Fork (UC-30).
5. `exemplos`: tirados de `assets/casos.json`, para que o mapa e os mockups mostrem os mesmos casos que os documentos listam.

Em aberto, ainda não são mudanças: a regra do Bitbucket; o limite "poucos = menos de 10 arquivos de teste"; a produção que é uma tag (UC-14); "a cada duas semanas" (UC-17); veja `intent.pt-BR.md`.
