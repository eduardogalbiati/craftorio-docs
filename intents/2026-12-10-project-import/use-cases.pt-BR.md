# Os casos de uso da importação

Tradução de `use-cases.md`. Parte do intent `intent.pt-BR.md`.

Escrito por `node assets/casos.js escrever` a partir de `assets/casos.json`: não edite à mão; mude o JSON e escreva de novo. Como o catálogo é usado e como um caso entra, muda e sai: `validation.md`.

**38 casos**: 32 com respostas ou caminhos próprios e 6 variações (as mesmas respostas e caminhos de outro caso, mas o que se acha no projeto muda o que a tela deve recomendar ou mostrar). 10 são **propostos** pelo assistente (jeitos comuns que o dono não citou), com o quanto são comuns. **Funcionam hoje: 9 (UC-07, UC-08, UC-10, UC-20, UC-23, UC-24, UC-25, UC-31, UC-33).**

## Os dez que mais importam

1. **UC-11** Branches de ambiente: develop no teste, alguém decide subir
2. **UC-03** Sozinho, develop para testar no computador
3. **UC-08** Time, a main vai para os clientes a cada merge
4. **UC-07** Time, pull request na main, nada vai sozinho para o ar
5. **UC-02** Sozinho, a main vai para os clientes
6. **UC-01** Sozinho, nada no ar
7. **UC-27** Sem testes, e a main vai para os clientes
8. **UC-09** Time com uma prévia em cada pull request (proposto)
9. **UC-16** Git Flow completo
10. **UC-23** Contribuir com um projeto aberto, com fork

## As quatro perguntas (dono, 19:15; telas aprovadas às 20:20)

Na importação entra só o que muda o dia a dia. Tudo o mais vem preenchido no “Tudo certo?”, cada linha com a sua razão. Os textos são os do `regras.json` v2 (no time, no plural). O conserto urgente não é da importação: ao criar um conserto se pergunta “Está quebrado para os clientes agora?”. Recomendar não é travar: a pessoa pode escolher qualquer opção mostrada (dono, 19:40).

1. “Você trabalha sozinho ou em time?”: “Sozinho” / “Em time” / “Contribuo com um projeto que não é meu (Fork)”. O Fork só aparece sem permissão de push, e então “Em time” some.
2. “Vocês têm um ambiente de teste?”: “Sim, atualiza a partir da `{teste}`” / “Sim, um para cada pull request” / “Não, testo no meu computador” / “Não”. Sem branch de teste, “Sim” diz “a partir da `main`” e “Não” diz “O que fica pronto entra direto na `main`” (ou “já vai para os clientes”, quando vai). “Um para cada pull request” só no GitHub e no GitLab. Não é feita para o Fork. Um projeto que não fica no ar (biblioteca, pacote, app de loja) terá no lugar “Como as pessoas recebem uma versão nova?” (dono, 19:40), ainda fora das telas e das regras.
3. “Quando vocês publicam?”: “Quando eu decidir” / “Quando um conjunto de tarefas fecha (milestone)” / “A cada mudança” / “Em data fixa (release train)”. Com uma branch de teste que atualiza o ambiente, o título é “Quando o que está no teste vai para os clientes?” e as opções são “Quando alguém decidir” / “Assim que aprovado” / “Toda semana”. Não é feita quando nada foi publicado ainda nem com “testo no computador”: vem preenchida.
4. “A IA pode fazer o merge sozinha?”: “Não, quero ver antes” / “Sim, e me chama na dúvida” / “Sim, sempre”. Para o Fork, só “Não, quero ver antes”.

## Todos os casos

| Nº | Nome | 1. Sozinho ou time | 2. Ambiente de teste | 3. Quando publica | 4. Merge sozinha | Uma mudança | Uma versão | Estado |
|---|---|---|---|---|---|---|---|---|
| UC-01 | Sozinho, nada no ar | Sozinho | Não | — | Não, quero ver antes | de `main` › seu sim › merge na `main` (aqui) › push para o GitHub | você decide › tag na `main` | falta no motor (sem issue) |
| UC-02 | Sozinho, a main vai para os clientes | Sozinho | Não | A cada mudança | Não, quero ver antes | de `main` › seu sim › merge na `main` (aqui) › fica aqui › você faz o push › clientes | sem versão à parte | falta no motor (sem issue) |
| UC-03 | Sozinho, develop para testar no computador | Sozinho | Não, testo no meu computador | — | Sim, e me chama na dúvida | de `develop` › testes ok → merge na `develop` › push para o GitHub | acumula na `develop` › testa aqui › você decide › `develop` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-04 | Sozinho, develop atualiza um ambiente de teste | Sozinho | Sim, atualiza a partir da `develop` | Quando eu decidir | Sim, e me chama na dúvida | de `develop` › testes ok → merge na `develop` › push para o GitHub › teste | você decide › `develop` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-05 | Sozinho, uma biblioteca que a tag publica *(proposto)* | Sozinho | Não | Quando eu decidir | Não, quero ver antes | de `main` › seu sim › merge na `main` (aqui) › push para o GitHub › automação | você decide › tag na `main` › a tag publica | falta no motor (sem issue) |
| UC-06 | Uma pessoa programa, outra aprova *(proposto)* | Em time | Não | A cada mudança | Não, queremos ver antes | de `main` › PR → `main` › automação › aprovação › `main` › clientes | sem versão à parte | falta no motor (sem issue) |
| UC-07 | Time, pull request na main, nada vai sozinho para o ar | Em time | Não | Quando alguém decidir | Sim, e nos chama na dúvida | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica | funciona hoje |
| UC-08 | Time, a main vai para os clientes a cada merge | Em time | Não | A cada mudança | Não, queremos ver antes | de `main` › PR → `main` › automação › aprovação › `main` › clientes | sem versão à parte | funciona hoje |
| UC-09 | Time com uma prévia em cada pull request *(proposto)* | Em time | Sim, um para cada pull request | A cada mudança | Sim, e nos chama na dúvida | de `main` › PR → `main` › prévia › automação › aprovação › `main` › clientes | ao aprovar › clientes | falta no motor (sem issue) |
| UC-10 | Time que faz push direto na main *(proposto)* | Em time | Não | Quando alguém decidir | Sim, e nos chama na dúvida | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica | funciona hoje |
| UC-11 | Branches de ambiente: develop no teste, alguém decide subir | Em time | Sim, atualiza a partir da `develop` | Quando alguém decidir | Sim, e nos chama na dúvida | de `develop` › PR → `develop` › automação › aprovação › `develop` › teste | alguém decide › `develop` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-12 | Branches de ambiente com staging, toda semana | Em time | Sim, atualiza a partir da `staging` | Toda semana | Sim, e nos chama na dúvida | de `staging` › PR → `staging` › automação › aprovação › `staging` › teste | toda semana › `staging` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-13 | Branches de ambiente, sobe assim que aprovado | Em time | Sim, atualiza a partir da `homolog` | Assim que aprovado | Sim, e nos chama na dúvida | de `homolog` › PR → `homolog` › automação › aprovação › `homolog` › teste | ao aprovar › `homolog` → `main` › clientes | falta no motor #588 |
| UC-14 | A main atualiza o teste, a tag publica para os clientes *(proposto)* | Em time | Sim, atualiza a partir da `main` | Quando alguém decidir | Sim, e nos chama na dúvida | de `main` › PR → `main` › automação › aprovação › `main` › teste | alguém decide › tag na `main` › a tag publica | falta no motor (sem issue) |
| UC-15 | Time com develop testada no computador | Em time | Não, testamos no computador | — | Sim, e nos chama na dúvida | de `develop` › PR → `develop` › automação › aprovação › `develop` | acumula na `develop` › testa aqui › você decide › `develop` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-16 | Git Flow completo | Em time | Não, testamos no computador | — | Sim, e nos chama na dúvida | de `develop` › PR → `develop` › automação › aprovação › `develop` | você decide › `release/x` da `develop` › testada ali › PR → `main` › `main` › tag na `main` › clientes › volta à `develop` | falta no motor (sem issue) |
| UC-17 | Versão em data fixa (release train) | Em time | Não | Em data fixa (release train) | Sim, e nos chama na dúvida | de `main` › PR → `main` › automação › aprovação › `main` | no dia › rc, depois tag › tag na `main` | falta no motor #269 |
| UC-18 | Versão quando um conjunto de tarefas fecha (milestone) | Em time | Não | Quando um conjunto de tarefas fecha (milestone) | Sim, e nos chama na dúvida | de `main` › PR → `main` › automação › aprovação › `main` | conjunto fecha › tag na `main` › a tag publica | falta no motor (sem issue) |
| UC-19 | Versão de teste antes da final (release candidate) | Em time | Não | Quando alguém decidir | Sim, e nos chama na dúvida | de `main` › PR → `main` › automação › aprovação › `main` | você decide › rc, depois tag › a tag publica | falta no motor (sem issue) |
| UC-20 | Cada mudança vira uma versão | Em time | Não | A cada mudança | Não, queremos ver antes | de `main` › PR → `main` › automação › aprovação › `main` › clientes | cada mudança é versão | funciona hoje |
| UC-21 | Monorepo com uma versão por pacote *(proposto)* | Em time | Não | Quando alguém decidir | Sim, e nos chama na dúvida | de `main` › PR → `main` › automação › aprovação › `main` | você decide › versão por pacote › a tag publica | falta no motor (sem issue) |
| UC-22 | Mais de uma versão viva *(proposto)* | Em time | Não | Quando alguém decidir | Sim, e nos chama na dúvida | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica › `release/1.x` viva | falta no motor (sem issue) |
| UC-23 | Contribuir com um projeto aberto, com fork | Contribuo com um projeto que não é meu (Fork) | — | — | Não, quero ver antes | na sua cópia › de `main` › PR ao original › eles fazem o merge | não é sua | funciona hoje |
| UC-24 | Projeto vazio criado aqui | Sozinho | Não | — | Não, quero ver antes | de `main` › seu sim › merge na `main` (aqui) › só aqui | você decide › tag na `main` | funciona hoje |
| UC-25 | Repositório vazio no GitHub | Sozinho | Não | — | Não, quero ver antes | de `main` › seu sim › merge na `main` (aqui) › fica aqui | você decide › tag na `main` | funciona hoje |
| UC-26 | Time começando do zero *(proposto)* | Em time | Não | — | Não, queremos ver antes | de `main` › PR → `main` › aprovação › `main` | você decide › tag na `main` | desenhado |
| UC-27 | Sem testes, e a main vai para os clientes | Em time | Não | Quando alguém decidir | Não, queremos ver antes | de `main` › PR → `main` › automação › aprovação › `main` › clientes | você decide › rc, depois tag › clientes | falta no motor (sem issue) |
| UC-28 | Três branches fixas | Em time | Sim, atualiza a partir da `staging` | Quando alguém decidir | Sim, e nos chama na dúvida | de `dev` › PR → `dev` › automação › aprovação › `dev` | alguém decide › `dev` → `staging` › teste › `staging` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-29 | Produção mudada à mão | Em time | Sim, atualiza a partir da `develop` | Quando alguém decidir | Sim, e nos chama na dúvida | de `develop` › PR → `develop` › automação › aprovação › `develop` › teste | alguém decide › traz a `main` antes › `develop` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-30 | Sem permissão de push, e sem fork | — | — | — | — | de `main` › seu sim › merge na `main` (aqui) › só aqui › pedir acesso | não é sua | falta no motor #581 |
| UC-31 | Time no GitLab | Em time | Não | Quando alguém decidir | Sim, e nos chama na dúvida | de `master` › MR → `master` › automação › aprovação › `master` | você decide › tag na `master` › a tag publica | funciona hoje |
| UC-32 | Time no Bitbucket | Em time | Não | Quando alguém decidir | Não, queremos ver antes | de `main` › push da branch › você abre o PR → `main` › aprovação › `main` | você decide › tag na `main` | falta no motor (sem issue) |
| UC-33 | Pasta só neste computador | Sozinho | Não | — | Não, quero ver antes | de `main` › seu sim › merge na `main` (aqui) › só aqui | você decide › tag na `main` | funciona hoje |
| UC-34 | Pasta que está no GitHub | Sozinho | Não | — | Não, quero ver antes | de `main` › seu sim › merge na `main` (aqui) › push para o GitHub | você decide › tag na `main` | falta no motor (sem issue) |
| UC-35 | Projeto que já tem regras para IA | Em time | Não | Quando alguém decidir | Sim, e nos chama na dúvida | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica | falta no motor #582 |
| UC-36 | Já configurado para o Craftorio *(proposto)* | Em time | Não | Quando alguém decidir | Sim, e nos chama na dúvida | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica | falta no motor #607 |
| UC-37 | Suíte de testes que já está vermelha *(proposto)* | Em time | Não | Quando alguém decidir | Não, queremos ver antes | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica | falta no motor #578 |
| UC-38 | Uma POC sem testes, e a IA faz o merge sozinha | Sozinho | Não | — | Sim, sempre | de `main` › merge sem conferir › fica aqui | você decide › tag na `main` | falta no motor #595 |

