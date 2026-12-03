---
item: 2026-12-03-craftorio-docs
source: intent.md (English)
---

# Intent: um repositório de documentação do SDLC, com um portal público

## Problema

Os documentos que conduzem o trabalho do Craftorio (intents, specs, planos, estudos) estão espalhados, ficam no repositório errado e não dizem até onde cada iniciativa chegou.

- **Eles estão em quatro lugares.** Nove iniciativas ficam no `docs/work/` do repositório do produto. Dois intents aceitos estão em branches que nunca foram enviadas: `docs/workflow-schedules` (num worktree separado) e `docs/project-templates`. Dois estudos são arquivos soltos na pasta do dono no Windows: o estudo das voltas de correção e o spike de isolamento de runs. Essa pasta também guarda um rascunho antigo do intent de templates. Ninguém, pessoa ou agente, consegue listar tudo a partir de um lugar só.
- **Material de processo está no repositório do produto.** `eduardogalbiati/craftorio` é público e serve para descrever o produto. O dono não quer intents, planos e estudos lá, só a documentação do produto como ele é (`docs/features`, `ARCHITECTURE.md`).
- **Parte disso nunca pode ser pública.** O spike de isolamento mede como vazar credenciais, uma fuga pelos git hooks e as permissões do arquivo do token do servidor. O estudo das voltas cita o caminho privado do workspace do dono. Material assim não pode ir para um repositório ou uma página públicos, e hoje nada o marca.
- **Nada diz em que estágio uma iniciativa está.** O campo `stage:` de cada arquivo (plan, design, build…) nomeia o documento, não a iniciativa. Nenhum campo diz "em construção" ou "entregue". As tabelas `## Progress` dos planos estão quase todas vazias: o plano do write-doc lista todos os passos como pendentes, embora as telas da fase 1 tenham sido entregues. Itens antigos citam números de issue do repositório anterior (`multiagent-orchestrator`), e os mais novos não têm issue nenhuma.
- **O portal não está mais no ar.** O leitor do dono (`site/index.html`, `site/item.html`, `site/assets/reader.js`, montado por `scripts/site.js`) era publicado a partir do repositório antigo em https://eduardogalbiati.github.io/multiagent-orchestrator/. Ele veio junto para `eduardogalbiati/craftorio`, onde o `.github/workflows/pages.yml` só roda quando a variável do repositório `SITE_PAGES` está `on`; o GitHub responde 404 para o site Pages desse repositório, então ele não é publicado lá.

Por que agora: o roadmap roda várias iniciativas por dia, mais intents estão sendo escritos em sessões paralelas, e o dono quer uma página pública que mostre o que está planejado e em que estágio.

## Resultado proposto

### Passo 1: o repositório e um portal só de leitura (este item)

- **Um repositório separado, `craftorio-docs`,** guarda os documentos do SDLC. O repositório do produto fica só com a documentação do produto como ele é (`docs/features`, `ARCHITECTURE.md`).
- **Cada iniciativa é uma pasta com seus estágios:** `intents/AAAA-MM-DD-<nome>/` com `intent.md`, `spec.md`, `plan.md`, `test.md`, `deploy.md`, `maintain.md`, ou `study.md` e `milestone.md`, cada um com a tradução pt-BR ao lado. As convenções do repositório do produto (`CONVENTIONS.md`) continuam valendo.
- **O front matter do arquivo principal guarda o estado:**
  - `stage`: `study`, `intent`, `spec`, `plan`, `building` ou `released` (um estudo tem `study.md` no lugar do `intent.md`);
  - `stage_guess` quando o estágio foi inferido e não confirmado;
  - as `issues` ligadas, os `prs`, a `release` e o item do `roadmap`;
  - `visibility: public | private`.
  
  O estágio de cada documento passa para `doc_stage:`, para `stage` ter um único sentido.
- **Um portal público é gerado a partir dele:** um site estático no GitHub Pages. Ele mostra os estágios de cada iniciativa, o roadmap à frente e o que já saiu, e links para suas issues, PRs e release, em inglês e pt-BR.
  - É o leitor que o dono já tinha, tirado do repositório do produto: o `site/` vira `portal/`, e o `scripts/site.js`, o `scripts/site-data.js` e o `.github/workflows/pages.yml` vêm junto. Ele era publicado a partir do repositório antigo em https://eduardogalbiati.github.io/multiagent-orchestrator/ (PR #601 de lá, `poc-docs-site`).
  - A mudança troca só o que ele lê: `intents/` em vez de `docs/work/`, o changelog do produto a partir de um checkout de `eduardogalbiati/craftorio`, e as issues do repositório do produto.
  - Tirar o portal do repositório do produto fica para depois, não neste passo.
