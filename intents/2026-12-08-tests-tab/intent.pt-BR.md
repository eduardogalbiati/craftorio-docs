---
item: 2026-12-08-tests-tab
issue: "eduardogalbiati/craftorio#454"
doc_stage: intent
status: draft             # aguardando o aceite do product owner
author: Claude (sessão do Code), a partir da ideia do dono em 2026-12-08
approver: Eduardo Galbiati (product owner)
date: 2026-12-08
source: intent.md (English)
depends_on:
  - 2026-12-06-horizontal-scaling   # passos determinísticos (suítes, checagens) em outras máquinas
  - 2026-11-29-modular-monolith     # os testes do próprio Craftorio por módulo, o primeiro cliente disto
  - 2026-12-02-project-templates    # projetos novos já nascem com essas otimizações
stage: intent
stage_guess: false
visibility: public
kind: feature
issues:
  - eduardogalbiati/craftorio#454
  - eduardogalbiati/craftorio#455
prs: []
release: null
roadmap: null
state_note: "Aberto pelo dono em 2026-12-08: testes são uma dor da maioria dos times e do próprio Craftorio; o problema primeiro, a solução fica para a spec."
---

# Intent: testes dos projetos importados — ver, melhorar e rodar mais rápido

## Problema

Rodar testes é a parte mais lenta e mais cara de uma run, e piora conforme o projeto cresce.

- **No próprio Craftorio:** só a suíte unitária leva uns 27 minutos num job de CI; em 2026-12-07 ela estourou o limite de 45 minutos e precisou ser dividida em jobs paralelos. Na fábrica, a suíte de uma run foi 21,7% do tempo de trabalho numa semana medida (#175).
- **Nos projetos importados:** o Craftorio escolhe os testes de uma run pelo grafo de imports. Num repositório organizado isso seleciona pouco; num repositório com testes atravessando módulos, puxa boa parte da suíte, no pior caso tudo. É seguro, mas lento, e a pessoa nunca vê o porquê.
- **Ninguém mostra os testes para a pessoa.** A tela do projeto tem as abas Segurança e Qualidade; não há lugar que mostre a cobertura, como os testes estão organizados, quais são lentos ou instáveis, ou se podem rodar em paralelo, e ninguém propõe como melhorar.
- **Tudo roda numa máquina só.** Os passos determinísticos (suítes, linters, checagens) disputam CPU e memória com os agentes; o WSL da fábrica já ficou sem memória com três suítes ao mesmo tempo.

## Resultado proposto

- **Uma aba Testes em todo projeto importado**, ao lado de Segurança e Qualidade: a cobertura (geral e por área), o mapa de como os testes estão organizados (por pasta ou módulo, por tipo: unitário, integração, E2E), o tempo da suíte e os arquivos mais lentos, os testes instáveis, e se a suíte pode rodar em paralelo e como.
- **Determinístico primeiro.** Cobertura, tempos, o mapa teste → código e a instabilidade vêm de rodar a suíte e ler os resultados, sem modelo.
- **Um agente de testes na aba.** Ele lê esses dados e o código e propõe melhorias, cada uma com o **ganho esperado** (minutos, custo por run, risco): dividir um arquivo lento, isolar estado compartilhado para os testes rodarem em paralelo, remover testes duplicados, cobrir código arriscado. Cada proposta vira issue ou item do roadmap com um clique.
- **É aqui que se liga a seleção de testes** (dono, 2026-12-10). Todo projeto roda a suíte inteira por padrão (#571). A aba analisa o projeto e diz se ele está pronto para rodar só os testes que a mudança alcança, e por quê. Quem liga é a pessoa; nada detectado liga sozinho.
- **Aviso de rede de segurança fraca** (dono, 2026-12-10). Um projeto com poucos testes passa em toda suíte e ainda pode quebrar uma tela distante. A aba diz isso com palavras simples e propõe testes do que já existe antes de mudar.
- **Teste de mutação mede quanto os testes valem** (dono, 2026-12-10). A cobertura diz que a linha rodou; a mutação diz se algum teste notaria se ela quebrasse. Roda numa amostra, quando pedido ou à noite, com o tempo dito antes, e alimenta o aviso de rede de segurança fraca.
- **Um passo a passo para melhorar os testes**, na própria aba, cada passo com o ganho previsto: (1) **ver a cobertura**; (2) **refatorar os testes mantendo a cobertura**, que é a rede de segurança quando se mexe em teste (teste não tem teste); (3) **organizar**: testes unitários isolados com as dependências mockadas, E2E separados por módulo, para a run testar só o módulo mexido sem adivinhar; (4) **rodar em paralelo**, e num worker se houver um conectado. Com os testes organizados, não é preciso um mapa de "o que afeta o quê".
- **Os testes novos já saem certos** (#455): o test writer escreve testes unitários isolados e E2E separados por módulo, e o revisor barra os que não estão assim, para o problema não voltar.
- **Passos determinísticos em outras máquinas.** Com o intent de escala horizontal, os passos que o orquestrador roda sem modelo (suítes, checagens, builds) podem rodar em workers configurados, enquanto os agentes ficam locais: "rode este workflow aqui e as suítes dele lá".
- **Projetos novos já nascem certos.** Um projeto criado pelo Craftorio (modelos de projeto) já vem com cobertura, testes prontos para rodar em paralelo e esta aba funcionando.

## Usuários e sistemas afetados

- **Quem tem um projeto importado:** vê o estado dos testes e age a partir das propostas.
- **O repositório do próprio Craftorio:** o primeiro projeto a usar (a refatoração em módulos e a #175 são a versão interna).
- **App:** uma aba Testes na tela do projeto (como Segurança e Qualidade), propostas como issues.
- **Engine:** coleta e armazenamento da cobertura, registro de tempos e instabilidade, as regras do test writer e do revisor (#455), workers para passos determinísticos (escala horizontal), o agente de testes.

## Restrições

- **Nunca menos seguro que rodar tudo.** Qualquer atalho volta para a suíte inteira na dúvida.
- **Números vêm das runs, não de um modelo.** O agente explica e propõe; cobertura, tempos e ganhos vêm de medições, e um ganho estimado é marcado como estimado.
- **Independente de linguagem onde der.** JavaScript/TypeScript, Python, Go, Rust, Java e C# (as linguagens para as quais o Craftorio já tem skills); as outras ficam com o que o git e a saída do comando de teste permitem.
- **Custo visível.** Uma rodada de cobertura e a análise do agente mostram o custo antes de rodar.
- **Workers são opcionais.** Tudo funciona numa máquina só; os workers só aceleram.

## Questões em aberto

1. **Por onde começar:** pelas regras dos testes novos (#455), para nada piorar, e depois a aba com a cobertura e o passo a passo de refatoração?
2. **Frequência da cobertura:** coletar à noite, a cada release ou sob demanda pela aba?
3. **Propostas do agente:** issues no backlog do projeto ou uma etapa própria de "melhorias de testes" no roadmap?
4. **Workers:** reaproveitar o POC do GitHub Actions (#380) como primeiro tipo de worker para suítes, ou uma máquina da própria pessoa?
5. **Instabilidade:** colocar em quarentena automaticamente (com um gate) ou só reportar?
6. **Testes do próprio Craftorio:** rodar os passos da refatoração em módulos (#173, #174, #175) como primeira aplicação deste intent, ou manter separado?

Relacionados: #454 (épico), #455 (testes novos isolados, garantidos pelo test writer e pelo revisor), #373 (épico de escala horizontal), #380 (POC de workers no GitHub Actions), #172 (monólito modular), #175 (seleção por módulo do Craftorio, em espera), #153 (aba Segurança).
