---
item: 2026-12-02-project-templates
issue: "nenhuma ainda (proposta; nenhuma issue aberta)"
doc_stage: plan
status: accepted          # o owner respondeu as perguntas em 2026-12-02 e 2026-12-03
author: Claude (sessão do Code), a partir do pedido do owner de 2026-12-02 e do estudo do mesmo dia
approver: Eduardo Galbiati (product owner)
date: 2026-12-02
depends_on:
  - 2026-10-31-first-project-onboarding   # o wizard e o create() que este item estende
  - 2026-10-31-project-mockups            # o kit que um template semeia
  - 2026-11-29-modular-monolith           # o layout de módulos com contrato que os boilerplates usam
source: intent.md (English)
stage: plan
state_note: "plano aceito; a issue #456 está aberta e fora do roadmap. Migrado do branch não publicado docs/project-templates"
---

# Intenção: projetos novos a partir de templates

## Problema

"Criar novo projeto" faz um repositório vazio. Tudo o que vem depois fica para a primeira run.

- **Começa do nada.** `create()` (`packages/engine/service/areas/project-onboarding.js`) escreve um `README.md` de uma linha e um `.gitignore`, ou nada. A única pergunta sobre o código é o tipo: full-stack, frontend ou backend (#57).
- **A primeira run paga pelo esqueleto.** Uma run de feature num repositório vazio primeiro escolhe framework, layout, linter e test runner, e depois os escreve. É a mudança mais cara e menos revisável da vida do projeto, e cada run seguinte convive com o que um único turno de agente decidiu.
- **Os workflows do Craftorio não acham nada para rodar.** Os run defaults (`project-run-defaults.js`) leem os comandos de check, teste e E2E dos arquivos do projeto; um projeto vazio não tem nenhum, então as primeiras runs ficam sem check, sem comando de teste e sem suíte E2E, e o tipo fica indefinido.
- **Mockups não têm kit.** O kit do Mockups vem das folhas de estilo do projeto mais uma run paga de `ui-kit-map`. Um projeto novo não tem folha de estilo, então os primeiros mockups partem só de referências.
- **A arquitetura que adotamos não é oferecida.** Módulos com contrato público (#172, #239–#248), vertical slices e monorepo são como este repositório se organiza agora, mas um projeto novo não recebe nada disso.

## Resultado proposto

- Depois de "Criar novo projeto", a pessoa escolhe um **tipo**: landing page, site institucional, app web (monorepo full-stack), app desktop (monorepo full-stack), backend ou frontend. "Começar vazio" continua, como hoje.
- Para o tipo, o Craftorio oferece **um boilerplate recomendado e uma alternativa**, modernos e feitos para agentes: AGENTS.md, um comando `check` e um `test` que passam no primeiro commit, um teste smoke de Playwright, módulos com contrato e o `.craftorio/project.yaml` do Craftorio.
- Para os tipos com UI, a pessoa escolhe um **design system** (shadcn/ui com AI Elements recomendado: o kit de IA da Vercel, parte do shadcn/ui sob MIT desde outubro de 2026) e um **template** numa galeria de screenshots, sem instalar nada e sem rede.
- O repositório novo fica **pronto para agentes sem configuração**: os run defaults acham seus comandos, o tipo é conhecido e o kit do Mockups existe desde o primeiro minuto, sem run paga.
- Tudo o que o Craftorio distribui ou baixa está sob uma **licença que permite** (MIT, Apache-2.0, BSD, ISC); o resto é só link.

![Os passos novos do wizard](images/wizard-steps.svg)

## Usuários e sistemas afetados

- **Quem começa um projeto no Craftorio**, sobretudo quem não é desenvolvedor e não sabe escolher uma stack.
- **Os agentes dos workflows de desenvolvimento**: a primeira run muda um projeto que funciona em vez de montar um.
- **O wizard**: `fronts/build/views/projects/project-wizard*.js`, `packages/shared/onboarding-model.js`.
- **O engine**: `create()` de `project-onboarding.js`, um domínio novo de templates, os run defaults, o kit do Mockups (`packages/engine/fronts/plan/domains/mockups.js`).
- **Um repositório novo**, `eduardogalbiati/craftorio-app-templates`, com CI e releases próprios.
- **Não afetados**: importar um repositório ou uma pasta, a análise, os workflows, o passo de revisão.

## Restrições

- **Nunca escrever num repositório sem a pessoa saber** (regra do owner, #249). Templates só criam uma pasta nova em `<workspace>/repos/`; nada é adicionado a um repositório importado sem pedido.
- **Licenças.** O Craftorio é MIT. Um template só traz arquivos sob MIT, Apache-2.0, BSD ou ISC, cada um com seu aviso. Kits pagos (Tailwind Plus, blocos "Pro") e temas sem licença são, no máximo, links.
- **Funciona offline.** O catálogo embutido cria qualquer projeto sem rede; só instalar dependências precisa dela, e isso é perguntado.
- **Modo simulação** escreve os mesmos arquivos e nunca instala, faz push ou chama modelo.
- **Nenhuma chamada de modelo para criar um projeto.** Preencher um template é determinístico e grátis.
- **O app continua JavaScript puro** (sem bundler no app); os templates são TypeScript, como seus ecossistemas, e Rust no padrão do tipo backend (owner, 2026-12-03).
- **Windows primeiro.** Todo template precisa instalar e passar no check em Windows, macOS e Linux.

## Perguntas em aberto

A lista completa, com opções, está no [spec.pt-BR.md](spec.pt-BR.md#perguntas-em-aberto-para-o-owner). O owner respondeu em 2026-12-02 e as duas últimas (assistant-ui depois; Rust como ★ do backend) em 2026-12-03.

**Q1. Onde os templates vivem?**
**Recomendado:** um repositório MIT separado, com tags próprias; o app embute um release e pode atualizar para um mais novo da mesma major. Nada é baixado do upstream na hora de criar.
**Decidido (owner, 2026-12-02):** um repositório separado só de templates, chamado `craftorio-app-templates`.

**Q2. Quantos passos novos?**
**Recomendado:** três (Tipo, Stack, Visual).
**Decidido (owner, 2026-12-02):** cinco, como no pedido: Tipo, Stack, Design system, Template, depois Nome e local.

**Q3. Quais design systems no primeiro release?**
**Recomendado:** só shadcn/ui (com AI Elements nos templates de IA); Mantine e daisyUI depois do primeiro feedback.
**Decidido (owner, 2026-12-02):** como recomendado: primeiro shadcn/ui, depois o resto.

**Q4. Desktop: Electron ou Tauri?**
**Recomendado:** Electron (electron-vite) como padrão, Tauri 2 como alternativa.
**Decidido (owner, 2026-12-02):** Electron como padrão.

**Q5. Alternativa de backend?**
**Recomendado:** FastAPI + uv (Python).
**Decidido (owner, 2026-12-02):** um framework Rust. Proposta: Axum (time do Tokio, MIT) num workspace Cargo, um crate por módulo (D11 do spec). Em 2026-12-03 o owner o fez ★, com o Hono como alternativa.

**Q6. "Instalar dependências agora" vem marcado?**
**Recomendado:** sim, com rede, mostrando o comando; desmarcado offline e em simulação.
**Decidido (owner, 2026-12-02):** como recomendado.