- **Só documentos `public` são publicados.** Os privados, como achados de segurança ou decisões internas, nunca chegam ao site. Duas proteções no `scripts/site.js` garantem isso:
  - ele pula qualquer iniciativa que não seja explicitamente pública, e pede ao GitHub só as issues das públicas;
  - ele para antes de escrever qualquer coisa quando um arquivo que publicaria contém um caminho privado ou algo com cara de token.
- **Migração por cópia.** Os documentos acima são copiados (só o conteúdo, sem o histórico do git), e cada iniciativa ganha seu estado, marcado como palpite onde foi inferido. Os originais ficam onde estão até o dono aposentá-los.

### Passo 2: onde ficam os documentos de SDLC de um projeto, mantidos em dia pela engine (depois)

- **O cadastro do projeto pergunta onde ficam os documentos de SDLC:**
  - no repositório do produto, o padrão de hoje;
  - num repositório separado;
  - só local.
  
  O assistente de projeto e as configurações do projeto oferecem essa opção.
- **A tela Documentos (#671) e o agente de documentação escrevem lá.**
- **As issues continuam no repositório do produto** e apontam para o seu intent; o intent lista as suas issues.
- **A engine mantém o estado em dia a partir de eventos.** Uma issue entrando num estágio, uma run fazendo merge e uma release saindo atualizam o front matter da iniciativa, para os dois repositórios não divergirem.
- **Quando o app cria o repositório de documentos, ele pergunta se é público ou privado.** Se for público, o app o tranca para que ninguém mais abra pull requests, rode Actions ou mude nada (próxima seção).

```mermaid
flowchart LR
  A[1 · Escrever<br/>intent, spec, plano] --> B[2 · Estado<br/>front matter]
  B --> C[3 · Gerar<br/>só o público]
  C --> D[4 · Portal<br/>GitHub Pages]
  B -.-> E[5 · Eventos da engine<br/>passo 2]
  E -.-> B
```

## Trancar um repositório público de documentos

O que o GitHub deixa um app impor num **repositório público de uma conta de usuário**, em 2026-12-03. Lido na documentação e no changelog do GitHub; nada foi testado num repositório real ainda.

| Objetivo | Dá para impor? | Como (REST) | Limites |
|---|---|---|---|
| Ninguém mais abre pull requests | **Sim, de forma permanente** (desde fev/2026) | `PATCH /repos/{owner}/{repo}` com `has_pull_requests: false`, que esconde a aba. Ou `pull_request_creation_policy: "collaborators_only"`: os PRs continuam visíveis, e só colaboradores podem abrir. | O `POST /user/repos` não aceita: criar e depois fazer o PATCH. Sem colaboradores, "só colaboradores" quer dizer só o dono. |
| Sem issues, wiki ou projects | **Sim** | `PATCH /repos/{owner}/{repo}` com `has_issues`, `has_wiki` e `has_projects` em `false` | — |
| Sem discussions | **Sim** | `has_discussions: false` no `POST /user/repos` (o padrão) | Não é campo do PATCH; definir na criação. |
| Ninguém comenta nem reage | **Só por até 6 meses** | `PUT /repos/{owner}/{repo}/interaction-limits` com `{"limit":"collaborators_only","expiry":"six_months"}` | Expira; o app precisa fazer o PUT de novo antes de `expires_at`. Um limite na conta inteira faz este retornar 409. |
| As Actions rodam só o que o dono permite | **Sim** | `PUT .../actions/permissions` com `enabled` e `allowed_actions: "selected"`; `PUT .../actions/permissions/selected-actions` (as do GitHub mais padrões fixados, e `sha_pinning_required`) | Um arquivo de workflow ainda pode subir o próprio `permissions:` do token. Só o dono escreve arquivos de workflow. |
| O token do workflow é só leitura e não aprova PRs | **Sim** (já é o padrão de repositórios pessoais novos) | `PUT .../actions/permissions/workflow` com `default_workflow_permissions: "read"` e `can_approve_pull_request_reviews: false` | — |
| PRs de forks não rodam Actions sem pedir | **Sim** | `PUT .../actions/permissions/fork-pr-contributor-approval` com `approval_policy: "all_external_contributors"` | Perde o sentido com os PRs desligados. Nunca usar `pull_request_target`, que recebe escrita e secrets. |
| A `main` nunca sofre force-push, nem é apagada ou reescrita | **Sim** (a confirmar com uma chamada de teste numa conta pessoal gratuita) | `POST /repos/{owner}/{repo}/rulesets`: `target: "branch"`, `~DEFAULT_BRANCH`, regras `deletion`, `non_fast_forward`, e opcionalmente `required_signatures` e `required_linear_history` | O id do papel de admin do repositório como bypass não está documentado; ler de volta com GET. Uma regra sem bypass também prende o dono, mas um admin ainda pode editar ou apagar o ruleset. |
| O Pages publica só a partir da `main` | **Sim** | `POST /repos/{owner}/{repo}/pages` com `build_type: "workflow"`. Depois `PUT .../environments/github-pages` com `deployment_branch_policy: {protected_branches: false, custom_branch_policies: true}`, e `POST .../environments/github-pages/deployment-branch-policies` com `{"name":"main","type":"branch"}`. | Não vem ligado por padrão; o app precisa configurar. |
| Ninguém faz fork | **Não** | `allow_forking` vale só para repositórios privados | Qualquer pessoa pode fazer fork de um repositório público; um fork público ativo sobrevive à exclusão do repositório. |
| Ninguém lê nem clona | **Não** | — | Público quer dizer legível. Documentos privados nunca podem ser commitados nele. |
| Criação de issues só por colaboradores | **A configuração existe, sem API encontrada** | Uma configuração na interface, adicionada em 2026-06-29 | Perde o sentido com as Issues desligadas. |
| Um token roubado do dono não muda nada | **Não** | — | Um admin desfaz qualquer configuração acima. Um token fine-grained limitado a este repositório reduz o estrago. |

Fontes:
- [Configurações de acesso a pull requests (changelog, 2026-02-13)](https://blog.github.com/changelog/2026-02-13-new-repository-settings-for-configuring-pull-request-access/)
- [Desligar pull requests](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/disabling-pull-requests)
- [Atualizar um repositório](https://docs.github.com/en/rest/repos/repos#update-a-repository) e [Criar um repositório para o usuário autenticado](https://docs.github.com/en/rest/repos/repos#create-a-repository-for-the-authenticated-user)
- [Limites de interação (REST)](https://docs.github.com/en/rest/interactions/repos) e [Limitar interações no repositório](https://docs.github.com/en/communities/moderating-comments-and-conversations/limiting-interactions-in-your-repository)
- [Criação de issues só por colaboradores (changelog, 2026-06-29)](https://blog.github.com/changelog/2026-06-29-restrict-issue-creation-to-collaborators-only/)
- [Permissões de Actions (REST)](https://docs.github.com/en/rest/actions/permissions) e [Aprovar runs de forks](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/approve-runs-from-forks)
- [Rulesets de repositório (REST)](https://docs.github.com/en/rest/repos/rules#create-a-repository-ruleset), [Sobre rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) e [Bypass por usuário em rulesets (changelog, 2026-05-07)](https://blog.github.com/changelog/2026-05-07-repository-rulesets-user-bypass-and-branch-renaming/)
- [Pages (REST)](https://docs.github.com/en/rest/pages/pages), [Ambientes](https://docs.github.com/en/rest/deployments/environments) e [Políticas de branch de deploy](https://docs.github.com/en/rest/deployments/branch-policies)
- [Política de fork](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/managing-the-forking-policy-for-your-repository) e [Permissões e visibilidade de forks](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-permissions-and-visibility-of-forks)
- [Eventos que disparam workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) e [Referência de uso seguro](https://docs.github.com/en/actions/reference/security/secure-use)

> [!WARNING]
> Ainda não confirmado:
> - que rulesets são gratuitos em repositórios públicos de conta pessoal (a documentação do github.com cita Team e Enterprise; a do Enterprise Server diz repositórios públicos no Free);
> - o id do papel de admin do repositório;
> - se comentários em commits são cobertos por algo além dos limites de interação.
>
> O passo 2 começa com um repositório de teste para resolver isso.

## Usuários e sistemas afetados

- **O dono:** um lugar para ler e aprovar todas as iniciativas, e uma página pública para compartilhar.
- **Quem lê a página pública:** o roadmap por estágio, sem acesso aos detalhes internos do repositório do produto.
- **As sessões e agentes que escrevem** (o escritor do write doc, o agente de documentação): escrevem no `craftorio-docs` em vez do `docs/work/`.
- **O repositório do produto:**
  - `docs/work/`, `site/`, `scripts/site.js`, `scripts/site-data.js` e `.github/workflows/pages.yml` se aposentam quando o repositório de documentos estiver no ar; o portal agora mora no `craftorio-docs`, e o passo 1 não mexe no repositório do produto;
  - `packages/shared/doc-model.js` e a tela Documentos passam a ler do novo lugar no passo 2.
- **A engine (passo 2):** o modelo e o assistente de projeto (`packages/shared/onboarding-model.js`, `fronts/build/views/projects/project-wizard*.js`), as configurações do projeto e os eventos de issues, runs e releases.

## Restrições

- **O repositório do produto é público, então material privado nunca chega ao GitHub por ele, e nunca chega ao portal.** O gerador publica só o que diz `visibility: public`.
- **Um documento privado não é commitado num repositório que pode virar público.** Até o dono decidir a visibilidade deste repositório, as iniciativas privadas ficam em `private/`, que está no gitignore. Elas não são versionadas.
- **Nenhum agente cria o remoto.** Criar o repositório no GitHub, público ou privado, é decisão do dono.
- **Sem ferramentas pesadas.** O portal é gerado com Node puro e sem `npm install`. O leitor renderiza o markdown no navegador com marked e o higieniza com DOMPurify, como fazia no repositório do produto.
- **Inglês é a fonte, pt-BR a tradução**, como no repositório do produto.

## Perguntas em aberto

**Q1. O `craftorio-docs` é público ou privado?**
Um repositório público deixa o portal gratuito e simples, mas tudo o que for commitado nele fica público para sempre. Pages a partir de um repositório privado exige um plano pago; o site em si é público de qualquer jeito. Os documentos privados poderiam ficar num segundo repositório, privado (`craftorio-docs-private`), ficar só locais (o `private/` de hoje), ou o repositório inteiro poderia ser privado.

**Q2. Nome da pasta raiz.**
Toda iniciativa fica em `intents/`, como foi dado o caminho deste item. Manter, ou renomear para `initiatives/` (ou `work/`), já que as pastas também guardam specs, planos e estudos?

**Q3. Palpites de estágio.**
Estes foram inferidos e estão marcados com `stage_guess: true`. Confirme ou corrija:
- os itens de outubro como `released` (agente de documentação, onboarding do primeiro projeto, mockups de projeto, write doc, release open source);
- o estudo das voltas como `building`;
- o spike de isolamento como `intent`.

**Q4. Números de issue antigos.**
Os itens de outubro citam issues de `eduardogalbiati/multiagent-orchestrator`, e o `#636` do write doc não é uma issue lá. Manter os links para o repositório antigo, ou mapear para issues novas no `craftorio`?

**Q5. O estágio da iniciativa na página.**
O leitor deduz o estágio de um item pelos documentos que existem e pelo `status` deles; ele ainda não lê os campos novos `stage`, `stage_guess`, `issues` (listas) nem `visibility`. A página deve mostrar o estágio do front matter (um selo "Em construção" ou "Entregue", com o palpite marcado), ou continuar deduzindo?
**Decidido (dono, 2026-12-03):** mostrar o estágio do front matter. Quando o arquivo principal tem `stage:`, ele decide o grupo do item (intent, spec e plano são Planejado; building é Em andamento; released é Entregue) e aparece como um selo nos cards e no quadro Estágio do item, com um "?" enquanto `stage_guess: true`. Sem ele, o leitor deduz o estágio como antes.

**Q6. Quando o `docs/work/` sai do repositório do produto?**
Assim que este repositório estiver no ar, ou com o passo 2, quando a tela Documentos e os agentes escreverem aqui?

**Q7. Os estudos privados.**
O estudo das voltas é privado só por causa de um caminho do workspace e de ids internos de runs. Tirar isso e publicar? O spike de isolamento deve ficar privado até a #89 ser entregue?

**Q8. O que identifica um item do roadmap?**
O nome do roadmap e a letra do estágio, um id de roadmap da engine, ou só a issue?

**Q9. Limites de interação.**
Eles expiram em no máximo seis meses. O app deve renová-los, ou desligar pull requests e issues basta para um repositório público?

**Q10. Onde o portal é servido.**
No endereço do GitHub Pages do `craftorio-docs`, ou num domínio próprio?
