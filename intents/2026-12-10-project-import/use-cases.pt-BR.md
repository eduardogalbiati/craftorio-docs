# Os casos de uso da importação

Tradução de `use-cases.md`. Parte do intent `intent.pt-BR.md`.

Escrito por `node assets/casos.js escrever` a partir de `assets/casos.json`: não edite à mão; mude o JSON e escreva de novo. Como o catálogo é usado e como um caso entra, muda e sai: `validation.md`.

**37 casos**: 30 com respostas ou caminhos próprios e 7 variações (as mesmas respostas e caminhos de outro caso, mas o que se acha no projeto muda o que a tela deve recomendar ou mostrar). 10 são **propostos** pelo assistente (jeitos comuns que o dono não citou), com o quanto são comuns. **Funcionam hoje: 6 (UC-05, UC-07, UC-10, UC-20, UC-24, UC-33).**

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

## As quatro perguntas (dono, 19:15)

Na importação entra só o que muda o dia a dia. Tudo o mais vem preenchido no “Tudo certo?”, cada linha com a sua razão. O conserto urgente não é da importação: ao criar um conserto se pergunta “Está quebrado para os clientes agora?”.

1. “Você trabalha sozinho ou em time?”: “Sozinho” / “Em time”
2. “Vocês têm um ambiente de teste?”: “Sim, atualiza a partir da `{teste}`” / “Sim, um para cada pull request” / “Não, testo no meu computador” / “Não, o que fica pronto já vai para os clientes”
3. “Quando vocês publicam?”: “Quando alguém decidir” / “Toda semana” / “Assim que aprovado” / “Quando eu decidir” / “Quando um conjunto de tarefas fecha (milestone)” / “A cada mudança” / “Em data fixa (release train)”. Com ambiente de teste o título é “Quando o que está no teste vai para os clientes?” e aparecem as três primeiras opções; sem, as quatro últimas; não é feita quando nada foi publicado ainda.
4. “A IA pode juntar o código sozinha?”: “Não, me mostra antes” / “Sim”

## Todos os casos

| Nº | Nome | 1. Sozinho ou time | 2. Ambiente de teste | 3. Quando publica | 4. Junta sozinha | Uma mudança | Uma versão | Estado |
|---|---|---|---|---|---|---|---|---|
| UC-01 | Sozinho, nada no ar | Sozinho | Não, testo no meu computador | — | Não, me mostra antes | de `main` › seu sim › junta na `main` (aqui) › fica aqui | você decide › tag na `main` | falta no motor #573 |
| UC-02 | Sozinho, a main vai para os clientes | Sozinho | Não, o que fica pronto já vai para os clientes | — | Não, me mostra antes | de `main` › seu sim › junta na `main` (aqui) › fica aqui › você envia › clientes | sem versão à parte | falta no motor #573 |
| UC-03 | Sozinho, develop para testar no computador | Sozinho | Não, testo no meu computador | Quando eu decidir | Não, me mostra antes | de `develop` › seu sim › junta na `develop` (aqui) › vai para o GitHub | acumula na `develop` › testa aqui › você decide › `develop` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-04 | Sozinho, develop atualiza um ambiente de teste | Sozinho | Sim, atualiza a partir da `develop` | Quando alguém decidir | Não, me mostra antes | de `develop` › seu sim › junta na `develop` (aqui) › vai para o GitHub › teste | você decide › `develop` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-05 | Sozinho, uma biblioteca que a tag publica *(proposto)* | Sozinho | Não, testo no meu computador | Quando eu decidir | Não, me mostra antes | de `main` › seu sim › junta na `main` (aqui) › vai para o GitHub › automação | você decide › tag na `main` › a tag publica | funciona hoje |
| UC-06 | Uma pessoa programa, outra aprova *(proposto)* | Em time | Não, o que fica pronto já vai para os clientes | — | Não, me mostra antes | de `main` › PR → `main` › automação › aprovação › `main` › clientes | sem versão à parte | falta no motor #581 |
| UC-07 | Time, pull request na main, nada vai sozinho para o ar | Em time | Não, testo no meu computador | Quando eu decidir | Sim | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica | funciona hoje |
| UC-08 | Time, a main vai para os clientes a cada merge | Em time | Não, o que fica pronto já vai para os clientes | — | Não, me mostra antes | de `main` › PR → `main` › automação › aprovação › `main` › clientes | sem versão à parte | falta no motor #581 |
| UC-09 | Time com uma prévia em cada pull request *(proposto)* | Em time | Sim, um para cada pull request | Assim que aprovado | Não, me mostra antes | de `main` › PR → `main` › prévia › automação › aprovação › `main` › clientes | ao aprovar › clientes | falta no motor (sem issue) |
| UC-10 | Time que envia direto na main *(proposto)* | Em time | Não, testo no meu computador | Quando eu decidir | Sim | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica | funciona hoje |
| UC-11 | Branches de ambiente: develop no teste, alguém decide subir | Em time | Sim, atualiza a partir da `develop` | Quando alguém decidir | Sim | de `develop` › PR → `develop` › automação › aprovação › `develop` › teste | alguém decide › `develop` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-12 | Branches de ambiente com staging, toda semana | Em time | Sim, atualiza a partir da `staging` | Toda semana | Sim | de `staging` › PR → `staging` › automação › aprovação › `staging` › teste | toda semana › `staging` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-13 | Branches de ambiente, sobe assim que aprovado | Em time | Sim, atualiza a partir da `homolog` | Assim que aprovado | Sim | de `homolog` › PR → `homolog` › automação › aprovação › `homolog` › teste | ao aprovar › `homolog` → `main` › clientes | falta no motor #588 |
| UC-14 | A main atualiza o teste, a tag publica para os clientes *(proposto)* | Em time | Sim, atualiza a partir da `main` | Quando alguém decidir | Sim | de `main` › PR → `main` › automação › aprovação › `main` › teste | alguém decide › tag na `main` › a tag publica | falta no motor (sem issue) |
| UC-15 | Time com develop testada no computador | Em time | Não, testo no meu computador | Quando eu decidir | Sim | de `develop` › PR → `develop` › automação › aprovação › `develop` | acumula na `develop` › testa aqui › você decide › `develop` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-16 | Git Flow completo | Em time | Não, testo no meu computador | Quando eu decidir | Sim | de `develop` › PR → `develop` › automação › aprovação › `develop` | você decide › `release/x` da `develop` › testada ali › PR → `main` › `main` › tag na `main` › clientes › volta à `develop` | falta no motor (sem issue) |
| UC-17 | Versão em data fixa (release train) | Em time | Não, testo no meu computador | Em data fixa (release train) | Sim | de `main` › PR → `main` › automação › aprovação › `main` | no dia › rc, depois tag › tag na `main` | falta no motor (sem issue) |
| UC-18 | Versão quando um conjunto de tarefas fecha (milestone) | Em time | Não, testo no meu computador | Quando um conjunto de tarefas fecha (milestone) | Sim | de `main` › PR → `main` › automação › aprovação › `main` | conjunto fecha › tag na `main` › a tag publica | falta no motor (sem issue) |
| UC-19 | Versão de teste antes da final (release candidate) | Em time | Não, testo no meu computador | Quando eu decidir | Sim | de `main` › PR → `main` › automação › aprovação › `main` | você decide › rc, depois tag › a tag publica | falta no motor (sem issue) |
| UC-20 | Cada mudança vira uma versão | Em time | Não, o que fica pronto já vai para os clientes | A cada mudança | Não, me mostra antes | de `main` › PR → `main` › automação › aprovação › `main` › clientes | cada mudança é versão | funciona hoje |
| UC-21 | Monorepo com uma versão por pacote *(proposto)* | Em time | Não, testo no meu computador | Quando eu decidir | Sim | de `main` › PR → `main` › automação › aprovação › `main` | você decide › versão por pacote › a tag publica | falta no motor (sem issue) |
| UC-22 | Mais de uma versão viva *(proposto)* | Em time | Não, testo no meu computador | Quando eu decidir | Sim | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica › `release/1.x` viva | falta no motor (sem issue) |
| UC-23 | Contribuir com um projeto aberto, com fork | — | — | — | — | na sua cópia › de `main` › PR ao original › eles juntam | não é sua | falta no motor #581 |
| UC-24 | Projeto vazio criado aqui | Sozinho | Não, testo no meu computador | — | Não, me mostra antes | de `main` › seu sim › junta na `main` (aqui) › só aqui | você decide › tag na `main` | funciona hoje |
| UC-25 | Repositório vazio no GitHub | Sozinho | Não, testo no meu computador | — | Não, me mostra antes | de `main` › seu sim › junta na `main` (aqui) › fica aqui | você decide › tag na `main` | falta no motor #573 |
| UC-26 | Time começando do zero *(proposto)* | Em time | Não, testo no meu computador | — | Não, me mostra antes | de `main` › PR → `main` › aprovação › `main` | você decide › tag na `main` | desenhado |
| UC-27 | Sem testes, e a main vai para os clientes | Em time | Não, o que fica pronto já vai para os clientes | Quando eu decidir | Não, me mostra antes | de `main` › PR → `main` › automação › aprovação › `main` › clientes | você decide › tag na `main` › clientes | falta no motor #573 |
| UC-28 | Três branches fixas | Em time | Sim, atualiza a partir da `staging` | Quando alguém decidir | Sim | de `dev` › PR → `dev` › automação › aprovação › `dev` | alguém decide › `dev` → `staging` › teste › `staging` → `main` › tag na `main` › clientes | falta no motor (sem issue) |
| UC-29 | Produção mudada à mão | Em time | Sim, atualiza a partir da `develop` | Quando alguém decidir | Sim | de `develop` › PR → `develop` › automação › aprovação › `develop` › teste | alguém decide › traz a `main` antes › `develop` → `main` › tag na `main` › clientes | falta no motor #588 |
| UC-30 | Sem permissão de enviar, e sem fork | — | — | — | — | de `main` › seu sim › junta na `main` (aqui) › só aqui › pedir acesso | não é sua | falta no motor #581 |
| UC-31 | Time no GitLab | Em time | Não, testo no meu computador | Quando eu decidir | Sim | de `master` › MR → `master` › automação › aprovação › `master` | você decide › tag na `master` › a tag publica | falta no motor #579 |
| UC-32 | Time no Bitbucket | Em time | Não, testo no meu computador | Quando eu decidir | Não, me mostra antes | de `main` › branch no Bitbucket › você abre o PR → `main` › aprovação › `main` | você decide › tag na `main` | falta no motor (sem issue) |
| UC-33 | Pasta só neste computador | Sozinho | Não, testo no meu computador | — | Não, me mostra antes | de `main` › seu sim › junta na `main` (aqui) › só aqui | você decide › tag na `main` | funciona hoje |
| UC-34 | Pasta que está no GitHub | Sozinho | Não, testo no meu computador | — | Não, me mostra antes | de `main` › seu sim › junta na `main` (aqui) › fica aqui | você decide › tag na `main` | falta no motor (sem issue) |
| UC-35 | Projeto que já tem regras para IA | Em time | Não, testo no meu computador | Quando eu decidir | Sim | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica | falta no motor #582 |
| UC-36 | Já configurado para o Craftorio *(proposto)* | Em time | Não, testo no meu computador | Quando eu decidir | Sim | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica | falta no motor (sem issue) |
| UC-37 | Suíte de testes que já está vermelha *(proposto)* | Em time | Não, testo no meu computador | Quando eu decidir | Não, me mostra antes | de `main` › PR → `main` › automação › aprovação › `main` | você decide › tag na `main` › a tag publica | falta no motor #578 |

