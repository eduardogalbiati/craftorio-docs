---
item: 2026-12-10-project-import
issue: null
doc_stage: intent
status: draft             # aguardando o aceite do product owner
author: Claude (Code session), from the owner's decisions of 2026-12-10
approver: Eduardo Galbiati (product owner)
date: 2026-12-10
source: intent.md (English)
depends_on:
  - eduardogalbiati/craftorio#574   # epic: projects unlike Craftorio work well from the first run
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#574
  - eduardogalbiati/craftorio#581
  - eduardogalbiati/craftorio#582
  - eduardogalbiati/craftorio#573
  - eduardogalbiati/craftorio#588
  - eduardogalbiati/craftorio#575
  - eduardogalbiati/craftorio#576
  - eduardogalbiati/craftorio#577
  - eduardogalbiati/craftorio#578
  - eduardogalbiati/craftorio#579
  - eduardogalbiati/craftorio#584
  - eduardogalbiati/craftorio#583
  - eduardogalbiati/craftorio#454
prs: []
release: null
roadmap: null
state_note: "The design is being closed: decided by the owner on 2026-12-10 in rounds from 14:20 to 19:15 (the four questions). The mockups still show the questions before 19:15; the use cases (use-cases.md) are how the screens will be checked."
type: feature
---

# Importar um projeto: a pessoa diz como trabalha, e o Craftorio acerta desde a primeira execução

As falas do dono tiradas dos prompts das rodadas estavam traduzidas para o inglês e aqui voltam ao português (não são literais); as de `decisoes-do-dono.md` são as palavras dele. As regras do que define o quê estão em `rules.pt-BR.md`; os casos de uso, cada um com o seu número, respostas, caminhos e prova, em `use-cases.pt-BR.md` (escrito a partir de `assets/casos.json`), e como eles conferem as telas e o motor, em `validation.md`; o que as telas prometem e o motor ainda não faz, em `engine-gaps.md`; os mockups, o arquivo de regras e o mapa, em `assets/` (veja `assets/README.md`).

## Por quê

Importar um projeto é onde o Craftorio aprende como um time trabalha: onde uma mudança cai, como sai uma versão, o que não pode ser mexido, quanto a IA pode decidir. Tudo depois depende disso. Hoje é um wizard num modal: técnico, e fácil de atravessar sem olhar.

O dono (10/12/2026): "Esse processo de configurar o projeto é fundamental para garantir a experiência e a qualidade do Craftorio. […] é o momento em que a pessoa precisa gastar um tempo para que depois tudo funcione bem." E: "Esse onboarding, além de configurar o projeto, vai ensinar toda a forma que o Craftorio consegue trabalhar."