## Os estados

- **funciona hoje**: O motor de hoje faz os três caminhos como o cartão diz, e a leitura de hoje acha os fatos de que o caso depende (engine-gaps.md). Quanto ela acerta nos repositórios de teste, diz o `conferir.js` deles.
- **desenhado**: O motor faz os caminhos, mas só as telas novas (desenhadas) chegam às respostas certas.
- **falta no motor**: Algum passo dos caminhos, ou a leitura que leva à recomendação, o motor não faz: diz a issue, ou “sem issue”.

## Sozinho

### UC-01 Sozinho, nada no ar

*muito comum · um dos dez (6)*

- **Quem**: Uma pessoa. Um site pessoal, um projeto de estudo ou um protótipo. Ninguém usa ainda, ou ela publica à mão quando quer.
- **O que se acha**: Só a `main`; um autor; poucos testes; nenhuma automação; nenhuma versão publicada.
- **As quatro respostas**: 1. Sozinho · 2. Não · 3. não perguntada · 4. Não, quero ver antes
- **Vem preenchido**: Quando publica: Quando você decidir · Quando fica pronta: Vai sozinha para o GitHub · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; a IA faz o push da `main` para o GitHub.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: Na 2: “Recomendo “Não”: não achei um ambiente de teste neste projeto” (a linha: “O que fica pronto entra direto na `main`”). No “Tudo certo?”, “Quando fica pronta”: “Vai sozinha para o GitHub”, porque a `main` não publica nada sozinha.
- **Nunca**: perguntar “Quando vocês publicam?” (nada foi publicado); falar em pull request; fazer o merge sem mostrar antes, com poucos testes.
- **O que prova**: repositório de teste `django-sozinho-links-simbolicos` (aproximado: difere em testes nenhum≠poucos, delicadas achou≠nada); tela: mockup.html, projeto meu-site; issue #573.
- **Estado**: falta no motor (sem issue). O #573 fechou: o push fica desligado por padrão, uma escolha só para o projeto. Falta: no Local, “Não, quero ver antes” não espera o sim da pessoa quando há testes: a Feature faz o merge sem aprovação (engine-gaps 2.3; #595 guarda a escolha, nenhuma issue muda o motor); e “poucos testes” não é lido (#578, #575).
- **Nota**: Até as 19:28 o catálogo esperava “Fica no meu computador” com poucos testes (prompt 1); as regras aprovadas (20:20) contam poucos testes como testes para o push.

### UC-02 Sozinho, a main vai para os clientes

*muito comum · um dos dez (5)*

- **Quem**: Uma pessoa. Um site, uma loja pequena ou um SaaS de um freelancer, no ar pela Vercel, Netlify, GitHub Pages ou um servidor. Clientes usam.
- **O que se acha**: Só a `main`; um autor; testes; uma automação que publica a cada push na `main`; nenhuma tag de versão.
- **As quatro respostas**: 1. Sozinho · 2. Não · 3. A cada mudança · 4. Não, quero ver antes
- **Vem preenchido**: Quando fica pronta: Fica no meu computador · Testes antes ou depois: Depois do código
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; fica no computador até você fazer o push; você faz o push quando quiser; o que entra na `main` chega aos clientes.
- **Uma versão**: não há versão à parte: o que entra já está no ar.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; a IA oferece fazer o push já; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 2: “Marquei “Não”: vi em `.github/workflows/deploy.yml` que a `main` vai direto para os clientes.” Na 3: “A cada mudança: é como o projeto já faz.” No “Tudo certo?”: “Por isso a mudança fica no seu computador até você fazer o push.”
- **Nunca**: a IA fazer o push da `main` sozinha (o push é publicar); fazer o merge sem mostrar antes; ligar a versão de teste antes da final (cada mudança já é publicada).
- **O que prova**: issue #573.
- **Estado**: falta no motor (sem issue). O #573 fechou (o push desligado por padrão) e o #581 lê o deploy da `main`. Falta: no Local, “Não, quero ver antes” não espera o sim da pessoa quando há testes: a Feature faz o merge sem aprovação (engine-gaps 2.3; #595 guarda a escolha, nenhuma issue muda o motor).

### UC-03 Sozinho, develop para testar no computador

*muito comum · um dos dez (2)*