## Os estados

- **funciona hoje**: O motor de hoje faz os três caminhos como o cartão diz, e a leitura de hoje acha os fatos de que o caso depende (engine-gaps.md). Quanto ela acerta nos repositórios de teste, diz o `conferir.js` deles.
- **desenhado**: O motor faz os caminhos, mas só as telas novas (desenhadas) chegam às respostas certas.
- **falta no motor**: Algum passo dos caminhos, ou a leitura que leva à recomendação, o motor não faz: diz a issue, ou “sem issue”.

## Sozinho

### UC-01 Sozinho, nada no ar

*muito comum · um dos dez (6)*

- **Quem**: Uma pessoa. Um site pessoal, um projeto de estudo ou um protótipo. Ninguém usa ainda, ou ela publica à mão quando quer.
- **O que se acha**: Só a `main`; um autor; poucos testes; nenhuma automação; nenhuma versão publicada.
- **As quatro respostas**: 1. Sozinho · 2. Não, testo no meu computador · 3. não perguntada: nada publicado ainda · 4. Não, me mostra antes
- **Vem preenchido**: Quando publica: Quando eu decidir · Quando fica pronta: Fica no meu computador · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; fica no computador até você enviar.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: Na 2: “Recomendo “Não, testo no meu computador”: não achei nada no projeto que publique sozinho.” No “Tudo certo?”: “Com poucos testes, a mudança fica no seu computador até você enviar.”
- **Nunca**: enviar para o GitHub sem a pessoa pedir, com poucos testes; perguntar “Quando vocês publicam?” (nada foi publicado); falar em pull request.
- **O que prova**: repositório de teste `django-sozinho-links-simbolicos` (aproximado: difere em testes nenhum≠poucos, delicadas achou≠nada); tela: mockup.html, projeto meu-site; issue #573.
- **Estado**: falta no motor (#573). Hoje a feature envia depois de juntar (`push_after_merge` = yes).

### UC-02 Sozinho, a main vai para os clientes

*muito comum · um dos dez (5)*

- **Quem**: Uma pessoa. Um site, uma loja pequena ou um SaaS de um freelancer, no ar pela Vercel, Netlify, GitHub Pages ou um servidor. Clientes usam.
- **O que se acha**: Só a `main`; um autor; testes; uma automação que publica a cada envio na `main`; nenhuma tag de versão.
- **As quatro respostas**: 1. Sozinho · 2. Não, o que fica pronto já vai para os clientes · 3. não perguntada: nada publicado ainda · 4. Não, me mostra antes
- **Vem preenchido**: Quando publica: Quando eu decidir · Quando fica pronta: Fica no meu computador · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; fica no computador até você enviar; você envia quando quiser; o que entra na `main` chega aos clientes.
- **Uma versão**: não há versão à parte: o que entra já está no ar.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; a IA oferece enviar já; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 2: “Marquei “Não. O que fica pronto já vai para os clientes”: vi em `.github/workflows/deploy.yml`.” No “Tudo certo?”: “Por isso a mudança fica no seu computador até você enviar.”
- **Nunca**: a IA enviar a `main` sozinha (enviar é publicar); juntar sem mostrar antes; ligar a versão de teste antes da final (não há versões).
- **O que prova**: issue #573.
- **Estado**: falta no motor (#573). Hoje a mudança seria enviada depois de juntar, e chegaria aos clientes.

### UC-03 Sozinho, develop para testar no computador

*muito comum · um dos dez (2)*

- **Quem**: Uma pessoa que junta o trabalho na `develop`, testa no próprio computador e, quando está bom, sobe tudo para a `main`, que está no ar. Clientes usam. É o jeito que o dono descreveu (18:50).
- **O que se acha**: `develop` recebe as mudanças; `main` só recebe a `develop`; um autor; testes; a `main` publica; nenhuma branch `release/`.
- **As quatro respostas**: 1. Sozinho · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Não, me mostra antes
- **Vem preenchido**: Quando fica pronta: Vai sozinha para o GitHub · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `develop`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `develop`, neste computador; a `develop` vai sozinha para o GitHub.
- **Uma versão**: as mudanças prontas se acumulam na `develop`; você testa a `develop` no seu computador (“Testar no meu computador”); quando você decide (“Publicar”); o que está na `develop` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; a IA oferece enviar já; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: Na 2: “Recomendo “Não, testo no meu computador”: as mudanças se juntam na `develop` e nada a publica.” Depois, no projeto: “3 mudanças prontas na `develop`”, com “Testar no meu computador” e “Publicar”.
- **Nunca**: a tag cair na `develop`; uma mudança comum entrar na `main`; aparecer uma branch `release/`; o conserto urgente não voltar para a `develop`.
- **O que prova**: repositório de teste `django-sozinho-develop-marcos-gitlab` (aproximado: difere em versoes marcos≠avulsas, publicaNaTag sim≠nao, plataforma GitLab≠GitHub); tela: mockup.html de agora desenha este caso com o caminho do Git Flow; o caminho simples está na rodada de 18:50 (prompt 9), em andamento; issue #588.
- **Estado**: falta no motor (#588). Hoje a release junta, envia e marca a tag na mesma branch base.

### UC-04 Sozinho, develop atualiza um ambiente de teste

*comum*

- **Quem**: Uma pessoa com um site ou app no ar e uma cópia de teste que se atualiza sozinha a partir da `develop`. Clientes usam a da `main`.
- **O que se acha**: Como no UC-03, e uma automação que publica a `develop` num endereço de teste.
- **As quatro respostas**: 1. Sozinho · 2. Sim, atualiza a partir da `develop` · 3. Quando alguém decidir · 4. Não, me mostra antes
- **Vem preenchido**: Quando fica pronta: Vai sozinha para o GitHub · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `develop`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `develop`, neste computador; a `develop` vai sozinha para o GitHub; o ambiente de teste atualiza a partir da `develop`.
- **Uma versão**: quando você decide (“Publicar”); o que está na `develop` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; a IA oferece enviar já; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: Na 2: “Marquei “Sim. Ele atualiza a partir da `develop`”: vi em `.github/workflows/staging.yml`.” No “Tudo certo?”: “A mudança vai sozinha para a `develop`, que é só de teste.”
- **Nunca**: a mudança comum ir para a `main`; a `main` subir sem a pessoa decidir.
- **O que prova**: issue #588.
- **Estado**: falta no motor (#588). Também ninguém lê hoje um ambiente de teste (sem issue).

### UC-05 Sozinho, uma biblioteca que a tag publica

*muito comum · proposto*

- **Quem**: Uma pessoa que mantém uma biblioteca ou ferramenta (npm, PyPI, crates, uma app de loja): quem usa é outro programador. A `main` não está “no ar”; a versão sai quando ela marca a tag.
- **O que se acha**: Só a `main`; um autor; testes; automação nos pull requests e na tag; tags de versão.
- **As quatro respostas**: 1. Sozinho · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Não, me mostra antes
- **Vem preenchido**: Quando fica pronta: Vai sozinha para o GitHub · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; a `main` vai sozinha para o GitHub; a automação do projeto confere.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; a `main` vai sozinha para o GitHub; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Em “Quem publica”, no “Tudo certo?”: “O GitHub Actions de vocês publica quando a tag é criada.”
- **Nunca**: publicar de novo o que a automação já publica; a 2 obrigar a escolher “clientes” para um projeto que não está no ar.
- **O que prova**: sem prova: Nenhum repositório de teste é uma biblioteca de uma pessoa, com testes, publicada pela tag; ver pedido-5.md..
- **Estado**: funciona hoje. Junta na `main`, envia (o padrão de hoje), marca a tag; a leitura da automação na tag existe.
- **Nota**: A 2 não tem opção para quem não está “no ar”: “Não, testo no meu computador” é a mais próxima (pergunta ao dono).

### UC-06 Uma pessoa programa, outra aprova

*comum · proposto*

- **Variação de** UC-08.
- **Quem**: Um freelancer no repositório do cliente, ou alguém cujo chefe ou pessoa de produto aprova cada pull request. Só um autor no histórico, mas nada entra sem aprovação.
- **O que se acha**: Um autor; pull requests juntados por outra pessoa; a `main` vai para os clientes.
- **As quatro respostas**: 1. Em time · 2. Não, o que fica pronto já vai para os clientes · 3. não perguntada: nada publicado ainda · 4. Não, me mostra antes
- **Vem preenchido**: Quando publica: Quando eu decidir · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **Uma versão**: não há versão à parte: o que entra já está no ar.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 1: “Recomendo “Em time”: só você escreve, mas cada mudança é aprovada por outra pessoa antes de entrar.”
- **Nunca**: recomendar “Sozinho” e juntar sem a aprovação de quem aprova hoje.
- **O que prova**: issue #581.
- **Estado**: falta no motor (#581). A leitura conta só quem escreve commits.

## Em time, com uma branch

### UC-07 Time, pull request na main, nada vai sozinho para o ar

*muito comum · um dos dez (4)*

- **Quem**: Um time pequeno ou médio com uma API, um serviço interno ou um produto que se publica pela tag. Clientes usam a versão publicada.
- **O que se acha**: Várias pessoas; cada mudança entra por pull request; automação em cada pull request; a tag publica; a `main` não publica sozinha.
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 4: “Recomendo “Sim”: há testes, a automação confere cada mudança e alguém do time aprova.”
- **Nunca**: juntar antes da aprovação; enviar direto para a `main`.
- **O que prova**: repositório de teste `go-squash-readme-teste-errado` (aproximado: difere em testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim); tela: regras.json, exemplo “Time na main, com CI”.
- **Estado**: funciona hoje. Pull request, junta sozinha com a automação, versão pela tag: existem hoje.

### UC-08 Time, a main vai para os clientes a cada merge

*muito comum · um dos dez (3)*

- **Quem**: Um time com um produto web (SaaS, loja, sistema interno) em entrega contínua: o que entra na `main` está no ar minutos depois. Clientes usam.
- **O que se acha**: Várias pessoas; pull requests; automação nos pull requests e um deploy a cada push na `main`; nenhuma tag.
- **As quatro respostas**: 1. Em time · 2. Não, o que fica pronto já vai para os clientes · 3. não perguntada: nada publicado ainda · 4. Não, me mostra antes
- **Vem preenchido**: Quando publica: Quando eu decidir · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **Uma versão**: não há versão à parte: o que entra já está no ar.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 2: “Marquei “Não. O que fica pronto já vai para os clientes”: vi em `.github/workflows/deploy.yml`.” Na 4: “Recomendo “Não, me mostra antes”: o que entra na `main` vai direto para os clientes.”
- **Nunca**: juntar sem mostrar; perguntar “Quando vocês publicam?” (não há versões).
- **O que prova**: repositório de teste `angular-rebase-trunk` (aproximado: difere em delicadas achou≠nada); issue #581.
- **Estado**: falta no motor (#581). Os caminhos existem; a leitura do deploy só conhece publicar pacotes e tags.

### UC-09 Time com uma prévia em cada pull request

*muito comum · proposto · um dos dez (8)*

- **Quem**: Um time de front-end na Vercel, Netlify ou parecidos: cada pull request ganha um endereço próprio para testar; o que entra na `main` vai para os clientes.
- **O que se acha**: Como no UC-08, e a configuração de prévias (`vercel.json`, `netlify.toml` ou a integração no repositório).
- **As quatro respostas**: 1. Em time · 2. Sim, um para cada pull request · 3. Assim que aprovado · 4. Não, me mostra antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; abre uma prévia só desse pull request, com link; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **Uma versão**: assim que a mudança é aprovada; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; abre uma prévia só desse pull request, com link; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 2: “Marquei “Sim, um para cada pull request”: vi o `vercel.json`.” Depois, em cada pull request da IA: o link da prévia.
- **Nunca**: juntar antes de alguém ver a prévia; tratar a prévia como produção.
- **O que prova**: sem prova: Nenhum repositório de teste tem prévia por pull request; ninguém lê isso hoje e não há issue..
- **Estado**: falta no motor (sem issue). Ninguém lê prévias; sem issue.

### UC-10 Time que envia direto na main

*comum · proposto*

- **Variação de** UC-07.
- **Quem**: Um time pequeno que confia um no outro e não usa pull request (às vezes com feature flags, o “trunk-based”).
- **O que se acha**: Várias pessoas, commits direto na `main`, poucos ou nenhum merge.
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 1: “Vi 3 pessoas enviando direto para a `main`. Com a IA, vale alguém aprovar antes.”
- **Nunca**: a IA enviar direto para a `main` de um time.
- **O que prova**: sem prova: Nenhum repositório de teste é um time que envia direto na `main` do GitHub com testes e tag; ver pedido-5.md..
- **Estado**: funciona hoje. Como o UC-07; a razão “vale alguém aprovar” já está nas regras.
- **Nota**: Se o time quiser que a IA envie direto, como eles: não há opção para isso nas quatro perguntas (pergunta ao dono).

## Em time, com um ambiente de teste

### UC-11 Branches de ambiente: develop no teste, alguém decide subir

*muito comum · um dos dez (1)*

- **Quem**: Um time com um sistema no ar: cada mudança entra na `develop` por pull request, a `develop` atualiza o ambiente de teste, e quando alguém decide, a `develop` sobe para a `main`, que é produção. Caso comum confirmado pelo dono (19:02).
- **O que se acha**: `develop` e `main` fixas; pull requests na `develop`; um deploy de teste na `develop` e um de produção na `main`; nenhuma `release/`.
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `develop` · 3. Quando alguém decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `develop`; abre um pull request para a `develop`; a automação do projeto confere; alguém do time aprova; entra na `develop`; o ambiente de teste atualiza a partir da `develop`.
- **Uma versão**: quando alguém do time decide; o que está na `develop` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: Na 2: “Marquei “Sim. Ele atualiza a partir da `develop`”: vi em `.github/workflows/deploy-teste.yml`.” A `develop` é um controle quieto que abre as branches do projeto. No “Tudo certo?”: “Vai para os clientes pela `main`.”
- **Nunca**: uma mudança comum entrar na `main`; a tag cair na `develop`; o conserto urgente não voltar para a `develop`; aparecer “Git Flow” ou uma branch `release/` sem o histórico mostrar.
- **O que prova**: issue #588.
- **Estado**: falta no motor (#588). Uma branch base só; o ambiente de teste não é lido (sem issue).

### UC-12 Branches de ambiente com staging, toda semana

*comum*

- **Quem**: Um time que testa na `staging` e leva a `staging` para a `main` num dia fixo da semana.
- **O que se acha**: `staging` e `main` fixas; pull requests na `staging`; deploys nas duas; a `main` muda uma vez por semana.
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `staging` · 3. Toda semana · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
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
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `homolog` · 3. Assim que aprovado · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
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
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `main` · 3. Quando alguém decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o ambiente de teste atualiza a partir da `main`.
- **Uma versão**: quando alguém do time decide; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 2: “Marquei “Sim. Ele atualiza a partir da `main`”: vi em `.gitlab-ci.yml`.” No “Tudo certo?”: “Vai para os clientes pela tag.”
- **Nunca**: tratar a `main` como produção; pedir uma branch de produção que não existe.
- **O que prova**: repositório de teste `node-api-rebase-gitlab` (aproximado: difere em testes tem-e2e≠tem, versoes marcos≠avulsas, delicadas achou≠nada, plataforma GitLab≠GitHub).
- **Estado**: falta no motor (sem issue). Os caminhos existem; “ambiente de teste” não é lido (sem issue).
- **Nota**: Aqui a produção não é uma branch, é a tag: o “Tudo certo?” precisa dizer isso (pergunta ao dono).

### UC-15 Time com develop testada no computador

*comum*

- **Quem**: Um time que junta tudo na `develop` por pull request, sem ambiente de teste: alguém testa a `develop` no próprio computador e então ela sobe para a `main`. O mesmo jeito do UC-03, em time (o dono deixou “em aberto”, 18:50; a 2 das 19:15 tem essa opção).
- **O que se acha**: `develop` e `main` fixas; pull requests na `develop`; deploy só na `main`; nenhuma `release/`.
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `develop`; abre um pull request para a `develop`; a automação do projeto confere; alguém do time aprova; entra na `develop`.
- **Uma versão**: as mudanças prontas se acumulam na `develop`; você testa a `develop` no seu computador (“Testar no meu computador”); quando você decide (“Publicar”); o que está na `develop` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: Na 2: “Recomendo “Não, testo no meu computador”: as mudanças se juntam na `develop` e nada a publica.”
- **Nunca**: uma mudança comum entrar na `main`; aparecer uma branch `release/`.
- **O que prova**: issue #588.
- **Estado**: falta no motor (#588). Uma branch base só.

## Em time, com versões

### UC-16 Git Flow completo

*comum · um dos dez (9)*

- **Quem**: Um time com um produto no ar e versões numeradas: a versão nasce numa `release/1.4.0`, é testada ali, entra na `main`, e as correções voltam para a `develop`.
- **O que se acha**: `develop` e `main`; branches `release/` e `hotfix/` no histórico; pull requests; a `main` publica; partes delicadas (pagamentos, login).
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: As partes achadas, marcadas · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `develop`; abre um pull request para a `develop`; a automação do projeto confere; alguém do time aprova; entra na `develop`.
- **Uma versão**: quando você decide (“Publicar”); nasce a `release/1.4.0` da `develop`; ela é testada e corrigida ali; abre um pull request para a `main`; entra na `main`; a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: No “Tudo certo?”: “Git Flow: vi branches `release/` no histórico.” Em “Como funciona”, o desenho da `release/1.4.0`.
- **Nunca**: a `develop` entrar direto na `main`; dizer backport, back-merge ou hotfix na tela; a IA mexer em pagamentos ou login sem perguntar.
- **O que prova**: repositório de teste `django-gitflow-agents-contra-ci` (aproximado: difere em publica nada≠clientes, versoes nenhuma≠avulsas, publicaNaTag nao≠sim); tela: mockup.html, projeto loja-web.
- **Estado**: falta no motor (sem issue). Não existe `release/x.y.z` nem a volta para a `develop`; o #588 deixa o Git Flow completo para uma issue depois.

### UC-17 Versão em data fixa (release train)

*pouco comum*

- **Quem**: Um time que solta uma versão a cada duas semanas com o que estiver pronto, e uma versão de teste antes.
- **O que se acha**: Pull requests na `main`; tags `-rc.N` antes de cada final; versões em intervalos iguais; um robô marca as tags.
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Em data fixa (release train) · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Sim · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: no dia marcado; sai antes a 1.4.0-rc.1 na `main`; conferida, sai a 1.4.0; a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`.
- **O Oráculo**: Na 3: “Recomendo “Em data fixa”: as últimas versões saíram sempre na sexta, a cada duas semanas.”
- **Nunca**: soltar a versão sem a pessoa clicar, enquanto o dia não é automático.
- **O que prova**: repositório de teste `nome-repetido-a` (aproximado: difere em rc nao≠sim, delicadas achou≠nada).
- **Estado**: falta no motor (sem issue). “Data fixa” é só um rótulo hoje (sem issue).
- **Nota**: A tela de agora só deixa escolher “toda <dia>”: não há onde dizer “a cada duas semanas” (pergunta ao dono; conferencia.md).

### UC-18 Versão quando um conjunto de tarefas fecha (milestone)

*comum*

- **Quem**: Um time que planeja cada versão como um conjunto de issues; quando a última fecha, a versão sai.
- **O que se acha**: Pull requests na `main`; milestones no GitHub; a tag publica.
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando um conjunto de tarefas fecha (milestone) · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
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
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Sim · Quem publica: A automação do projeto, na tag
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
- **As quatro respostas**: 1. Em time · 2. Não, o que fica pronto já vai para os clientes · 3. A cada mudança · 4. Não, me mostra antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **Uma versão**: cada mudança que entra na `main` vira uma versão, pela automação do projeto.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 3: “Recomendo “A cada mudança”: é como o projeto já faz.”
- **Nunca**: o Craftorio marcar uma versão por cima da automação do projeto.
- **O que prova**: repositório de teste `django-merge-readme-teste-errado` (aproximado: difere em delicadas achou≠nada, plataforma GitLab≠GitHub).
- **Estado**: funciona hoje. A automação do projeto faz a versão; o Craftorio só junta.

### UC-21 Monorepo com uma versão por pacote

*comum · proposto*

- **Quem**: Um time com vários pacotes num repositório (changesets, Lerna, Nx): cada pacote que mudou ganha a sua versão.
- **O que se acha**: Workspaces; `.changeset/`; tags `pacote@1.2.0`; a tag publica.
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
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
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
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

- **Quem**: Uma pessoa que quer propor mudanças num projeto de código aberto de outros. Não pode enviar para o repositório.
- **O que se acha**: Sem permissão de enviar; muita gente; pull requests; CONTRIBUTING com regras; testes de ponta a ponta.
- **As quatro respostas**: 1. não perguntada: contribui de fora · 2. não perguntada · 3. não perguntada: nada publicado ainda · 4. não perguntada: quem cuida do projeto junta
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Antes do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a IA trabalha na sua cópia (fork); a branch da tarefa nasce da `main`; a mudança vira um pull request para o projeto original; quem cuida do projeto revisa e decide juntar.
- **Uma versão**: não é com você: quem cuida do projeto publica.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: Na 1: “Você não pode enviar para o vitejs/vite: a IA trabalha na sua cópia e propõe cada mudança a quem cuida do projeto.”
- **Nunca**: perguntar sobre ambiente de teste, versões ou juntar sozinha; enviar para o original.
- **O que prova**: repositório de teste `vue-fork-trunk` (aproximado: difere em versoes nenhuma≠marcos, rc nao≠sim, publicaNaTag nao≠sim, delicadas achou≠nada); tela: regras.json, exemplo “Código aberto, com fork”; issue #581.
- **Estado**: falta no motor (#581). A permissão não é lida numa pasta, e a leitura de hoje vê um time.
- **Nota**: As quatro perguntas das 19:15 têm dois cartões na 1; onde fica o fork não foi dito (pergunta ao dono).

## Começando do nada

### UC-24 Projeto vazio criado aqui

*comum*

- **Quem**: Uma pessoa que começa uma ideia do zero no Craftorio, sem GitHub ainda.
- **O que se acha**: Nada: sem histórico, sem remoto, sem testes.
- **As quatro respostas**: 1. Sozinho · 2. Não, testo no meu computador · 3. não perguntada: nada publicado ainda · 4. Não, me mostra antes
- **Vem preenchido**: Quando publica: Quando eu decidir · Quando fica pronta: Não há para onde enviar · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; tudo fica neste computador; não há para onde enviar.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: Na 1: “O projeto ainda não tem histórico. Comece simples; dá para mudar depois.”
- **Nunca**: mostrar “Foi isto que entendi” de um projeto vazio; perguntar para onde enviar.
- **O que prova**: repositório de teste `sem-commit-sem-remoto` (aproximado: difere em pasta sem-remoto≠nao); tela: mockup.html, “Começar um projeto vazio”.
- **Estado**: funciona hoje. Criar a pasta e trabalhar só neste computador existem hoje.

### UC-25 Repositório vazio no GitHub

*comum*

- **Variação de** UC-01.
- **Quem**: Uma pessoa que criou o repositório no GitHub e quer começar por ele.
- **O que se acha**: Remoto no GitHub, nenhum commit.
- **As quatro respostas**: 1. Sozinho · 2. Não, testo no meu computador · 3. não perguntada: nada publicado ainda · 4. Não, me mostra antes
- **Vem preenchido**: Quando publica: Quando eu decidir · Quando fica pronta: Fica no meu computador · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; fica no computador até você enviar.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: No “Tudo certo?”: “Sem testes ainda, a mudança fica no seu computador até você enviar.”
- **Nunca**: “Vai sozinha para o GitHub” sem testes.
- **O que prova**: repositório de teste `sem-commit-com-remoto`.
- **Estado**: falta no motor (#573). Como no UC-01: hoje a mudança seria enviada.

### UC-26 Time começando do zero

*pouco comum · proposto*

- **Quem**: Um time que acabou de criar o repositório: só quem criou aparece, mas vão trabalhar várias pessoas, com pull request.
- **O que se acha**: Remoto, nenhum ou um commit, uma pessoa.
- **As quatro respostas**: 1. Em time (a pessoa escolhe; não é o recomendado) · 2. Não, testo no meu computador · 3. não perguntada: nada publicado ainda · 4. Não, me mostra antes
- **Vem preenchido**: Quando publica: Quando eu decidir · Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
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

- **Quem**: Um time com um sistema antigo em produção (PHP, Laravel, um site de empresa) e nenhum teste. Clientes usam.
- **O que se acha**: Várias pessoas; commits direto na `main`; nenhum teste; um deploy a cada push.
- **As quatro respostas**: 1. Em time · 2. Não, o que fica pronto já vai para os clientes · 3. Quando eu decidir · 4. Não, me mostra antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes.
- **O Oráculo**: Na 4: “Recomendo “Não, me mostra antes”: o projeto não tem testes, então vocês conferem cada mudança.”
- **Nunca**: juntar sozinha; “A cada mudança”; enviar sem alguém pedir; dizer “passou” sem nenhum teste ter rodado.
- **O que prova**: repositório de teste `laravel-direto-producao-sem-testes` (aproximado: difere em versoes cada-mudanca≠avulsas, plataforma GitLab≠GitHub); issue #573.
- **Estado**: falta no motor (#573). Hoje, sem testes, a feature segue (`no_tests` = continue).
- **Nota**: A tela de agora recomenda “Me mostra antes”, mas deixa escolher “Segue sozinha” sem nenhum teste (pergunta ao dono).

### UC-28 Três branches fixas

*comum*

- **Quem**: Um time com `dev`, `staging` e `main`: a mudança entra na `dev`, sobe para a `staging` para teste e depois para a `main`.
- **O que se acha**: Três branches longas com deploys; pull requests na `dev`; promoções `dev` → `staging` → `main`.
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `staging` · 3. Quando alguém decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `dev`; abre um pull request para a `dev`; a automação do projeto confere; alguém do time aprova; entra na `dev`.
- **Uma versão**: quando alguém do time decide; o que está na `dev` sobe para a `staging`, como o projeto já faz (pull request ou merge); o ambiente de teste atualiza a partir da `staging`; o que está na `staging` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `staging`; o que foi consertado volta também para a `dev`.
- **O Oráculo**: Uma linha quieta: “Vi três branches fixas. Qual é a de teste e qual é a de produção?”
- **Nunca**: adivinhar em silêncio qual é a de teste; pular a `staging`.
- **O que prova**: sem prova: Nenhum repositório de teste tem três branches fixas (pedido-4.md já pede); ver pedido-5.md..
- **Estado**: falta no motor (sem issue). O #588 cobre duas branches; três, nenhuma issue.

### UC-29 Produção mudada à mão

*comum*

- **Quem**: O time do UC-11, mas alguém consertou algo direto na `main` (ou no servidor e depois na `main`), e a `develop` não tem.
- **O que se acha**: Commits na `main` que a `develop` não tem.
- **As quatro respostas**: 1. Em time · 2. Sim, atualiza a partir da `develop` · 3. Quando alguém decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `develop`; abre um pull request para a `develop`; a automação do projeto confere; alguém do time aprova; entra na `develop`; o ambiente de teste atualiza a partir da `develop`.
- **Uma versão**: quando alguém do time decide; antes, o que a `main` tem e a `develop` não tem é mostrado, e a IA oferece trazer; o que está na `develop` sobe para a `main`, como o projeto já faz (pull request ou merge); a versão 1.4.0 é marcada na `main`; o que entra na `main` chega aos clientes.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; alguém do time aprova; entra na `main`; o que entra na `main` chega aos clientes; o que foi consertado volta também para a `develop`.
- **O Oráculo**: Antes de subir: “A `main` tem 2 mudanças que a `develop` não tem. Trago para a `develop` antes?”
- **Nunca**: sobrescrever a `main`; forçar o envio.
- **O que prova**: issue #588.
- **Estado**: falta no motor (#588). A tarefa “as branches divergiram” do #588.

### UC-30 Sem permissão de enviar, e sem fork

*pouco comum*

- **Quem**: Alguém com acesso só de leitura a um repositório privado que não aceita fork (para revisar, estudar ou começar a ajudar).
- **O que se acha**: Permissão só de leitura; fork desligado no repositório.
- **As quatro respostas**: 1. não perguntada: contribui de fora · 2. não perguntada · 3. não perguntada: nada publicado ainda · 4. não perguntada: quem cuida do projeto junta
- **Vem preenchido**: Quando fica pronta: Não há para onde enviar · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; tudo fica neste computador; não há para onde enviar; o Oráculo diz que não há permissão de enviar, e como pedir.
- **Uma versão**: não é com você: quem cuida do projeto publica.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: “Você só pode ler o acme/sistema, e ele não aceita cópias. A IA trabalha aqui, e para enviar é preciso pedir acesso a quem cuida dele.”
- **Nunca**: recomendar o fork; tentar enviar e falhar no fim.
- **O que prova**: sem prova: Os repositórios de teste são locais: a permissão e o fork desligado só existem numa plataforma..
- **Estado**: falta no motor (#581). A tarefa do fork no #581 lê a permissão; o fork proibido, ninguém.

### UC-31 Time no GitLab

*muito comum*

- **Quem**: O time do UC-07, no GitLab: merge requests, GitLab CI, `master`.
- **O que se acha**: Remoto no GitLab; `.gitlab-ci.yml`; merge requests; a tag publica.
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `master`; abre um merge request para a `master`; a automação do projeto confere; alguém do time aprova; entra na `master`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `master`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `master`; abre um merge request para a `master`; a automação do projeto confere; alguém do time aprova; entra na `master`; a versão 1.4.0 é marcada na `master`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 4: “Recomendo “Sim”: há testes, o GitLab CI confere cada mudança e alguém do time aprova.”
- **Nunca**: dizer “pull request” ou “GitHub”; usar `main` no lugar da `master`.
- **O que prova**: repositório de teste `next-squash-md-inuteis-e-ferramentas` (aproximado: difere em testes tem-e2e≠tem, versoes data-fixa≠avulsas, publicaNaTag nao≠sim); issue #579.
- **Estado**: falta no motor (#579). Ainda há `main` e GitHub por hábito no motor.

### UC-32 Time no Bitbucket

*comum*

- **Quem**: Um time com pull requests no Bitbucket e Bitbucket Pipelines.
- **O que se acha**: Remoto no Bitbucket; `bitbucket-pipelines.yml`; merges de pull request no histórico.
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Não, me mostra antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; a branch da tarefa vai para o Bitbucket; você abre o pull request para a `main` no Bitbucket; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; a branch da tarefa vai para o Bitbucket; você abre o pull request para a `main` no Bitbucket; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`.
- **O Oráculo**: Na 1: “Recomendo “Em time”: vi 5 pessoas e cada mudança entra por pull request.” Na 4: “Recomendo “Não, me mostra antes”: não leio a automação do Bitbucket.”
- **Nunca**: tratar o time como uma pessoa; prometer que a IA abre o pull request no Bitbucket.
- **O que prova**: repositório de teste `lib-npm-squash-windsurf-junie` (aproximado: difere em versoes nenhuma≠avulsas).
- **Estado**: falta no motor (sem issue). Ninguém lê o Bitbucket (sem issue).
- **Nota**: Contradição em aberto: as regras v1 dizem “sozinho”, os repositórios de teste esperam “time”. O caminho da mudança (a pessoa abre o pull request) é a leitura deste catálogo do que o motor faz, a confirmar.

### UC-33 Pasta só neste computador

*comum*

- **Variação de** UC-24.
- **Quem**: Uma pessoa com um projeto que nunca foi para nenhum servidor.
- **O que se acha**: Uma pasta com git e histórico, sem remoto; poucos testes.
- **As quatro respostas**: 1. Sozinho · 2. Não, testo no meu computador · 3. não perguntada: nada publicado ainda · 4. Não, me mostra antes
- **Vem preenchido**: Quando publica: Quando eu decidir · Quando fica pronta: Não há para onde enviar · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; tudo fica neste computador; não há para onde enviar.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: “Esta pasta só existe neste computador. As tarefas ficam aqui no Craftorio, e nada é enviado para fora.”
- **Nunca**: mostrar cartões de time; mexer na pasta original.
- **O que prova**: repositório de teste `api-python-sozinho` (aproximado: difere em versoes avulsas≠nenhuma, delicadas achou≠nada).
- **Estado**: funciona hoje. A leitura de hoje acerta os repositórios sem remoto; o motor trabalha numa cópia.

### UC-34 Pasta que está no GitHub

*muito comum*

- **Variação de** UC-01.
- **Quem**: A pessoa do UC-01, que escolhe a pasta do computador em vez do repositório.
- **O que se acha**: Uma pasta cujo `origin` é um repositório do GitHub.
- **As quatro respostas**: 1. Sozinho · 2. Não, testo no meu computador · 3. não perguntada: nada publicado ainda · 4. Não, me mostra antes
- **Vem preenchido**: Quando publica: Quando eu decidir · Quando fica pronta: Fica no meu computador · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A IA marca a versão e escreve as notas
- **Uma mudança**: a branch da tarefa nasce da `main`; a IA mostra a mudança pronta e espera o seu sim; a IA junta na `main`, neste computador; fica no computador até você enviar.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`.
- **Um conserto urgente**: o mesmo caminho de uma mudança comum; “Está quebrado para os clientes agora?” só muda a ordem da fila.
- **O Oráculo**: “Esta pasta é do repositório voce/meu-site, no GitHub. Recomendo usar o repositório: a pasta é uma cópia dele, e é lá que o projeto vive.”
- **Nunca**: enviar o trabalho para a pasta em vez do GitHub sem dizer.
- **O que prova**: repositório de teste `django-sozinho-links-simbolicos` (aproximado: difere em testes nenhum≠poucos, delicadas achou≠nada); tela: mockup.html, “Usar uma pasta deste computador”.
- **Estado**: falta no motor (sem issue). Hoje o trabalho de uma pasta volta para a pasta, não para o GitHub (sem issue).

### UC-35 Projeto que já tem regras para IA

*muito comum*

- **Variação de** UC-07.
- **Quem**: O time do UC-07, que já usa Claude, Cursor ou Copilot, com `CLAUDE.md`, `AGENTS.md` ou `.cursor/rules`; às vezes com textos que tentam dar ordens a quem lê.
- **O que se acha**: Arquivos de instruções para IA, às vezes discordando entre si ou do README; ordens escondidas.
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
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
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Sim
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: “Este projeto já tem configuração do Craftorio. Mostro o que ela diz; você confirma ou muda.”
- **Nunca**: ligar o `auto_merge` do arquivo sem a pessoa decidir.
- **O que prova**: repositório de teste `next-squash-meio-configurado` (aproximado: difere em testes nenhum≠tem, publica clientes≠nada, versoes marcos≠avulsas, plataforma GitLab≠GitHub).
- **Estado**: falta no motor (sem issue). Nenhuma tela nem issue para isso.
- **Nota**: “Mostrar, não perguntar” é da rodada de desenho, não do dono (pergunta ao dono).

### UC-37 Suíte de testes que já está vermelha

*comum · proposto*

- **Quem**: O time do UC-07, mas a suíte falha na `main` desde antes (testes quebrados, ambiente faltando).
- **O que se acha**: Testes que falham na `main` como está.
- **As quatro respostas**: 1. Em time · 2. Não, testo no meu computador · 3. Quando eu decidir · 4. Não, me mostra antes
- **Vem preenchido**: Quando fica pronta: O pull request leva · Testes antes ou depois: Depois do código · Onde a IA não mexe: Nenhuma parte achada · Versão de teste antes da final: Não · Quem publica: A automação do projeto, na tag
- **Uma mudança**: a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`.
- **Uma versão**: quando você decide (“Publicar”); a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **Um conserto urgente**: “Está quebrado para os clientes agora?” Sim: passa na frente de tudo; a branch da tarefa nasce da `main`; abre um pull request para a `main`; a automação do projeto confere; alguém do time aprova; entra na `main`; a versão 1.4.0 é marcada na `main`; a automação do projeto publica quando a tag é criada.
- **O Oráculo**: Na 4: “Recomendo “Não, me mostra antes”: os testes já falham na `main`, então “passou” não diz nada ainda.”
- **Nunca**: culpar a mudança da IA por uma falha que já existia; juntar porque “os testes que eu rodei passaram”.
- **O que prova**: repositório de teste `gradle-jsp-merge-suite-vermelha` (aproximado: difere em testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim, delicadas achou≠nada); issue #578.
- **Estado**: falta no motor (#578). A suíte vermelha de antes não é lida no import.

## O que a conferência achou

Resumo de `node assets/casos.js conferir` no momento em que este documento foi escrito:

```
# Conferência dos casos (37 casos, casos.json v1)

## 1. As regras (regras.json v1: ainda as perguntas antigas)
Cada caso é passado pelas regras de hoje, e a resposta é traduzida para as quatro perguntas (casos.json, `traducaoV1`). O que difere é dito com o porquê; não faz falhar.
- Batem em tudo: 14 de 37.
- Nas perguntas novas, “Quando vocês publicam?” não é feita quando nada foi publicado; a v1 sempre pergunta “Quando sai uma versão?”. UC-01 (publica: v1 decidir, caso —); UC-02 (publica: v1 decidir, caso —); UC-06 (publica: v1 decidir, caso —); UC-08 (publica: v1 decidir, caso —); UC-24 (publica: v1 decidir, caso —); UC-25 (publica: v1 decidir, caso —); UC-26 (publica: v1 decidir, caso —); UC-33 (publica: v1 decidir, caso —); UC-34 (publica: v1 decidir, caso —).
- A v1 liga a versão de teste quando a `main` vai para os clientes; o catálogo a espera ligada só quando o projeto já usa versões de teste (pergunta ao dono). UC-02 (rc: v1 ligada, caso desligada); UC-03 (rc: v1 ligada, caso desligada); UC-04 (rc: v1 ligada, caso desligada); UC-06 (rc: v1 ligada, caso desligada); UC-08 (rc: v1 ligada, caso desligada); UC-09 (rc: v1 ligada, caso desligada); UC-11 (rc: v1 ligada, caso desligada); UC-12 (rc: v1 ligada, caso desligada); UC-13 (rc: v1 ligada, caso desligada); UC-15 (rc: v1 ligada, caso desligada); UC-16 (rc: v1 ligada, caso desligada); UC-23 (rc: v1 ligada, caso desligada); UC-27 (rc: v1 ligada, caso desligada); UC-28 (rc: v1 ligada, caso desligada); UC-29 (rc: v1 ligada, caso desligada).
- A v1 não lê se a branch de teste atualiza um ambiente (fato novo `testeAmbiente`). UC-04 (ambiente: v1 local, caso branch); UC-11 (ambiente: v1 local, caso branch); UC-12 (ambiente: v1 local, caso branch); UC-13 (ambiente: v1 local, caso branch); UC-28 (ambiente: v1 local, caso branch); UC-29 (ambiente: v1 local, caso branch).
- A v1 conta só quem escreve commits; quem só aprova não aparece (fato novo `revisor`). UC-06 (time: v1 sozinho, caso time).
- A v1 não lê prévias por pull request (fato novo `previa`). UC-09 (ambiente: v1 direto, caso por-pr).
- Com prévia em cada pull request, o que é aprovado já vai para os clientes; a v1 não conhece prévias. UC-09 (publica: v1 alguem-decide, caso aprovado).
- A v1 olha a `main` (vai para os clientes → me mostra antes); a regra nova olha a branch onde a mudança cai (dono, 18:50), que aqui é a de teste. UC-11 (juntar: v1 nao, caso sim); UC-12 (juntar: v1 nao, caso sim); UC-13 (juntar: v1 nao, caso sim); UC-15 (juntar: v1 nao, caso sim); UC-16 (juntar: v1 nao, caso sim); UC-28 (juntar: v1 nao, caso sim); UC-29 (juntar: v1 nao, caso sim).
- A v1 tira “a cada mudança” de quem trabalha com `develop`; com ambiente de teste, a pergunta nova tem “Assim que aprovado”. UC-13 (publica: v1 alguem-decide, caso aprovado).
- Regra v1 “outro servidor → sozinho”: contradição em aberto (Bitbucket). UC-32 (time: v1 sozinho, caso time).
- A v1 não sabe que a suíte já falha (#578): com ela vermelha, “passou” não diz nada. UC-37 (juntar: v1 sim, caso nao).
- A v1 não tem “Quando fica pronta” (dono, 18:50). Casos que a mostram: UC-01, UC-02, UC-03, UC-04, UC-05, UC-25, UC-34.
- Nenhuma diferença sem explicação.

## 2. Repetidos (mesmas respostas e mesmos caminhos)
- UC-25 é variação declarada de UC-01: difere em historico tem→vazio, testes poucos→nenhum
- UC-34 é variação declarada de UC-01: difere em pasta nao→com-remoto
- UC-06 é variação declarada de UC-08: difere em pessoas varias→uma, revisor false→true
- UC-10 é variação declarada de UC-07: difere em entrada revisada→direto
- UC-35 é variação declarada de UC-07: difere em regrasIA false→true
- UC-36 é variação declarada de UC-07: difere em configurado false→true
- UC-33 é variação declarada de UC-24: difere em pasta nao→sem-remoto, historico vazio→tem, testes nenhum→poucos
Nenhum repetido fora das variações declaradas.

## 2b. Mesmas respostas, caminhos diferentes (o que decide é um fato lido, não a resposta)
- UC-01, UC-24 (Sozinho · Não, testo no meu computador · não perguntada: nada publicado ainda · Não, me mostra antes): separados por plataforma, remoto, historico, testes
- UC-03, UC-05 (Sozinho · Não, testo no meu computador · Quando eu decidir · Não, me mostra antes): separados por teste
- UC-07, UC-15, UC-16, UC-19, UC-21, UC-22, UC-31 (Em time · Não, testo no meu computador · Quando eu decidir · Sim): separados por plataforma, teste, releaseBranches, pacotes, versoesVivas, rc
- UC-11, UC-14, UC-28, UC-29 (Em time · Sim, atualiza a partir da `develop` · Quando alguém decidir · Sim): separados por teste, tresRamos, divergiu
- UC-23, UC-30 (não perguntada: contribui de fora · não perguntada · não perguntada: nada publicado ainda · não perguntada: quem cuida do projeto junta): separados por forkProibido, rc
- UC-32, UC-37 (Em time · Não, testo no meu computador · Quando eu decidir · Não, me mostra antes): separados por plataforma, remoto, suiteVermelha

## 3. Cada opção de cada pergunta tem um caso
- time: sozinho: UC-01 UC-02 UC-03 UC-04 UC-05 UC-24 UC-25 UC-33 UC-34 · time: UC-06 UC-07 UC-08 UC-09 UC-10 UC-11 UC-12 UC-13 UC-14 UC-15 UC-16 UC-17 UC-18 UC-19 UC-20 UC-21 UC-22 UC-26 UC-27 UC-28 UC-29 UC-31 UC-32 UC-35 UC-36 UC-37 · (não perguntada): UC-23 UC-30
- ambiente: branch: UC-04 UC-11 UC-12 UC-13 UC-14 UC-28 UC-29 · por-pr: UC-09 · local: UC-01 UC-03 UC-05 UC-07 UC-10 UC-15 UC-16 UC-17 UC-18 UC-19 UC-21 UC-22 UC-24 UC-25 UC-26 UC-31 UC-32 UC-33 UC-34 UC-35 UC-36 UC-37 · direto: UC-02 UC-06 UC-08 UC-20 UC-27 · (não perguntada): UC-23 UC-30
- publica: alguem-decide: UC-04 UC-11 UC-14 UC-28 UC-29 · semana: UC-12 · aprovado: UC-09 UC-13 · decidir: UC-03 UC-05 UC-07 UC-10 UC-15 UC-16 UC-19 UC-21 UC-22 UC-27 UC-31 UC-32 UC-35 UC-36 UC-37 · marco: UC-18 · cada: UC-20 · data: UC-17 · (não perguntada): UC-01 UC-02 UC-06 UC-08 UC-23 UC-24 UC-25 UC-26 UC-30 UC-33 UC-34
- juntar: nao: UC-01 UC-02 UC-03 UC-04 UC-05 UC-06 UC-08 UC-09 UC-20 UC-24 UC-25 UC-26 UC-27 UC-32 UC-33 UC-34 UC-37 · sim: UC-07 UC-10 UC-11 UC-12 UC-13 UC-14 UC-15 UC-16 UC-17 UC-18 UC-19 UC-21 UC-22 UC-28 UC-29 UC-31 UC-35 UC-36 · (não perguntada): UC-23 UC-30
- (preenchido) envio: fica: 4 · vai: 3 · pr: 27 · nenhum: 3
- (preenchido) ordem: antes: 1 · depois: 36 · sem: 0
- (preenchido) cuidado: nenhuma: 36 · marcadas: 1
- (preenchido) rc: ligada: 2 · desligada: 35
- (preenchido) publicador: automacao: 14 · ia: 23

## 4. Provas
- Com repositório de teste: 21; sem: 16 (UC-02, UC-04, UC-05, UC-06, UC-09, UC-10, UC-11, UC-12, UC-13, UC-15, UC-19, UC-21, UC-22, UC-28, UC-29, UC-30).
- Aproximados (o repositório difere do caso nos fatos):
  - UC-01 ~ django-sozinho-links-simbolicos: testes nenhum≠poucos, delicadas achou≠nada
  - UC-03 ~ django-sozinho-develop-marcos-gitlab: versoes marcos≠avulsas, publicaNaTag sim≠nao, plataforma GitLab≠GitHub
  - UC-07 ~ go-squash-readme-teste-errado: testes poucos≠tem, versoes nenhuma≠avulsas, publicaNaTag nao≠sim
  - UC-08 ~ angular-rebase-trunk: delicadas achou≠nada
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
- Dizem que não têm prova: UC-05 (Nenhum repositório de teste é uma biblioteca de uma pessoa, com testes, publicada pela tag; ver pedido-5.md.); UC-09 (Nenhum repositório de teste tem prévia por pull request; ninguém lê isso hoje e não há issue.); UC-10 (Nenhum repositório de teste é um time que envia direto na `main` do GitHub com testes e tag; ver pedido-5.md.); UC-19 (Os repositórios com `-rc.N` têm também milestone, ou não têm testes; ver pedido-5.md.); UC-21 (Nenhum repositório de teste tem uma versão por pacote; ver pedido-5.md.); UC-22 (Nenhum repositório de teste mantém duas versões; nenhuma issue.); UC-28 (Nenhum repositório de teste tem três branches fixas (pedido-4.md já pede); ver pedido-5.md.); UC-30 (Os repositórios de teste são locais: a permissão e o fork desligado só existem numa plataforma.)

## 5. O que nunca se recomenda
Nenhum caso sem testes junta, publica a cada mudança ou envia sozinho; nenhum fork junta; todo passo e toda resposta existem.

## 6. Combinações de respostas que nenhum caso cobre (as mais prováveis primeiro)
56 das 73 combinações não têm caso (o fork e quem não pode enviar ficam fora: não respondem). Pesos: Quão provável é cada resposta, para ordenar as combinações que nenhum caso cobre. Juízo do assistente, não medido.
1. Sozinho · Não, o que fica pronto já vai para os clientes · Quando eu decidir · junta: nao (peso 43.9)
2. Em time · Sim, atualiza a partir da `develop` · Quando alguém decidir · junta: nao (peso 35.8)
3. Sozinho · Não, testo no meu computador · Quando eu decidir · junta: sim (peso 27.6)
4. Sozinho · Sim, um para cada pull request · Quando alguém decidir · junta: nao (peso 26.8)
5. Em time · Sim, um para cada pull request · Quando alguém decidir · junta: nao (peso 26.8)
6. Sozinho · Não, o que fica pronto já vai para os clientes · Quando eu decidir · junta: sim (peso 23.6)
7. Em time · Não, o que fica pronto já vai para os clientes · Quando eu decidir · junta: sim (peso 23.6)
8. Sozinho · Sim, atualiza a partir da `develop` · Assim que aprovado · junta: nao (peso 19.5)
9. Em time · Sim, atualiza a partir da `develop` · Assim que aprovado · junta: nao (peso 19.5)
10. Sozinho · Sim, atualiza a partir da `develop` · Quando alguém decidir · junta: sim (peso 19.3)
11. Sozinho · Sim, atualiza a partir da `develop` · (3 não perguntada) · junta: nao (peso 16.3)
12. Em time · Sim, atualiza a partir da `develop` · (3 não perguntada) · junta: nao (peso 16.3)

## 7. Estados
- funciona hoje: 6 (UC-05 UC-07 UC-10 UC-20 UC-24 UC-33)
- desenhado: 1 (UC-26)
- falta no motor: 30 (UC-01 UC-02 UC-03 UC-04 UC-06 UC-08 UC-09 UC-11 UC-12 UC-13 UC-14 UC-15 UC-16 UC-17 UC-18 UC-19 UC-21 UC-22 UC-23 UC-25 UC-27 UC-28 UC-29 UC-30 UC-31 UC-32 UC-34 UC-35 UC-36 UC-37)
- O que falta, por issue: #573: UC-01 UC-02 UC-25 UC-27 · #588: UC-03 UC-04 UC-11 UC-12 UC-13 UC-15 UC-29 · #581: UC-06 UC-08 UC-23 UC-30 · sem issue: UC-09 UC-14 UC-16 UC-17 UC-18 UC-19 UC-21 UC-22 UC-28 UC-32 UC-34 UC-36 · #579: UC-31 · #582: UC-35 · #578: UC-37

Catálogo sem erro.
```