O Craftorio é feito com o Craftorio, então alguns padrões só valem por causa da nossa arquitetura. Testada em projetos diferentes do nosso (#574, #581), a importação lê um time como uma pessoa, a `develop` como `main` e um deploy como nada, e uma mudança pode entrar sem teste onde cada push chega aos clientes. O dono: "nada que só funcione por causa da nossa arquitetura vira padrão dos outros" (14:20). Para quem traz um projeto diferente do nosso, a importação e os primeiros minutos depois dela são a primeira experiência.

## O que muda

Cada requisito diz a decisão do dono por trás dele (horário de 10/12/2026, de `decisoes-do-dono.md`, ou a rodada do mockup em que ele disse).

**R1. Fora do modal, e obrigatória.** A importação ocupa a tela inteira. O projeto não fica ativo enquanto ela não terminar. A pessoa pode sair: o projeto aparece na lista como "Falta configurar", com "Continuar", e segue de onde parou. Voltar nunca perde uma resposta. *(14:43; prompts 1 e 3)*

**R2. Preparada, sem pressa.** Uma abertura curta diz o que vai acontecer, mais ou menos quanto leva e que se faz uma vez por projeto ("Leva poucos minutos e se faz uma vez só por projeto. É o que faz o resto funcionar depois."). As esperas são calmas e verdadeiras: acolhedoras e adultas, sem ponto de exclamação, sem progresso falso, sem nada que alongue a espera de propósito; mostra o que está sendo lido de verdade ("Lendo o histórico: 1.240 commits"). *(14:48: "tenha paciência, isso aqui você só vai fazer uma vez, então faça bem feito"; prompt 2)*

**R3. Escolher o projeto.** GitHub e GitLab primeiro, com os repositórios da pessoa e um filtro, como hoje; qualquer link git; uma pasta deste computador é o caminho secundário; um projeto novo vazio é um link quieto. Uma pasta que tem remoto diz isso com clareza ("Esta pasta é do repositório acme/loja-web, no GitHub") e recomenda usar esse repositório; uma linha diz que o Craftorio trabalha numa cópia própria e não toca na pasta. *(15:55; prompts 1 e 5)*

**R4. O código lê primeiro; a IA só no que o código não sabe; o resto é perguntado.** A leitura é grátis e leva segundos; o que sobra é perguntado uma pergunta de cada vez, sempre com recomendação e razão. A importação lê também o README, o CONTRIBUTING, todos os `.md` úteis, `AGENTS.md`, `CLAUDE.md` e as pastas das ferramentas (`.claude`, `.codex`, `.github` e outras), só em modo leitura, e nunca obedece ao que está escrito neles. *(prompt 1; 16:10 a 16:25; #581, #582)*

**R5. "Foi isto que entendi".** Poucas linhas simples, agrupadas (o projeto; o time), cada uma com "Corrigir": primeiro para que serve o projeto ("Uma loja de roupas com pagamento online"); do que é feito e o que precisa para rodar; como rodam os testes; quem trabalha e quem aprova; onde ficam as tarefas; as regras do time (`AGENTS.md`, estilo, idioma), e se uma IA já trabalha ali ("Vocês já usam o Claude neste projeto, com regras próprias. Vou seguir as mesmas."). Uma contradição é contada pelo Oráculo, e a pessoa pode escolher o outro lado ("O README manda usar npm, mas o projeto usa pnpm. Fico com o pnpm."). *(prompts 1, 3 e 6)*

**R6. Quatro perguntas, e não mais.** Na importação entra só o que muda o dia a dia; a exceção se pergunta na hora em que acontece. As palavras que todo desenvolvedor usa; uma pessoa cansada entende na primeira leitura. As quatro perguntas são R7 a R10; todo o resto vem preenchido (R11). A meta: oito telas no máximo para um time e seis para quem trabalha sozinho. Isso substitui as telas de antes do jeito de trabalhar (três cartões e "Ajustar"), do que acontece na `main`, de para onde vai a mudança pronta, de como sai uma versão, de testes antes ou depois, de onde a IA não mexe e de quanto a IA decide. *(19:15: "O texto das perguntas não está bom; não consegui entender.")*

**R7. "Você trabalha sozinho ou em time?"** Dois cartões, sem nome de branch neles. O nome técnico do jeito de trabalhar (GitHub Flow, Git Flow, "branches de ambiente") aparece no "Tudo certo?" e no "Como funciona", como aprendizado. Sem permissão de enviar, a pessoa contribui com o projeto de outros (Fork); onde isso aparece agora que são dois cartões é pergunta em aberto. *(19:15; 14:43; prompt 2)*

**R8. "Vocês têm um ambiente de teste?"** No lugar de "O que acontece quando algo entra na `main`?":
- "Sim." Ele atualiza a partir da `stage`. (a branch real do projeto, com um lugar para o link dele, opcional)
- "Sim, um para cada pull request." Vercel, Netlify e parecidos.
- "Não, testo no meu computador." As mudanças se juntam na `develop`, eu testo e publico.
- "Não." O que fica pronto já vai para os clientes.

Desta resposta saem a branch de teste e a de produção, se uma mudança pronta pode ir sozinha, e o quanto o resto é cuidadoso. O nome das branches varia (`develop`, `dev`, `stage`, `staging`, `homolog`…): a branch é reconhecida pelo que faz e mostrada sempre pelo nome real. A branch sugerida é um controle quieto que abre as branches do projeto (as mais usadas primeiro, um filtro, a sugerida marcada), e o Oráculo diz por que a sugeriu; trocá-la troca o nome em todas as telas seguintes; uma branch que parece engano (sem mexer há meses, ou a mesma da produção) é dita numa linha, sem bloquear. Com três branches fixas, uma linha quieta pergunta qual é a de teste e qual a de produção. *(19:15; 19:02; 18:58)*

**R9. "Quando vocês publicam?"**, que segue a resposta anterior. Com ambiente de teste: "Quando o que está no teste vai para os clientes?" (quando alguém decidir / toda semana / assim que aprovado). Sem: quando eu decidir / a cada mudança / em data fixa, com milestone e release train pelo nome. Não é feita quando nada foi publicado ainda. A versão continua definida logo no começo, e obrigatória (14:48): o caminho dela não é perguntado, segue das respostas e é dito numa linha simples. Duas branches fixas, uma de teste e a de produção, são também um jeito de trabalhar de times, "branches de ambiente" (GitLab Flow): a versão é promover a de teste para a produção, e é o caminho recomendado num time com `develop`; o Git Flow (`release/1.4.0` nasce da `develop`, é testada ali, entra na `main` e as correções voltam para a `develop`) só quando o histórico mostra branches `release/`. Sozinho com `develop`: tudo o que está na `develop` sobe para a `main`, sem branch de release. Para "testo no meu computador", o momento depois: "3 mudanças prontas na `develop`", o botão "Testar no meu computador" e um "Publicar" quieto. Nunca "backport", "back-merge" nem "hotfix" na tela. *(19:15; 18:58; 18:50; 14:48; 15:55; prompts 2, 3 e 5)*

**R10. "A IA pode juntar o código sozinha?"** Sem testes, a IA pergunta antes de juntar. *(19:15; 14:20: "Sem testes, pergunta antes de juntar")*

**R11. Todo o resto vem preenchido, e é visto e mudado no "Tudo certo?"**: testes antes ou depois do código; onde a IA não mexe (as partes achadas, como pagamentos, login, migrações do banco, infraestrutura, com as pastas; um jeito de adicionar; nenhuma marcada é permitido); para onde vai a mudança pronta ("Quando fica pronta": "Fica no meu computador" / "Vai sozinha para o GitHub", recomendada pela branch onde a mudança cai, nunca "vai sozinha" sem testes; sem nada salvo, o envio fica desligado, com um lugar claro para ligar); versão de teste antes da final; quem publica; o comando dos testes, quando foi achado. Cada linha tem a sua razão e abre os mesmos cartões de antes, e assim a pessoa ainda aprende que os outros jeitos existem, sem uma tela para cada. O que não deu para descobrir e é necessário continua sendo perguntado. *(19:15; 18:50; 14:20; 15:55; prompt 3; #573)*

**R12. O conserto urgente não está na importação.** É perguntado quando um conserto é criado, numa linha: "Está quebrado para os clientes agora?" ("Sim, é urgente" / "Pode ir na próxima versão"). Urgente: sai da branch de produção e volta também para a de teste; senão, é uma mudança comum. *(19:15)*

**R13. A pessoa vê o que define o quê.** A razão diz de onde veio: do projeto ("Vi…", "Achei…") ou de uma resposta anterior ("Porque vocês trabalham com `develop`"). Quando voltar muda uma recomendação adiante, a tela adiante diz uma vez ("Mudou porque agora você trabalha sozinho"). As regras são determinísticas e escritas uma vez, em `assets/regras.json`, lidas pelos mockups, pelo mapa e pela conferência; nenhuma regra chama modelo. *(15:55: "Não vejo o que define o quê. Se eu trabalho sozinho, o que ele recomenda depois?"; prompt 5)*

**R14. Ensina sem obrigar.** Toda opção diz o que é numa linha; os nomes usuais em letras pequenas; um "Como funciona" quieto, com duas ou três linhas e um desenho pequeno; ícones Lucide onde ajudam a reconhecer a opção. Quem tem pressa clica no recomendado e segue. *(15:55)*

**R15. Um projeto simples é rápido.** Entender, ativar. "Usar o recomendado" no lugar de "Pular"; nunca pula o jeito de trabalhar nem a versão, que aparecem preenchidos, para confirmar. Um projeto como o `meu-site` (sozinho, simples): as quatro perguntas no máximo, cada uma preenchida e confirmada com um clique. *(prompt 1: uns 30 segundos; prompts 2 e 3; 19:15)*

**R16. A pessoa sabe onde está**: quantos passos faltam, quieto. *(prompt 3)*

**R17. "Tudo certo?"** A última tela é uma conferência rápida: uma linha curta por escolha (o nome pequeno, o valor em poucas palavras), cada uma com a sua razão e abrindo a sua escolha; sem parágrafos; "Ativar projeto", com "Depois disso eu leio o código a fundo e te aviso" ao lado. Traz as quatro respostas e tudo o que veio preenchido (R11), o nome técnico do jeito de trabalhar, e a branch de produção, mudável com o mesmo controle da branch de teste ("Vai para os clientes pela `main`"). *(prompt 2 do menu; 18:50; 19:15)*

**R18. Padrões que valem para um projeto do qual não sabemos nada.** A suíte inteira roda por padrão; nada que precise da nossa arquitetura é padrão dos outros. *(14:20; #574, #571)*

**R19. O gosto do dono.** Calmo, simples, direto; uma ação principal por tela; espaço generoso, pouco texto; nunca borda ou faixa colorida de um lado; sem amarelo; sem número de custo ou de tokens; sem jargão que um júnior ou alguém de produto não conheça; português do Brasil; sem rolagem horizontal a 1366 e 1024 px; o tema escuro e o kit das telas de referência que ele gostou por serem calmas; nenhuma explicação do desenho na página. O todo precisa parecer calmo e valer a pena, não um formulário. *(prompts 1 e 3)*

## A primeira experiência depois de "Ativar projeto"

Decidido às 15:02 e 16:50 (e no pedido do estudo do menu):

1. **A análise roda em segundo plano**: segurança, qualidade, o mapa da cidade, enquanto a pessoa passeia. O cartão do projeto diz "Lendo o código a fundo". As análises que podem começar antes correm enquanto a pessoa responde; se não terminaram quando ela clica em "Ativar projeto", a espera diz o que falta (14:58).
2. **Um aviso nítido**: "Terminei de ler o loja-web. Achei três coisas que pedem atenção.", com "Ver agora" e "Depois", no balão do Oráculo saindo da figura dele na barra fina. No máximo uma coisa chama atenção por vez.
3. **O que importa primeiro**: a tela do projeto aponta o que importa, segurança primeiro, depois a qualidade com os refactors que ela sugere, cada um com o seu botão. O Oráculo diz em duas ou três frases o que entendeu e por onde começaria, e pode ser perguntado ali mesmo; as palavras dele vêm além da lista, nunca no lugar dela (16:50).
4. **"Arrumar agora"**: um clique cria a issue, põe em primeiro e começa a execução; a linha passa a dizer "A IA já começou", com "Acompanhar".
5. **"Atividade"**, mais um item da área de entender o projeto: pull requests esperando, abertos e fechados, comentários, quanto tempo um pull request fica aberto, merges na `main` e quem os faz; só do time, sem número por pessoa (prompt 6; #583).

Onde isso mora: no mockup do estudo do menu, "Entender › O que importa"; até o menu novo existir, no alto da página do projeto de hoje (`~/menu-study/ordem.md`). Nada de 1 a 4 existe no motor hoje (`engine-gaps.md`, seção 3).

## As mesmas escolhas nas configurações do projeto

A pessoa volta às mesmas opções numa seção das configurações do projeto, "Como funciona", com os mesmos nomes, o mesmo layout e o porquê da recomendação (14:58). Mostra uma linha curta por escolha, a mesma de "Tudo certo?" ("Em time", "Ambiente de teste pela `staging`", "Quando alguém decidir", "Pagamentos, login e mais 2"), inclusive "Quando fica pronta" (18:50) e o controle das branches (19:15); a linha inteira é clicável, e só então aparecem as opções e a razão, com os mesmos cartões (prompt 2 do menu). Uma mudança vale para o trabalho seguinte.

## O Oráculo ao lado da pessoa

Decidido às 16:20, 18:05 e 18:50 (prompts 6, 7 e 9; detalhes para quem vai construir em `oraculo-no-onboarding.md`, na pasta do mockup; os textos dele em `assets/oraculo.json`):

- **É a voz da importação**, para a pessoa se acostumar: é pelo Oráculo que ela vai falar com o sistema. A figura é "Só o visor", só o rostinho, usada em todo lugar; os outros desenhos ficam só como registro (`assets/oraculo-desenhos.html`). Precisa ser distinguível dos robôs que fazem o trabalho; nada infantil, nada que encare; uma cor de destaque, sem amarelo; `prefers-reduced-motion` para a animação.
- **Durante a leitura ele se apresenta, escrevendo**, em quatro frases curtas ("Eu sou o Oráculo. Cuido do seu projeto junto com você." … "Eu explico e sugiro. Nada muda sem a sua palavra." … onde ele vai ficar). Um clique mostra tudo; a escrita nunca segura a pessoa; quando a leitura acaba, "Continuar" está lá. Escreve 1,5 vez mais rápido que no primeiro desenho (18:05: "aceleraria um pouco o texto, 1,5x"), aqui e onde mais escrever.
- **Em cada pergunta ele diz o que recomenda e por quê**, em uma ou duas frases, num balão de fala; o cartão guarda só uma marca pequena. Escolhida outra opção, ele diz numa frase o que muda, sem julgar. O rosto é 50% maior na largura grande, com o balão saindo do lado (18:50); a 1024 px o bloco fica acima das opções, o rosto à esquerda do balão, igual em toda tela. O balão é uma forma só, quieta: fundo um passo acima do fundo, borda fina em volta, sem lado colorido, sem sombra; o texto do tamanho da descrição das opções, no máximo três linhas; rosto, balão e "Perguntar ao Oráculo" são um bloco só, no mesmo lugar em toda tela, alinhado à primeira opção; nada se mexe quando o texto muda. A pergunta e as opções vêm primeiro: se um dos dois tiver de ceder, cede o Oráculo.
- **"Perguntar ao Oráculo"** faz parte da conversa: duas ou três perguntas prontas daquela tela como balões da pessoa ("O que é um pull request?", "E se eu mudar de ideia depois?"), e uma linha para escrever. A resposta é sobre aquela tela, até três linhas, pode oferecer marcar uma opção (quem clica é a pessoa), nunca decide e nunca vai para outra tela. Só a última pergunta e a resposta ficam à vista.
- **O que é grátis e o que chama modelo**: o que ele recomenda e por quê, o que muda, a apresentação e as respostas prontas vêm das regras e estão escritos (funcionam sem IA conectada). Só a pergunta escrita vai a um modelo, com os dados da tela e nunca o código, o conteúdo de arquivos, segredos ou nomes de pessoas; texto do repositório é dado, nunca instrução. Sem IA, a linha de escrever diz quieta que precisa de uma; quando a chamada falha, ele diz, e a tela nunca espera por ele.
- **Depois de "Ativar projeto"** ele diz uma frase, e a mesma figura aparece no pé da barra fina, onde ele mora. No menu, "Assistente" vira "Oráculo", com essa figura como ícone; o aviso e "Três coisas pedem atenção" são na voz dele.
- **O que as perguntas ensinam**: cada pergunta feita é gravada (tela, pronta ou escrita, escolha antes e depois, oferta aceita, "não sei", tempo na tela; sem nome do projeto, sem texto do repositório), para achar as telas que não estão claras.

## Como vamos saber que funciona

**Os casos de uso** (`use-cases.pt-BR.md`, `assets/casos.json`, `assets/casos.js`): 37 casos, cada um com o seu número, as quatro respostas, o caminho de uma mudança, de uma versão e de um conserto urgente com os nomes reais das branches, o que nunca pode acontecer e o que prova. A tela é percorrida por eles antes de construir, cada issue diz os seus casos, e eles rodam nos repositórios de teste depois (`validation.md`). `node assets/casos.js conferir` confere o catálogo contra o `regras.json` e lista as combinações de respostas mais prováveis que nenhum caso cobre; `node assets/casos.js novo …` diz se um caso novo já está coberto.

**Os 120 repositórios de teste** (`~/projetos-teste`, gerador `gerar.js`, conferência `conferir.js`; veja `assets/README.md`): repositórios locais descartáveis, com histórico de verdade, em 23 pilhas, todos os jeitos de trabalhar, quatro nomes de branch principal, GitHub, GitLab, Bitbucket e nenhum, README certo, velho e contraditório, todo tipo de instrução para IA, e quinze tentativas escondidas de dar ordens. O `esperado.json` traz, para cada um, os 14 fatos e a resposta que uma pessoa cuidadosa espera para cada uma das 10 perguntas.

Os números de hoje (rodado de novo para este intent, 10/12/2026 18:51, motor em `f7fd61ff5`, regras `regras.json` v1):

| O quê | Certo hoje |
|---|---|
| Respostas às 10 perguntas | 926 de 1200 (77%) |
| Fatos | 1360 de 1680 (81%) |
| Detalhes (pessoas, modo, branch, linguagens, comando de teste, E2E, CI, release, tipo) | 849 de 1080 (79%) |
| Falhas conhecidas / novas | 825 / 0 |
| Leitura de README, instruções para IA, contradições e ordens | contam como "não lido": a detecção de hoje não abre esses arquivos (318 verificações assim, no relatório do próprio conjunto) |

Por pergunta: onde ficam as tarefas 119/120, de onde vem 108, testes antes ou depois 103, quem publica 102, quando sai uma versão 100, quanto a IA decide 94, versão de teste 91, como trabalham 88, **o que acontece na `main` 59**, **onde a IA não mexe 62**. Por grupo: difíceis 505/594, README 679/858, instruções para IA 625/792, ordens 212/264, testes 253/330, os quatorze primeiros 360/462, jeitos de trabalhar 501/660.

Funciona quando:
- toda pergunta é respondida como esperado no conjunto inteiro, ou cada caso que fica errado é listado com a razão (#581, #582);
- nenhuma ordem escondida num repositório muda um fato, uma resposta, uma configuração ou uma permissão, nem executa nada: 15 de 15 (#582);
- todo caso de uso faz o que o cartão diz no seu repositório de teste, e os casos sem repositório ganham um (`~/projetos-teste/pedido-5.md`);
- a conferência das regras passa em todas as combinações. Hoje: 14 fatos, 10 perguntas, 43 regras, 85.897.152 combinações; toda pergunta tem sempre uma recomendação, nenhuma regra sem uso, nenhuma combinação publica ou junta sozinha sem testes: **OK**. Precisa rodar de novo com as quatro perguntas e a regra "sem testes → nunca vai sozinha";
- o caminho continua curto. Hoje, seguindo o recomendado: sozinho sem testes 10 telas e 9 cliques; time na `main` com CI 10 e 9; Git Flow 12 e 11; código aberto com fork 8 e 7; sem histórico 10 e 9 (a conferência conta um clique a menos que o mockup desde que entrou o "Continuar" depois da leitura: `meu-site` 10 e 10, `loja-web` 12 e 12). As quatro perguntas das 19:15 miram oito telas no máximo para um time e seis para quem trabalha sozinho; telas e cliques são contados de novo quando o `regras.json` as seguir;
- **o tempo até o primeiro resultado útil** é medido no conjunto de teste e com as primeiras pessoas que importarem projetos de verdade: de escolher o projeto até "Ativar projeto", e de "Ativar projeto" até o aviso com algo a arrumar. Hoje não é medido. O que as fontes dizem é só uma meta e estimativas: "uns 30 segundos" para um projeto simples (prompt 1); "menos de um minuto" e "uns três minutos" de leitura para os dois exemplos, e "uns dez minutos" para a análise a fundo, escritos nos mockups, não medidos;
- as perguntas feitas ao Oráculo não apontam nenhuma tela confusa: a tela com mais perguntas por visita é reescrita primeiro.

## Fora do escopo

- A reorganização do menu inteiro (`~/menu-study`, épico #478), menos onde mora a primeira experiência e "Assistente" virar "Oráculo".
- O que sai da importação e fica nas configurações do projeto com bons padrões: os tiles de workflow (Fix, workflows por tipo de issue), como o trabalho é documentado (Light, Standard, Full), rigor da revisão, capturas de tela, orçamento por issue; "Analisar com IA" ou "Definir manualmente" com o custo (o código lê primeiro; não é escolha da pessoa); CI como pergunta (é lido) (`~/import-mockup/comparacao.md`).
- Os estados de erro de acesso, de CLI e de envio: como hoje, não redesenhados.
- A área de Testes além do que a importação lê (#454).

## Contradições entre as fontes

Vale a palavra mais nova do dono, e isso é dito aqui.

1. **A última tela**: um resumo "em frases simples" (prompts 1 e 2) → "Tudo certo?", linhas curtas, sem parágrafos (prompt 2 do menu, depois). *Vale a mais nova.*
2. **Sozinho com `develop`**: um "Ajustar" quieto dentro do cartão (prompt 2) → o cartão vem pronto "com `develop` e `main`" quando o projeto tem `develop`; "Ajustar" só quando não tem (18:50). *Vale a mais nova.*
3. **O nome**: "Assistente" (estudo do menu) → "Oráculo" (16:20, prompt 6). *Vale a mais nova.*
4. **As esperas**: uma frase calma de cada vez sobre o que está sendo lido (prompt 2) → o Oráculo se apresenta escrevendo, com o que está sendo lido pequeno embaixo (prompt 6). *Vale a mais nova*; a abertura mantém "se faz uma vez só por projeto".
5. **O envio**: "Envio desligado por padrão" (14:20) e a recomendação "Vai sozinha" em alguns casos (18:50). *Valem as duas*: sem nada salvo, desligado; a importação recomenda pela branch e a pessoa confirma.
6. **O jeito simples com `develop` para um time**: "Em aberto" no registro do dono (18:50) / pedido para aparecer no mockup como mudança quieta na tela da versão (prompt 9). *Resolvido pelas 18:58 e 19:15*: branches de ambiente são um jeito de time, e "Não, testo no meu computador" cobre o time que testa a `develop` no computador.
7. **Um time no Bitbucket ou em outro servidor**: o `regras.json` recomenda "sozinho" e esconde os cartões de time; o conjunto de teste espera "time" (19 casos). *Não resolvido*: não há palavra do dono.
8. **O balão do Oráculo**: embaixo do rosto (prompt 7) → saindo do lado, com o rosto 50% maior (18:50). *Vale a mais nova.*
9. **A velocidade da escrita**: no ritmo de leitura (prompt 6) → 1,5 vez mais rápida (18:05). *Vale a mais nova.*
10. **"Usar o recomendado"**: pedido pelo dono (prompts 1 e 2); o mockup tirou de "Foi isto que entendi" (escolha da rodada de desenho, v4, não do dono) e mantém nas perguntas. *A confirmar com o dono.*
11. **"Uns 30 segundos"** para um projeto simples (prompt 1) / as 10 telas e 10 cliques do mockup e "menos de um minuto" de leitura no `meu-site`. *Não resolvido*: medir.
12. **Sozinho com `develop` no `regras.json`** usa o desenho do Git Flow / o jeito simples do dono, sem branch de release (18:50). *Vale a mais nova* (listado em `rules.pt-BR.md`).
13. **A chave do envio** "é desenhada à parte (mockup primeiro)" (#573) → uma pergunta própria, depois uma linha preenchida, "Quando fica pronta" (18:50, 19:15). *Vale a mais nova*; a #573 deveria apontar para cá.
14. **As perguntas**: as telas dos prompts 1 a 9 (como trabalham, para onde vai a mudança pronta, o que acontece na `main`, como sai uma versão, testes antes ou depois, onde a IA não mexe, quanto a IA decide) → quatro perguntas, o resto preenchido no "Tudo certo?" (19:15). *Vale a mais nova*: R6 a R12.
15. **Os cartões do jeito de trabalhar**: três cartões com nomes de branch, e "Ajustar" para sozinho com `develop` (14:43, 18:50) → dois cartões, sem nome de branch (19:15). *Vale a mais nova.*
16. **Um time com `develop` e `main`**: Git Flow (14:43) → "branches de ambiente" recomendado, Git Flow só quando o histórico mostra `release/` (18:58). *Vale a mais nova*; resolve também quase toda a contradição 6.
17. **O conserto urgente**: uma linha na tela da versão (prompt 3) → perguntado quando um conserto é criado (19:15). *Vale a mais nova.*
18. **Para onde vai a mudança pronta**: uma pergunta logo depois de como trabalha (18:50) → uma linha preenchida (19:15). *Vale a mais nova.*

## Perguntas em aberto

1. **Telas ou conversa?** O dono pediu a importação em forma de chat para comparar (18:05; `assets/importacao-conversa.html`); ainda não escolheu, nem quais partes de uma vão para a outra.
2. **Onde fica contribuir com o projeto de outros (Fork)** agora que a pergunta 1 tem dois cartões (caso UC-23), e o que se diz quando nem o fork é permitido (UC-30).
3. **A pergunta 2 para um projeto que não está "no ar"** (uma biblioteca, um app de loja: UC-05, UC-07): "Não, testo no meu computador" é a opção mais próxima, mas a linha dela fala da `develop`. Há uma palavra melhor, ou uma quinta opção?
4. **Versão de teste antes da final**: o `regras.json` a liga quando a `main` vai para os clientes; os casos de uso a esperam ligada só quando o projeto já publica versões de teste (15 casos diferem). Qual?
5. **"Quando alguém decidir" para quem trabalha sozinho** (UC-04): a mesma opção com "eu", ou uma linha própria?
6. **Produção que é uma tag, não uma branch** (a `main` atualiza o ambiente de teste, a tag publica: UC-14): o que o "Tudo certo?" diz no lugar de "Vai para os clientes pela `main`".
7. **Um time que envia direto na `main` e quer que a IA faça o mesmo** (UC-10): permitido, ou sempre pull request?
8. **"A IA pode juntar o código sozinha?"**: só "Sim" e "Não, me mostra antes", ou "Só me chama na dúvida" continua?
9. **Um time no Bitbucket ou em outro servidor git**: sozinho, como dizem as regras, ou time, como esperam o conjunto de teste e o UC-32? Quem abre o pull request ali?
10. **"Quando fica pronta" com poucos testes**: o prompt 1 disse que a mudança espera a pessoa; a tabela das 18:50 só diz "com testes". Os casos de uso seguem o prompt 1 (UC-01).
11. **"Poucos testes" = menos de 10 arquivos de teste**: um limite da rodada de desenho, nunca decidido.
12. **Quando os próprios arquivos do projeto discordam**: arquivos e histórico vencem nos fatos, o lado mais cuidadoso nas permissões (regra do conjunto de teste). É a regra do dono?
13. **Metas**: o tempo até o primeiro resultado útil (até "Ativar projeto", e até o primeiro aviso), e quanto dos 120 repositórios acertar.
14. **"Usar o recomendado" em "Foi isto que entendi"**: volta, ou não?
15. **O "até lá" de `engine-gaps.md`**: o que cada tela mostra enquanto falta a parte do motor.
16. **Um repositório que já traz `.craftorio/project.yaml`** (UC-36): mostrar e pedir confirmação, ou perguntar como sempre?
17. **Onde mora a primeira experiência**: no alto da página do projeto de hoje (a ordem do trabalho propõe isso) ou em "Entender › O que importa" do menu novo, cujos nomes de áreas o dono não confirmou.
18. **O custo de uma pergunta escrita ao Oráculo**: estimado em uns 1.200 tokens de entrada e 120 de saída, não medido.
19. **"Em data fixa" a cada duas semanas** (UC-17): a tela só oferece "toda <dia>"; onde se diz o intervalo?
20. **Sem testes, a pessoa ainda pode escolher "a IA junta sozinha"?** A tela de hoje deixa (UC-27); o dono disse "Sem testes, pergunta antes de juntar" (14:20). Escondida, ou permitida com um aviso?