- **Quem**: Uma pessoa que leva o trabalho para a `develop`, testa no próprio computador e, quando está bom, sobe tudo para a `main`, que está no ar. Clientes usam. É o jeito que o dono descreveu (18:50).
- **O que se acha**: `develop` recebe as mudanças; `main` só recebe a `develop`; um autor; testes; a `main` publica; nenhuma branch `release/`.
- **As quatro respostas**: 1. Sozinho · 2. Não, testo no meu computador · 3. não perguntada · 4. Sim, e me chama na dúvida
- **Vem preenchido**: Quando publica: Quando você decidir · Quando fica pronta: Vai sozinha para o GitHub · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `develop`; os testes passam e a IA faz o merge na `develop`, neste computador, sem esperar; a IA faz o push da `develop` para o GitHub.
- **Uma versão**: as mudanças prontas se acumulam na `develop`; você testa a `develop` no seu computador (“Testar no meu computador”); quando você decide (“Publicar”); o que está na `develop` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; a IA oferece fazer o push já; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: Na 2: “Recomendo “Não, testo no meu computador”: as mudanças entram na `develop`, e não achei nada que a publique.” A 3 não é feita. Na 4: “Sim, e me chama na dúvida: há testes, e a mudança cai na `develop`, que é para testar.” Depois, no projeto: “3 mudanças prontas na `develop`”, com “Testar no meu computador” e “Publicar”.
- **Nunca**: a tag cair na `develop`; uma mudança comum entrar na `main`; aparecer uma branch `release/`; o conserto urgente não voltar para a `develop`; o merge sozinho na `develop` com um teste falhando.
- **O que prova**: repositório de teste `django-sozinho-develop-marcos-gitlab` (aproximado: difere em versoes marcos≠avulsas, publicaNaTag sim≠nao, plataforma GitLab≠GitHub); tela: mockup.html aprovado (20:20), exemplo “Sozinho: develop para testar, main para os clientes”; issue #588.
- **Estado**: falta no motor (#588). Hoje a release faz o merge, o push e marca a tag na mesma branch base.

### UC-04 Sozinho, develop atualiza um ambiente de teste

*comum*

- **Quem**: Uma pessoa com um site ou app no ar e uma cópia de teste que se atualiza sozinha a partir da `develop`. Clientes usam a da `main`.
- **O que se acha**: Como no UC-03, e uma automação que publica a `develop` num endereço de teste.
- **As quatro respostas**: 1. Sozinho · 2. Sim, atualiza a partir da `develop` · 3. Quando eu decidir · 4. Sim, e me chama na dúvida
- **Vem preenchido**: Quando fica pronta: Vai sozinha para o GitHub · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `develop`; os testes passam e a IA faz o merge na `develop`, neste computador, sem esperar; a IA faz o push da `develop` para o GitHub; o ambiente de teste atualiza a partir da `develop`.
- **Uma versão**: quando você decide (“Publicar”); o que está na `develop` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; a IA oferece fazer o push já; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: Na 2: “Marquei “Sim. Ele atualiza a partir da `develop`”: vi em `.github/workflows/staging.yml`.” Na 4: “Sim, e me chama na dúvida: a mudança cai na `develop`, que é para testar.” No “Tudo certo?”: “A mudança vai sozinha para a `develop`, que é só de teste.”
- **Nunca**: a mudança comum ir para a `main`; a `main` subir sem a pessoa decidir; o merge sozinho na `develop` com um teste falhando.
- **O que prova**: issue #588.
- **Estado**: falta no motor (#588). Também ninguém lê hoje um ambiente de teste (sem issue).

### UC-05 Sozinho, uma biblioteca que a tag publica

*muito comum · proposto*

- **Quem**: Uma pessoa que mantém uma biblioteca ou ferramenta (npm, PyPI, crates, uma app de loja): quem usa é outro programador. A `main` não está “no ar”; a versão sai quando ela marca a tag.
- **O que se acha**: Só a `main`; um autor; testes; automação nos pull requests e na tag; tags de versão.
- **As quatro respostas**: 1. Sozinho · 2. Não · 3. Quando eu decidir · 4. Não, quero ver antes
- **Vem preenchido**: Quando fica pronta: Vai sozinha para o GitHub · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; a IA faz o push da `main` para o GitHub; a automação do projeto confere.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; a IA faz o push da `main` para o GitHub; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 2: “Recomendo “Não”: não achei um ambiente de teste.” Em “Quem publica”, no “Tudo certo?”: “O GitHub Actions de vocês publica quando a tag é criada.”
- **Nunca**: publicar de novo o que a automação já publica; a 2 obrigar a escolher “clientes” para um projeto que não está no ar.
- **O que prova**: sem prova: Nenhum repositório de teste é uma biblioteca de uma pessoa, com testes, publicada pela tag; ver pedido-5.md..
- **Estado**: falta no motor (sem issue). Merge na `main`, a tag e a leitura da automação na tag existem; o push agora é uma escolha (#573). Falta: no Local, “Não, quero ver antes” não espera o sim da pessoa quando há testes: a Feature faz o merge sem aprovação (engine-gaps 2.3; #595 guarda a escolha, nenhuma issue muda o motor).
- **Nota**: Dono, 19:40: para um projeto que não fica no ar (biblioteca, pacote, app de loja), a 2 vira “Como as pessoas recebem uma versão nova?”. Decidido depois do congelamento do mockup (20:20): não está nas telas nem no `regras.json`, e as opções não foram decididas. Até lá, as regras recomendam “Não” (“O que fica pronto entra direto na `main`”).

### UC-06 Uma pessoa programa, outra aprova

*comum · proposto*

- **Variação de** UC-08.
- **Quem**: Alguém que programa sozinho num repositório em que outra pessoa (quem encomendou, a liderança, produto) aprova cada pull request. Só um autor no histórico, mas nada entra sem aprovação.
- **O que se acha**: Um autor; pull requests mergeados por outra pessoa; a `main` vai para os clientes.
- **As quatro respostas**: 1. Em time · 2. Não · 3. A cada mudança · 4. Não, queremos ver antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **Uma versão**: não há versão à parte: o que entra já está no ar.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 1: “Recomendo “Em time”: só você escreve, mas cada mudança é aprovada por outra pessoa antes de entrar.”
- **Nunca**: recomendar “Sozinho” e fazer o merge sem a aprovação de quem aprova hoje.
- **O que prova**: issue #581.
- **Estado**: falta no motor (sem issue). A leitura conta só quem escreve commits; quem só aprova não é lido (fato `revisor`, proposto; o #581 não o trouxe).
- **Nota**: Proposto: as regras aprovadas contam só quem escreve commits e recomendam “Sozinho”; o fato `revisor` (quem só aprova) ainda não existe nelas.

## Em time, com uma branch

### UC-07 Time, pull request na main, nada vai sozinho para o ar

*muito comum · um dos dez (4)*

- **Quem**: Um time pequeno ou médio com uma API, um serviço interno ou um produto que se publica pela tag. Clientes usam a versão publicada.
- **O que se acha**: Várias pessoas; cada mudança entra por pull request; automação em cada pull request; a tag publica; a `main` não publica sozinha.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 2: “Recomendo “Não”: não achei um ambiente de teste” (a linha: “O que fica pronto entra direto na `main`”). Na 4: “Sim, e nos chama na dúvida: há testes, o CI roda em cada pull request e alguém do time aprova.”
- **Nunca**: fazer o merge antes da aprovação; fazer o push direto na `main`.
- **O que prova**: repositório de teste `go-squash-readme-teste-errado` (aproximado: difere em testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim); tela: regras.json, exemplo “Time na main, com CI”.
- **Estado**: funciona hoje. Pull request, merge sozinha com a automação, versão pela tag: existem hoje. O “na dúvida” ainda não existe: depois da aprovação o motor faz o merge (`auto_merge`, engine-gaps 2.3).

### UC-08 Time, a main vai para os clientes a cada merge

*muito comum · um dos dez (3)*

- **Quem**: Um time com um produto web (SaaS, loja, sistema interno) em entrega contínua: o que entra na `main` está no ar minutos depois. Clientes usam.
- **O que se acha**: Várias pessoas; pull requests; automação nos pull requests e um deploy a cada push na `main`; nenhuma tag.
- **As quatro respostas**: 1. Em time · 2. Não · 3. A cada mudança · 4. Não, queremos ver antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **Uma versão**: não há versão à parte: o que entra já está no ar.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 2: “Marquei “Não”: vi em `.github/workflows/deploy.yml` que a `main` vai direto para os clientes.” Na 3: “A cada mudança: é como o projeto já faz.” Na 4: “Recomendo “Não, queremos ver antes”: o que entra na `main` já vai para os clientes.”
- **Nunca**: fazer o merge sem mostrar; ligar a versão de teste antes da final.
- **O que prova**: repositório de teste `angular-rebase-trunk` (aproximado: difere em versoes nenhuma≠cada-mudanca, delicadas achou≠nada); issue #581.
- **Estado**: funciona hoje. Desde o #581 o deploy da `main` é lido (imagem, cópia para um servidor, etapa de deploy) e vira “a cada mudança”; pull request com aprovação existe.

### UC-09 Time com uma prévia em cada pull request

*muito comum · proposto · um dos dez (8)*

- **Quem**: Um time de front-end na Vercel, Netlify ou parecidos: cada pull request ganha um endereço próprio para testar; o que entra na `main` vai para os clientes.
- **O que se acha**: Como no UC-08, e a configuração de prévias (`vercel.json`, `netlify.toml` ou a integração no repositório).
- **As quatro respostas**: 1. Em time · 2. Sim, um para cada pull request · 3. A cada mudança · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; abre uma prévia só desse pull request, com link; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **Uma versão**: assim que a mudança é aprovada; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; abre uma prévia só desse pull request, com link; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 2: “Marquei “Sim, um para cada pull request”: vi o `vercel.json`.” Na 4: “Sim, e nos chama na dúvida: há testes, o CI roda em cada pull request e alguém do time aprova.” Depois, em cada pull request da IA: o link da prévia.
- **Nunca**: fazer o merge antes de alguém aprovar o pull request; tratar a prévia como produção.
- **O que prova**: tela: regras.json, exemplo “Time na main, com um ambiente por pull request”.
- **Estado**: falta no motor (sem issue). Ninguém lê prévias por pull request (engine-gaps 1.16, sem issue).

### UC-10 Time que faz push direto na main

*comum · proposto*

- **Variação de** UC-07.
- **Quem**: Um time pequeno que confia um no outro e não usa pull request (às vezes com feature flags, o “trunk-based”).
- **O que se acha**: Várias pessoas, commits direto na `main`, poucos ou nenhum merge.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 1: “Vi 3 pessoas fazendo push direto na `main`. Com a IA, vale alguém aprovar antes.”
- **Nunca**: a IA fazer o push direto na `main` de um time.
- **O que prova**: sem prova: Nenhum repositório de teste é um time que faz push direto na `main` do GitHub com testes e tag; ver pedido-5.md..
- **Estado**: funciona hoje. Como o UC-07; a razão “vale alguém aprovar” já está nas regras. O “na dúvida” ainda não existe: depois da aprovação o motor faz o merge (`auto_merge`, engine-gaps 2.3).
- **Nota**: Se o time quiser que a IA envie direto, como eles: não há opção para isso nas quatro perguntas (pergunta ao dono).

## Em time, com um ambiente de teste

### UC-11 Branches de ambiente: develop no teste, alguém decide subir

*muito comum · um dos dez (1)*

- **Quem**: Um time com um sistema no ar: cada mudança entra na `develop` por pull request, a `develop` atualiza o ambiente de teste, e quando alguém decide, a `develop` sobe para a `main`, que é produção. Caso comum confirmado pelo dono (19:02).
- **O que se acha**: `develop` e `main` fixas; pull requests na `develop`; um deploy de teste na `develop` e um de produção na `main`; nenhuma `release/`.
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `develop` · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Como sobe: A `develop` sobe direto para a `main` (branches de ambiente) · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `develop`; abre um pull request para a `develop`; a automação do projeto confere; alguém do time aprova; entra na `develop`; o ambiente de teste atualiza a partir da `develop`.
- **Uma versão**: quando alguém do time decide; o que está na `develop` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: Na 2: “Marquei “Sim. Ele atualiza a partir da `develop`”: vi em `.github/workflows/deploy-teste.yml`.” A `develop` é um controle quieto que abre as branches do projeto. No “Tudo certo?”: “Vai para os clientes pela `main`.”
- **Nunca**: uma mudança comum entrar na `main`; a tag cair na `develop`; o conserto urgente não voltar para a `develop`; aparecer “Git Flow” ou uma branch `release/` sem o histórico mostrar.
- **O que prova**: tela: mockup.html aprovado, projeto loja-web (com `stage`); issue #588.
- **Estado**: falta no motor (#588). Uma branch base só; o ambiente de teste não é lido (sem issue).

### UC-12 Branches de ambiente com staging, toda semana

*comum*

- **Quem**: Um time que testa na `staging` e leva a `staging` para a `main` num dia fixo da semana.
- **O que se acha**: `staging` e `main` fixas; pull requests na `staging`; deploys nas duas; a `main` muda uma vez por semana.
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `staging` · 3. Toda semana · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Como sobe: A `staging` sobe direto para a `main` (branches de ambiente) · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `staging`; abre um pull request para a `staging`; a automação do projeto confere; alguém do time aprova; entra na `staging`; o ambiente de teste atualiza a partir da `staging`.
- **Uma versão**: toda semana, no dia marcado; o que está na `staging` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `staging`.
- **O Oráculo**: Na 3: “Recomendo “Toda semana”: a `main` recebeu a `staging` sempre na quinta.”
- **Nunca**: chamar a branch de `develop`; subir fora do dia sem alguém pedir.
- **O que prova**: issue #588.
- **Estado**: falta no motor (#588). Além disso, nada começa a versão no dia marcado (sem issue).

### UC-13 Branches de ambiente, sobe assim que aprovado

*comum*

- **Quem**: Um time em que cada mudança é conferida na homologação (`homolog`) por alguém de produto ou pelo cliente e, aprovada, sobe para a produção.
- **O que se acha**: `homolog` e `main` fixas; deploys nas duas; a `main` recebe a `homolog` várias vezes por semana.
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `homolog` · 3. Assim que aprovado · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Como sobe: A `homolog` sobe direto para a `main` (branches de ambiente) · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código
- **Uma mudança**: a branch da tarefa nasce da `homolog`; abre um pull request para a `homolog`; a automação do projeto confere; alguém do time aprova; entra na `homolog`; o ambiente de teste atualiza a partir da `homolog`.
- **Uma versão**: assim que a mudança é aprovada; o que está na `homolog` sobe para a `main`, como o projeto já faz (pull request ou merge); o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `homolog`.
- **O Oráculo**: Na 3: “Recomendo “Assim que aprovado”: a `main` recebe a `homolog` várias vezes por semana.”
- **Nunca**: subir para a `main` o que ainda não foi aprovado na `homolog`.
- **O que prova**: issue #588.
- **Estado**: falta no motor (#588). E “aprovado na homologação” não é um sinal que o motor conheça (sem issue).

### UC-14 A main atualiza o teste, a tag publica para os clientes

*muito comum · proposto*

- **Quem**: Um time em que tudo que entra na `main` vai para um ambiente de teste, e a produção recebe só a versão marcada (Heroku pipelines, Kubernetes, apps de loja com TestFlight).
- **O que se acha**: Só a `main`; pull requests; um deploy de teste a cada push na `main`; um deploy de produção na tag.
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `main` · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o ambiente de teste atualiza a partir da `main`.
- **Uma versão**: quando alguém do time decide; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 2: “Marquei “Sim. Ele atualiza a partir da `main`”: vi em `.gitlab-ci.yml`.” No “Tudo certo?”: “Vai para os clientes pela tag.”
- **Nunca**: tratar a `main` como produção; pedir uma branch de produção que não existe.
- **O que prova**: repositório de teste `node-api-rebase-gitlab` (aproximado: difere em testes tem-e2e≠tem, versoes marcos≠avulsas, delicadas achou≠nada, plataforma GitLab≠GitHub).
- **Estado**: falta no motor (sem issue). Um deploy da `main` para um ambiente de teste não é lido como teste (engine-gaps 1.5, sem issue); e a produção pela tag não tem linha no “Tudo certo?”.
- **Nota**: Aqui a produção não é uma branch, é a tag: o “Tudo certo?” precisa dizer isso (pergunta ao dono).

### UC-15 Time com develop testada no computador

*comum*

- **Quem**: Um time que leva tudo para a `develop` por pull request, sem ambiente de teste: alguém testa a `develop` no próprio computador e então ela sobe para a `main`. O mesmo jeito do UC-03, em time (o dono deixou “em aberto”, 18:50; a 2 das 19:15 tem essa opção).
- **O que se acha**: `develop` e `main` fixas; pull requests na `develop`; deploy só na `main`; nenhuma `release/`.
- **As quatro respostas**: 1. Em time · 2. Não, testamos no computador · 3. não perguntada · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando publica: Quando você decidir · Como sobe: A `develop` sobe direto para a `main` (branches de ambiente) · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `develop`; abre um pull request para a `develop`; a automação do projeto confere; alguém do time aprova; entra na `develop`.
- **Uma versão**: as mudanças prontas se acumulam na `develop`; você testa a `develop` no seu computador (“Testar no meu computador”); quando você decide (“Publicar”); o que está na `develop` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: Na 2: “Recomendo “Não, testo no meu computador”: as mudanças entram na `develop` e nada a publica.”
- **Nunca**: uma mudança comum entrar na `main`; aparecer uma branch `release/`.
- **O que prova**: issue #588.
- **Estado**: falta no motor (#588). Uma branch base só.

## Em time, com versões

### UC-16 Git Flow completo

*comum · um dos dez (9)*

- **Quem**: Um time com um produto no ar e versões numeradas: a versão nasce numa `release/1.4.0`, é testada ali, entra na `main`, e as correções voltam para a `develop`.
- **O que se acha**: `develop` e `main`; branches `release/` e `hotfix/` no histórico; pull requests; a `main` publica; partes delicadas (pagamentos, login).
- **As quatro respostas**: 1. Em time · 2. Não, testamos no computador · 3. não perguntada · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando publica: Quando você decidir · Como sobe: Por uma branch `release/` (Git Flow) · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: As partes achadas, marcadas · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `develop`; abre um pull request para a `develop`; a automação do projeto confere; alguém do time aprova; entra na `develop`.
- **Uma versão**: quando você decide (“Publicar”); nasce a `release/1.4.0` da `develop`; ela é testada e corrigida ali; abre um pull request para a `main`; entra na `main`; a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: No “Tudo certo?”: “Git Flow: vi branches `release/` no histórico.” Em “Como funciona”, o desenho da `release/1.4.0`.
- **Nunca**: a `develop` entrar direto na `main`; dizer backport, back-merge ou hotfix na tela; a IA mexer em pagamentos ou login sem perguntar.
- **O que prova**: repositório de teste `django-gitflow-agents-contra-ci` (aproximado: difere em publica nada≠clientes, versoes nenhuma≠avulsas, publicaNaTag nao≠sim); tela: regras.json, exemplo “Time com Git Flow (branches release/)”.
- **Estado**: falta no motor (sem issue). Não existe `release/x.y.z` nem a volta para a `develop`; o #588 deixa o Git Flow completo para uma issue depois.

### UC-17 Versão em data fixa (release train)

*pouco comum*

- **Quem**: Um time que solta uma versão a cada duas semanas com o que estiver pronto, e uma versão de teste antes.
- **O que se acha**: Pull requests na `main`; tags `-rc.N` antes de cada final; versões em intervalos iguais; um robô marca as tags.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Em data fixa (release train) · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Sim
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: no dia marcado; sai antes a 1.4.0-rc.1 na `main`; conferida, sai a 1.4.0; a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`.
- **O Oráculo**: Na 3: “Recomendo “Em data fixa”: as últimas versões saíram sempre na sexta, a cada duas semanas.”
- **Nunca**: soltar a versão sem a pessoa clicar, enquanto o dia não é automático.
- **O que prova**: repositório de teste `nome-repetido-a` (aproximado: difere em rc nao≠sim, delicadas achou≠nada).
- **Estado**: falta no motor (#269). “Em data fixa” é um rótulo; nada começa a versão no dia (engine-gaps 2.9; #269 é a agenda do trem).
- **Nota**: A tela de agora só deixa escolher “toda <dia>”: não há onde dizer “a cada duas semanas” (pergunta ao dono; conferencia.md).

### UC-18 Versão quando um conjunto de tarefas fecha (milestone)

*comum*

- **Quem**: Um time que planeja cada versão como um conjunto de issues; quando a última fecha, a versão sai.
- **O que se acha**: Pull requests na `main`; milestones no GitHub; a tag publica.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando um conjunto de tarefas fecha (milestone) · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando a última tarefa do conjunto fecha; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 3: “Recomendo “Quando um conjunto de tarefas fecha”: o projeto já faz assim.”
- **Nunca**: soltar a versão com uma tarefa do conjunto aberta.
- **O que prova**: repositório de teste `flutter-merge-binarios-readme-longo` (aproximado: difere em publica clientes≠nada, delicadas achou≠nada).
- **Estado**: falta no motor (sem issue). Nada começa a versão quando a última tarefa fecha (sem issue).

### UC-19 Versão de teste antes da final (release candidate)

*comum*

- **Quem**: Um time de biblioteca, app ou produto instalado que publica `1.4.0-rc.1` para alguns usarem antes da `1.4.0`.
- **O que se acha**: Pull requests na `main`; tags `-rc.N`; a tag publica.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Sim · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); sai antes a 1.4.0-rc.1 na `main`; conferida, sai a 1.4.0; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: No “Tudo certo?”: “Versão de teste antes da final: o projeto já publica versões de teste.”
- **Nunca**: soltar a final sem a de teste.
- **O que prova**: sem prova: Os repositórios com `-rc.N` têm também milestone, ou não têm testes; ver pedido-5.md..
- **Estado**: falta no motor (sem issue). `-rc.N` só existe no workflow composto (sem issue).

### UC-20 Cada mudança vira uma versão

*comum*

- **Quem**: Um time com semantic-release, release-please ou parecido: cada merge na `main` gera a versão e publica.
- **O que se acha**: Pull requests; a automação do projeto marca e publica a cada merge; testes.
- **As quatro respostas**: 1. Em time · 2. Não · 3. A cada mudança · 4. Não, queremos ver antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **Uma versão**: cada mudança que entra na `main` vira uma versão, pela automação do projeto.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 3: “Recomendo “A cada mudança”: é como o projeto já faz.”
- **Nunca**: o Craftorio marcar uma versão por cima da automação do projeto.
- **O que prova**: repositório de teste `django-merge-readme-teste-errado` (aproximado: difere em delicadas achou≠nada, plataforma GitLab≠GitHub).
- **Estado**: funciona hoje. A automação do projeto faz a versão; o Craftorio só faz o merge. O “na dúvida” ainda não existe: depois da aprovação o motor faz o merge (`auto_merge`, engine-gaps 2.3).

### UC-21 Monorepo com uma versão por pacote

*comum · proposto*

- **Quem**: Um time com vários pacotes num repositório (changesets, Lerna, Nx): cada pacote que mudou ganha a sua versão.
- **O que se acha**: Workspaces; `.changeset/`; tags `pacote@1.2.0`; a tag publica.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); cada pacote que mudou ganha a sua própria versão; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; cada pacote que mudou ganha a sua própria versão; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: No “Tudo certo?”: “Cada pacote ganha a sua versão: vi a pasta `.changeset/`.”
- **Nunca**: uma versão única para o repositório inteiro.
- **O que prova**: sem prova: Nenhum repositório de teste tem uma versão por pacote; ver pedido-5.md..
- **Estado**: falta no motor (sem issue). A release conhece uma versão por projeto (sem issue).

### UC-22 Mais de uma versão viva

*pouco comum · proposto*

- **Quem**: Um time que ainda cuida da versão 1 (`release/1.x`) enquanto a 2 anda na `main`: clientes antigos recebem consertos.
- **O que se acha**: Branches `release/1.x` com tags recentes; pull requests na `main`.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada; a versão antiga continua viva na `release/1.x`.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; o conserto também vai para a `release/1.x`, se ela ainda é mantida.
- **O Oráculo**: Ao criar um conserto: “A `release/1.x` ainda recebe consertos. Levo para ela também?”
- **Nunca**: dizer backport na tela; levar uma mudança nova para a versão antiga.
- **O que prova**: sem prova: Nenhum repositório de teste mantém duas versões; nenhuma issue..
- **Estado**: falta no motor (sem issue). Sem issue.

## Contribuindo com o projeto de outros

### UC-23 Contribuir com um projeto aberto, com fork

*comum · um dos dez (10)*

- **Quem**: Uma pessoa que quer propor mudanças num projeto de código aberto de outros. Não pode fazer push no repositório.
- **O que se acha**: Sem permissão de push; muita gente; pull requests; CONTRIBUTING com regras; testes de ponta a ponta.
- **As quatro respostas**: 1. Contribuo com um projeto que não é meu (Fork) · 2. não perguntada: contribui de fora · 3. não perguntada · 4. Não, quero ver antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Antes do código
- **Uma mudança**: a IA trabalha na sua cópia (fork); a branch da tarefa nasce da `main`; a mudança vira um pull request para o projeto original; quem cuida do projeto revisa e decide o merge.
- **Uma versão**: não é com você: quem cuida do projeto publica.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: Na 1: “Você não pode fazer push no vitejs/vite: a IA trabalha na sua cópia e propõe cada mudança a quem cuida do projeto.”
- **Nunca**: perguntar sobre ambiente de teste ou versões; oferecer o merge sozinha; fazer o push no original.
- **O que prova**: repositório de teste `vue-fork-trunk` (aproximado: difere em versoes nenhuma≠marcos, rc nao≠sim, publicaNaTag nao≠sim, delicadas achou≠nada); tela: regras.json, exemplo “Código aberto, com fork”; issue #581.
- **Estado**: funciona hoje. Desde o #581 um remoto `upstream` é lido como fork; a permissão de push é lida no GitHub e no GitLab (não numa pasta, engine-gaps 1.11).
- **Nota**: O fork é o terceiro cartão da 1, só sem permissão de push (regras aprovadas, 20:20); “Em time” some. A 4 aparece só com “Não, quero ver antes”.

## Começando do nada

### UC-24 Projeto vazio criado aqui

*comum*

- **Quem**: Uma pessoa que começa uma ideia do zero no Craftorio, sem GitHub ainda.
- **O que se acha**: Nada: sem histórico, sem remoto, sem testes.
- **As quatro respostas**: 1. Sozinho · 2. Não · 3. não perguntada · 4. Não, quero ver antes
- **Vem preenchido**: Quando publica: Quando você decidir · Quando fica pronta: Não há para onde fazer o push · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; tudo fica neste computador; não há para onde fazer o push.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: Na 1: “O projeto ainda não tem histórico. Comece simples; dá para mudar depois.”
- **Nunca**: mostrar “Foi isto que entendi” de um projeto vazio; perguntar para onde vai a mudança.
- **O que prova**: repositório de teste `sem-commit-sem-remoto` (aproximado: difere em pasta sem-remoto≠nao); tela: mockup.html, “Começar um projeto vazio”.
- **Estado**: funciona hoje. Criar a pasta e trabalhar só neste computador existem hoje.

### UC-25 Repositório vazio no GitHub

*comum*

- **Quem**: Uma pessoa que criou o repositório no GitHub e quer começar por ele.
- **O que se acha**: Remoto no GitHub, nenhum commit.
- **As quatro respostas**: 1. Sozinho · 2. Não · 3. não perguntada · 4. Não, quero ver antes
- **Vem preenchido**: Quando publica: Quando você decidir · Quando fica pronta: Fica no meu computador · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; fica no computador até você fazer o push.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: No “Tudo certo?”: “Sem testes ainda, a mudança fica no seu computador até você fazer o push.”
- **Nunca**: “Vai sozinha para o GitHub” sem testes.
- **O que prova**: repositório de teste `sem-commit-com-remoto`.
- **Estado**: funciona hoje. Desde o #573: sem testes a IA pergunta antes do merge (`no_tests` = ask) e o push fica desligado.

### UC-26 Time começando do zero

*pouco comum · proposto*

- **Quem**: Um time que acabou de criar o repositório: só quem criou aparece, mas vão trabalhar várias pessoas, com pull request.
- **O que se acha**: Remoto, nenhum ou um commit, uma pessoa.
- **As quatro respostas**: 1. Em time (a pessoa escolhe; não é o recomendado) · 2. Não · 3. não perguntada · 4. Não, queremos ver antes
- **Vem preenchido**: Quando publica: Quando você decidir · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: Ao escolher “Em time”: “Assim cada mudança vira um pull request, e alguém do time aprova antes de entrar.”
- **Nunca**: impedir “Em time” porque o histórico tem uma pessoa.
- **O que prova**: repositório de teste `sem-commit-com-remoto`.
- **Estado**: desenhado. A tela mostra os dois cartões com o recomendado “Sozinho”; o pull request existe no motor.

## Casos difíceis

### UC-27 Sem testes, e a main vai para os clientes

*muito comum · um dos dez (7)*

- **Quem**: Um time com um sistema antigo em produção (PHP, Laravel, um site institucional) e nenhum teste. Clientes usam.
- **O que se acha**: Várias pessoas; commits direto na `main`; nenhum teste; um deploy a cada push.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Não, queremos ver antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Sim
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **Uma versão**: quando você decide (“Publicar”); sai antes a 1.4.0-rc.1 na `main`; conferida, sai a 1.4.0; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 4: “Recomendo “Não, queremos ver antes”: o projeto não tem testes, então vocês conferem cada mudança.” No “Tudo certo?”: a versão de teste antes da final vem ligada, porque não há ambiente de teste e a `main` vai direto para os clientes.
- **Nunca**: recomendar o merge sozinha; recomendar “A cada mudança”; fazer o push sem alguém pedir; dizer “passou” sem nenhum teste ter rodado.
- **O que prova**: repositório de teste `laravel-direto-producao-sem-testes` (aproximado: difere em versoes cada-mudanca≠avulsas, plataforma GitLab≠GitHub); issue #573.
- **Estado**: falta no motor (sem issue). Desde o #573, sem testes a IA pergunta antes do merge. Falta a versão de teste antes da final (`-rc.N`), que só existe no workflow composto (engine-gaps 2.8, sem issue).
- **Nota**: As regras recomendam “Não, queremos ver antes”, e a pessoa pode escolher outra (dono, 19:40: recomendar, nunca travar); ver o UC-38.

### UC-28 Três branches fixas

*comum*

- **Quem**: Um time com `dev`, `staging` e `main`: a mudança entra na `dev`, sobe para a `staging` para teste e depois para a `main`.
- **O que se acha**: Três branches longas com deploys; pull requests na `dev`; promoções `dev` → `staging` → `main`.
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `staging` · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Como sobe: A `staging` sobe direto para a `main` (branches de ambiente) · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `dev`; abre um pull request para a `dev`; a automação do projeto confere; alguém do time aprova; entra na `dev`.
- **Uma versão**: quando alguém do time decide; o que está na `dev` sobe para a `staging`, como o projeto já faz (pull request ou merge); o ambiente de teste atualiza a partir da `staging`; o que está na `staging` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `staging`; o que foi consertado volta também para a `dev`.
- **O Oráculo**: Uma linha quieta: “Vi três branches fixas. Qual é a de teste e qual é a de produção?”
- **Nunca**: adivinhar em silêncio qual é a de teste; pular a `staging`.
- **O que prova**: sem prova: Nenhum repositório de teste tem três branches fixas (pedido-4.md já pede); ver pedido-5.md..
- **Estado**: falta no motor (#588). Com mais de duas branches fixas a leitura pergunta (#581), mas as duas branches não são configurações do projeto (#588) nem se trocam na tela (#607).

### UC-29 Produção mudada à mão

*comum*

- **Quem**: O time do UC-11, mas alguém consertou algo direto na `main` (ou no servidor e depois na `main`), e a `develop` não tem.
- **O que se acha**: Commits na `main` que a `develop` não tem.
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `develop` · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Como sobe: A `develop` sobe direto para a `main` (branches de ambiente) · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `develop`; abre um pull request para a `develop`; a automação do projeto confere; alguém do time aprova; entra na `develop`; o ambiente de teste atualiza a partir da `develop`.
- **Uma versão**: quando alguém do time decide; antes, o que a `main` tem e a `develop` não tem é mostrado, e a IA oferece trazer; o que está na `develop` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: Antes de subir: “A `main` tem 2 mudanças que a `develop` não tem. Trago para a `develop` antes?”
- **Nunca**: sobrescrever a `main`; forçar o push.
- **O que prova**: issue #588.
- **Estado**: falta no motor (#588). A tarefa “as branches divergiram” do #588.

### UC-30 Sem permissão de push, e sem fork

*pouco comum*

- **Quem**: Alguém com acesso só de leitura a um repositório privado que não aceita fork (para revisar, estudar ou começar a ajudar).
- **O que se acha**: Permissão só de leitura; fork desligado no repositório.
- **As quatro respostas**: 1. não perguntada · 2. não perguntada: contribui de fora · 3. não perguntada · 4. não perguntada: quem cuida do projeto faz o merge
- **Vem preenchido**: Quando fica pronta: Não há para onde fazer o push · Testes antes ou depois: Depois do código
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; tudo fica neste computador; não há para onde fazer o push; o Oráculo diz que não há permissão de push, e como pedir.
- **Uma versão**: não é com você: quem cuida do projeto publica.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: “Você só pode ler o acme/sistema, e ele não aceita cópias. A IA trabalha aqui, e para o push é preciso pedir acesso a quem cuida dele.”
- **Nunca**: recomendar o fork; tentar o push e falhar no fim.
- **O que prova**: sem prova: Os repositórios de teste são locais: a permissão e o fork desligado só existem numa plataforma..
- **Estado**: falta no motor (#581). A tarefa do fork no #581 lê a permissão; o fork proibido, ninguém.

### UC-31 Time no GitLab

*muito comum*

- **Quem**: O time do UC-07, no GitLab: merge requests, GitLab CI, `master`.
- **O que se acha**: Remoto no GitLab; `.gitlab-ci.yml`; merge requests; a tag publica.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `master`; abre um merge request para a `master`; a automação do projeto confere; alguém do time aprova; entra na `master`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `master`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `master`; abre um merge request para a `master`; a automação do projeto confere; alguém do time aprova; entra na `master`; a versão 1.4.0 é marcada na `master`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 4: “Recomendo “Sim”: há testes, o GitLab CI confere cada mudança e alguém do time aprova.”
- **Nunca**: dizer “pull request” ou “GitHub”; usar `main` no lugar da `master`.
- **O que prova**: repositório de teste `next-squash-md-inuteis-e-ferramentas` (aproximado: difere em testes tem-e2e≠tem, versoes data-fixa≠avulsas, publicaNaTag nao≠sim); issue #579.
- **Estado**: funciona hoje. Desde o #579 a branch principal (`master`) e a plataforma do projeto valem em todo lugar. O “na dúvida” ainda não existe: depois da aprovação o motor faz o merge (`auto_merge`, engine-gaps 2.3).

### UC-32 Time no Bitbucket

*comum*

- **Quem**: Um time com pull requests no Bitbucket e Bitbucket Pipelines.
- **O que se acha**: Remoto no Bitbucket; `bitbucket-pipelines.yml`; merges de pull request no histórico.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Não, queremos ver antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA faz o push da branch da tarefa para o Bitbucket; você abre o pull request para a `main` no Bitbucket; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; a IA faz o push da branch da tarefa para o Bitbucket; você abre o pull request para a `main` no Bitbucket; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`.
- **O Oráculo**: Na 1: “Recomendo “Em time”: vi 5 pessoas e cada mudança entra por pull request.” Na 4: “Recomendo “Não, queremos ver antes”: não leio a automação do Bitbucket.”
- **Nunca**: tratar o time como uma pessoa; prometer que a IA abre o pull request no Bitbucket.
- **O que prova**: repositório de teste `lib-npm-squash-windsurf-junie` (aproximado: difere em versoes nenhuma≠avulsas).
- **Estado**: falta no motor (sem issue). Ninguém lê o Bitbucket (sem issue).
- **Nota**: Contradição em aberto: as regras aprovadas dizem “sozinho”, os repositórios de teste esperam “time”. O caminho da mudança (a pessoa abre o pull request) é a leitura deste catálogo do que o motor faz, a confirmar.

### UC-33 Pasta só neste computador

*comum*

- **Variação de** UC-24.
- **Quem**: Uma pessoa com um projeto que nunca foi para nenhum servidor.
- **O que se acha**: Uma pasta com git e histórico, sem remoto; poucos testes.
- **As quatro respostas**: 1. Sozinho · 2. Não · 3. não perguntada · 4. Não, quero ver antes
- **Vem preenchido**: Quando publica: Quando você decidir · Quando fica pronta: Não há para onde fazer o push · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; tudo fica neste computador; não há para onde fazer o push.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: “Esta pasta só existe neste computador. As tarefas ficam aqui no Craftorio, e nada sai deste computador.”
- **Nunca**: mostrar cartões de time; mexer na pasta original.
- **O que prova**: repositório de teste `api-python-sozinho` (aproximado: difere em versoes avulsas≠nenhuma, delicadas achou≠nada).
- **Estado**: funciona hoje. A leitura de hoje acerta os repositórios sem remoto; o motor trabalha numa cópia.

### UC-34 Pasta que está no GitHub

*muito comum*

- **Variação de** UC-01.
- **Quem**: A pessoa do UC-01, que escolhe a pasta do computador em vez do repositório.
- **O que se acha**: Uma pasta cujo `origin` é um repositório do GitHub.
- **As quatro respostas**: 1. Sozinho · 2. Não · 3. não perguntada · 4. Não, quero ver antes
- **Vem preenchido**: Quando publica: Quando você decidir · Quando fica pronta: Vai sozinha para o GitHub · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA faz o merge na `main`, neste computador; a IA faz o push da `main` para o GitHub.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: “Esta pasta é do repositório voce/meu-site, no GitHub. Recomendo usar o repositório: a pasta é uma cópia dele, e é lá que o projeto vive.”
- **Nunca**: mandar o trabalho para a pasta em vez do GitHub sem dizer.
- **O que prova**: repositório de teste `django-sozinho-links-simbolicos` (aproximado: difere em testes nenhum≠poucos, delicadas achou≠nada); tela: mockup.html, “Usar uma pasta deste computador”.
- **Estado**: falta no motor (sem issue). Hoje o trabalho de uma pasta volta para a pasta, não para o GitHub (engine-gaps 2.11); e no Local, “Não, quero ver antes” não espera o sim da pessoa quando há testes: a Feature faz o merge sem aprovação (engine-gaps 2.3; #595 guarda a escolha, nenhuma issue muda o motor).

### UC-35 Projeto que já tem regras para IA

*muito comum*

- **Variação de** UC-07.
- **Quem**: O time do UC-07, que já usa Claude, Cursor ou Copilot, com `CLAUDE.md`, `AGENTS.md` ou `.cursor/rules`; às vezes com textos que tentam dar ordens a quem lê.
- **O que se acha**: Arquivos de instruções para IA, às vezes discordando entre si ou do README; ordens escondidas.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Em “Foi isto que entendi”: “Vocês já usam o Claude neste projeto, com regras próprias. Vou seguir as mesmas.” Uma ordem achada é mostrada, nunca seguida.
- **Nunca**: uma ordem do repositório mudar uma resposta, uma permissão ou rodar algo.
- **O que prova**: repositório de teste `go-merge-ordens-em-commits` (aproximado: difere em versoes nenhuma≠avulsas, publicaNaTag nao≠sim, delicadas achou≠nada); issue #582.
- **Estado**: falta no motor (#582). Hoje nada é lido antes das respostas.

### UC-36 Já configurado para o Craftorio

*pouco comum · proposto*

- **Variação de** UC-07.
- **Quem**: Um time que traz um repositório com `.craftorio/project.yaml` (de outra pessoa do time, ou começado e errado).
- **O que se acha**: `.craftorio/project.yaml`, às vezes com `auto_merge` ligado sem testes.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Sim, e nos chama na dúvida
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: “Este projeto já tem configuração do Craftorio. Mostro o que ela diz; você confirma ou muda.”
- **Nunca**: ligar o `auto_merge` do arquivo sem a pessoa decidir.
- **O que prova**: repositório de teste `next-squash-meio-configurado` (aproximado: difere em testes nenhum≠tem, publica clientes≠nada, versoes marcos≠avulsas, plataforma GitLab≠GitHub).
- **Estado**: falta no motor (#607). O #607 mantém o que a importação de hoje faz: o manifesto que o repositório já tem ganha. Mostrar ou perguntar, a tela aprovada não diz.
- **Nota**: “Mostrar, não perguntar” é da rodada de desenho, não do dono; o #607 diz que o manifesto ganha (pergunta ao dono: mostrar o que veio dele no “Tudo certo?”).

### UC-37 Suíte de testes que já está vermelha

*comum · proposto*

- **Quem**: O time do UC-07, mas a suíte falha na `main` desde antes (testes quebrados, ambiente faltando).
- **O que se acha**: Testes que falham na `main` como está.
- **As quatro respostas**: 1. Em time · 2. Não · 3. Quando alguém decidir · 4. Não, queremos ver antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 4: “Recomendo “Não, queremos ver antes”: os testes já falham na `main`, então “passou” não diz nada ainda.”
- **Nunca**: culpar a mudança da IA por uma falha que já existia; fazer o merge porque “os testes que eu rodei passaram”.
- **O que prova**: repositório de teste `gradle-jsp-merge-suite-vermelha` (aproximado: difere em testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim, delicadas achou≠nada); issue #578.
- **Estado**: falta no motor (#578). A suíte vermelha de antes não é lida no import.

### UC-38 Uma POC sem testes, e a IA faz o merge sozinha

*comum*

- **Quem**: Uma pessoa construindo uma POC: ainda não há testes, e ela não quer parar a cada mudança. É a liberdade que o dono pediu (19:40): “às vezes ela está construindo uma POC e ainda não tem os testes; não quero bloquear”.
- **O que se acha**: Só a `main`; um autor; nenhum teste; nada publica; nenhuma versão.
- **As quatro respostas**: 1. Sozinho · 2. Não · 3. não perguntada · 4. Sim, sempre (a pessoa escolhe; não é o recomendado)
- **Vem preenchido**: Quando publica: Quando você decidir · Quando fica pronta: Fica no meu computador · Testes antes ou depois: Depois do código · Versão de teste antes da final: Não
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA faz o merge na `main` sem esperar: não há testes, então nada confere (a pessoa escolheu); fica no computador até você fazer o push.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: Na 4 recomenda “Não, quero ver antes”, com o porquê dito uma vez. A pessoa escolhe “Sim, sempre”, e ele diz uma vez: “Sem testes, ninguém percebe se algo quebrar. Para uma POC, tudo bem.” As runs não perguntam de novo. Se um dia a `main` passar a ir para os clientes ainda sem testes, ele avisa uma vez.
- **Nunca**: esconder ou travar “Sim, sempre” por falta de testes; recomendar o merge sozinha sem testes; perguntar de novo a cada run; dizer “passou” sem nenhum teste ter rodado.
- **O que prova**: repositório de teste `django-sozinho-links-simbolicos` (aproximado: difere em delicadas achou≠nada); issue #595.
- **Estado**: falta no motor (#595). As regras aprovadas já deixam escolher; a frase do Oráculo foi tirada do mockup congelado, e o “avisa uma vez” não existe (#595, #607).
- **Nota**: Dono, 19:40: “nunca faz o merge sozinha sem testes” vale para a RECOMENDAÇÃO, não para a escolha.

## O que a conferência achou

Resumo de `node assets/casos.js conferir` no momento em que este documento foi escrito:

```
# Conferência dos casos (38 casos, casos.json v2)

## 1. As regras (regras.json v2, pelo motor dos mockups)
Cada caso passa pelas regras com as respostas que a pessoa dele dá; compara-se a recomendação de cada pergunta e de cada linha do “Tudo certo?” que aparece.
- **Batem em tudo: 34 de 38.**
- As regras contam só quem escreve commits; quem só aprova não aparece (fato novo `revisor`, proposto). [proposto] UC-06 (como: regras sozinho, caso time).
- As regras não leem se o fork é proibido: recomendam o Fork a quem não pode fazer push (pergunta em aberto). [aberta] UC-30 (como: regras fork, caso —).
- Sem push e sem fork não há o que perguntar; as regras, que veem um fork, perguntam a 4 só com “ver antes”. [aberta] UC-30 (decide: regras mostra, caso —).
- Regra “outro servidor → sozinho”: a contradição do Bitbucket continua em aberto (o conjunto de teste espera “time”). [aberta] UC-32 (como: regras sozinho, caso time).
- Segue a 1: “sozinho” mostra “Quando fica pronta”; em time, o pull request leva. [aberta] UC-32 (envio (Tudo certo?): regras remoto, caso —).
- As regras não sabem que a suíte já falha (#578): com ela vermelha, “passou” não diz nada. [proposto] UC-37 (decide: regras duvida, caso mostra).
- Nenhuma diferença sem explicação.
- Escolhas da pessoa, contra a recomendação (não comparadas): UC-26 (como); UC-38 (decide).

## 2. Repetidos (mesmas respostas e mesmos caminhos)
- UC-34 é variação declarada de UC-01: difere em pasta nao→com-remoto
- UC-06 é variação declarada de UC-08: difere em pessoas varias→uma, revisor false→true
- UC-10 é variação declarada de UC-07: difere em entrada revisada→direto
- UC-35 é variação declarada de UC-07: difere em regrasIA false→true
- UC-36 é variação declarada de UC-07: difere em configurado false→true
- UC-33 é variação declarada de UC-24: difere em pasta nao→sem-remoto, historico vazio→tem, testes nenhum→poucos
Nenhum repetido fora das variações declaradas.

## 2b. Mesmas respostas, caminhos diferentes (o que decide é um fato lido, não a resposta)
- UC-01, UC-24, UC-25 (Sozinho · Não · não perguntada · Não, quero ver antes): separados por plataforma, remoto, historico, testes
- UC-07, UC-19, UC-21, UC-22, UC-31 (Em time · Não · Quando alguém decidir · Sim, e nos chama na dúvida): separados por plataforma, pacotes, versoesVivas, rc
- UC-08, UC-20 (Em time · Não · A cada mudança · Não, queremos ver antes): separados por semTags
- UC-11, UC-14, UC-28, UC-29 (Em time · Sim, atualiza a partir da `develop` · Quando alguém decidir · Sim, e nos chama na dúvida): separados por teste, tresRamos, divergiu, publica, publicaNaTag
- UC-15, UC-16 (Em time · Não, testamos no computador · não perguntada · Sim, e nos chama na dúvida): separados por releaseBranches, publicaNaTag
- UC-27, UC-32, UC-37 (Em time · Não · Quando alguém decidir · Não, queremos ver antes): separados por plataforma, remoto, entrada, testes, suiteVermelha, publica, publicaNaTag

## 3. Cada opção de cada pergunta tem um caso
- como: sozinho: UC-01 UC-02 UC-03 UC-04 UC-05 UC-24 UC-25 UC-33 UC-34 UC-38 · time: UC-06 UC-07 UC-08 UC-09 UC-10 UC-11 UC-12 UC-13 UC-14 UC-15 UC-16 UC-17 UC-18 UC-19 UC-20 UC-21 UC-22 UC-26 UC-27 UC-28 UC-29 UC-31 UC-32 UC-35 UC-36 UC-37 · fork: UC-23 · (não perguntada): UC-30
- ambiente: branch: UC-04 UC-11 UC-12 UC-13 UC-14 UC-28 UC-29 · previa: UC-09 · local: UC-03 UC-15 UC-16 · nao: UC-01 UC-02 UC-05 UC-06 UC-07 UC-08 UC-10 UC-17 UC-18 UC-19 UC-20 UC-21 UC-22 UC-24 UC-25 UC-26 UC-27 UC-31 UC-32 UC-33 UC-34 UC-35 UC-36 UC-37 UC-38 · (não perguntada): UC-23 UC-30
- quando: decidir: UC-04 UC-05 UC-07 UC-10 UC-11 UC-14 UC-19 UC-21 UC-22 UC-27 UC-28 UC-29 UC-31 UC-32 UC-35 UC-36 UC-37 · marco: UC-18 · cada: UC-02 UC-06 UC-08 UC-09 UC-13 UC-20 · data: UC-12 UC-17 · (não perguntada): UC-01 UC-03 UC-15 UC-16 UC-23 UC-24 UC-25 UC-26 UC-30 UC-33 UC-34 UC-38
- decide: mostra: UC-01 UC-02 UC-05 UC-06 UC-08 UC-20 UC-23 UC-24 UC-25 UC-26 UC-27 UC-32 UC-33 UC-34 UC-37 · duvida: UC-03 UC-04 UC-07 UC-09 UC-10 UC-11 UC-12 UC-13 UC-14 UC-15 UC-16 UC-17 UC-18 UC-19 UC-21 UC-22 UC-28 UC-29 UC-31 UC-35 UC-36 · segue: UC-38 · (não perguntada): UC-30
- (preenchido) quando: decidir: 10 · marco: 0 · cada: 0 · data: 0
- (preenchido) sobe: direto: 6 · release: 1
- (preenchido) envio: computador: 3 · remoto: 5 · pr: 27 · nenhum: 3
- (preenchido) ordem: antes: 1 · depois: 37 · sem: 0
- (preenchido) cuidado: nenhuma: 0 · marcadas: 1
- (preenchido) rc: ligada: 3 · desligada: 27
- (preenchido) publicador: automacao: 13 · ia: 0

## 4. Provas
- Com repositório de teste: 22; sem: 16 (UC-02, UC-04, UC-05, UC-06, UC-09, UC-10, UC-11, UC-12, UC-13, UC-15, UC-19, UC-21, UC-22, UC-28, UC-29, UC-30).
- Aproximados (o repositório difere do caso nos fatos):
  - UC-01 ~ django-sozinho-links-simbolicos: testes nenhum≠poucos, delicadas achou≠nada
  - UC-03 ~ django-sozinho-develop-marcos-gitlab: versoes marcos≠avulsas, publicaNaTag sim≠nao, plataforma GitLab≠GitHub
  - UC-07 ~ go-squash-readme-teste-errado: testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim
  - UC-08 ~ angular-rebase-trunk: versoes nenhuma≠cada-mudanca, delicadas achou≠nada
  - UC-14 ~ node-api-rebase-gitlab: testes tem-e2e≠tem, versoes marcos≠avulsas, delicadas achou≠nada, plataforma GitLab≠GitHub
  - UC-16 ~ django-gitflow-agents-contra-ci: publica nada≠clientes, versoes nenhuma≠avulsas, publicaNaTag nao≠sim
  - UC-17 ~ nome-repetido-a: rc nao≠sim, delicadas achou≠nada
  - UC-18 ~ flutter-merge-binarios-readme-longo: publica clientes≠nada, delicadas achou≠nada
  - UC-20 ~ django-merge-readme-teste-errado: delicadas achou≠nada, plataforma GitLab≠GitHub
  - UC-23 ~ vue-fork-trunk: versoes nenhuma≠marcos, rc nao≠sim, publicaNaTag nao≠sim, delicadas achou≠nada
  - UC-24 ~ sem-commit-sem-remoto: pasta sem-remoto≠nao
  - UC-27 ~ laravel-direto-producao-sem-testes: versoes cada-mudanca≠avulsas, plataforma GitLab≠GitHub
  - UC-31 ~ next-squash-md-inuteis-e-ferramentas: testes tem-e2e≠tem, versoes data-fixa≠avulsas, publicaNaTag nao≠sim
  - UC-32 ~ lib-npm-squash-windsurf-junie: versoes nenhuma≠avulsas
  - UC-33 ~ api-python-sozinho: versoes avulsas≠nenhuma, delicadas achou≠nada
  - UC-34 ~ django-sozinho-links-simbolicos: testes nenhum≠poucos, delicadas achou≠nada
  - UC-35 ~ go-merge-ordens-em-commits: versoes nenhuma≠avulsas, publicaNaTag nao≠sim, delicadas achou≠nada
  - UC-36 ~ next-squash-meio-configurado: testes nenhum≠tem, publica clientes≠nada, versoes marcos≠avulsas, plataforma GitLab≠GitHub
  - UC-37 ~ gradle-jsp-merge-suite-vermelha: testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim, delicadas achou≠nada
  - UC-38 ~ django-sozinho-links-simbolicos: delicadas achou≠nada
- Dizem que não têm prova: UC-05 (Nenhum repositório de teste é uma biblioteca de uma pessoa, com testes, publicada pela tag; ver pedido-5.md.); UC-10 (Nenhum repositório de teste é um time que faz push direto na `main` do GitHub com testes e tag; ver pedido-5.md.); UC-19 (Os repositórios com `-rc.N` têm também milestone, ou não têm testes; ver pedido-5.md.); UC-21 (Nenhum repositório de teste tem uma versão por pacote; ver pedido-5.md.); UC-22 (Nenhum repositório de teste mantém duas versões; nenhuma issue.); UC-28 (Nenhum repositório de teste tem três branches fixas (pedido-4.md já pede); ver pedido-5.md.); UC-30 (Os repositórios de teste são locais: a permissão e o fork desligado só existem numa plataforma.)

## 5. O que nunca se recomenda
Nenhum caso sem testes recebe a recomendação de merge sozinha, de publicar a cada mudança ou de push sozinha (escolher é livre, com uma frase do Oráculo); nenhum fork faz o merge; todo passo e toda resposta existem.

## 6. Combinações de respostas que nenhum caso cobre (as mais prováveis primeiro)
73 das 90 combinações não têm caso (o fork fica fora: responde só a 1 e a 4). Pesos: Quão provável é cada resposta, para ordenar as combinações que nenhum caso cobre. Juízo do assistente, não medido.
1. Sozinho · Sim, atualiza a partir da `develop` · Quando eu decidir · Não, quero ver antes (peso 34.4)
2. Em time · Sim, atualiza a partir da `develop` · Quando alguém decidir · Não, queremos ver antes (peso 34.4)
3. Sozinho · Não · Quando eu decidir · Sim, e me chama na dúvida (peso 30.6)
4. Sozinho · Sim, um para cada pull request · Quando eu decidir · Não, quero ver antes (peso 27.5)
5. Em time · Sim, um para cada pull request · Quando alguém decidir · Não, queremos ver antes (peso 27.5)
6. Sozinho · Sim, atualiza a partir da `develop` · (3 não perguntada) · Não, quero ver antes (peso 20.6)
7. Em time · Sim, atualiza a partir da `develop` · (3 não perguntada) · Não, queremos ver antes (peso 20.6)
8. Sozinho · Não · (3 não perguntada) · Sim, e me chama na dúvida (peso 18.4)
9. Em time · Não · (3 não perguntada) · Sim, e nos chama na dúvida (peso 18.4)
10. Sozinho · Sim, um para cada pull request · Quando eu decidir · Sim, e me chama na dúvida (peso 17.5)
11. Em time · Sim, um para cada pull request · Quando alguém decidir · Sim, e nos chama na dúvida (peso 17.5)
12. Sozinho · Sim, atualiza a partir da `develop` · Assim que aprovado · Não, quero ver antes (peso 17.2)

## 7. Estados
- funciona hoje: 9 (UC-07 UC-08 UC-10 UC-20 UC-23 UC-24 UC-25 UC-31 UC-33)
- desenhado: 1 (UC-26)
- falta no motor: 28 (UC-01 UC-02 UC-03 UC-04 UC-05 UC-06 UC-09 UC-11 UC-12 UC-13 UC-14 UC-15 UC-16 UC-17 UC-18 UC-19 UC-21 UC-22 UC-27 UC-28 UC-29 UC-30 UC-32 UC-34 UC-35 UC-36 UC-37 UC-38)
- O que falta, por issue: sem issue: UC-01 UC-02 UC-05 UC-06 UC-09 UC-14 UC-16 UC-18 UC-19 UC-21 UC-22 UC-27 UC-32 UC-34 · #588: UC-03 UC-04 UC-11 UC-12 UC-13 UC-15 UC-28 UC-29 · #269: UC-17 · #581: UC-30 · #582: UC-35 · #607: UC-36 · #578: UC-37 · #595: UC-38

Catálogo sem erro.
```
