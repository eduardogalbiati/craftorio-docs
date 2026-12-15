---
item: 2026-12-15-contas-e-distribuicao
stage: plan
status: accepted
date: 2026-12-15
source: plan.md
approver: Eduardo Galbiati
---

# Plano: Contas e distribuição de execuções

## Arquivos que mudam

Os caminhos são do repositório do Craftório. Os nomes dos arquivos novos são propostas.

**Novos**

- **`packages/engine/domains/accounts/store.js`**: lê e grava `config.json` e `state.json`, com conferência de revisão e gravação atômica.
- **`packages/engine/domains/accounts/import.js`**: importa os cadastros existentes quando a flag é ligada pela primeira vez e inclui por referência o perfil padrão de cada CLI com login feito, identificado como Padrão do sistema. Nunca copia nem move credenciais.
- **`packages/engine/domains/accounts/readings.js`**: janelas, saldo, origem e estado de cada conta.
- **`packages/engine/domains/accounts/ledger.js`** e **`limits.js`**: consumo registrado, saldo mínimo e tetos.
- **`packages/engine/domains/accounts/choice.js`** e **`smart.js`**: elegibilidade, política e as três estratégias.
- **`packages/engine/domains/accounts/exclusive.js`**: início, fim e regras do uso exclusivo.
- **`packages/engine/service/areas/accounts.js`** e **`channels/accounts.js`**: o serviço e seus canais.
- **`packages/ui-kit/views/settings/`**: `settings-accounts-v2.js`, `settings-account-dialogs.js`, `settings-distribution.js` e `settings-exclusive-use.js`.
- **Testes**: `packages/engine/test/accounts/`, mais `accounts-v2.feature`, `distribution.feature` e `exclusive-use.feature` em `features/settings/agents/`, com os passos em `features/steps/`.

**Alterados: motor e serviço**

- **`packages/engine/domains/workspace/settings.js`**: as três flags em `DEFAULT_SETTINGS`, todas desligadas.
- **`packages/engine/engine/run-settings.js`** e **`engine/workflow.js`**: entregam o módulo novo à execução quando a flag está ligada.
- **`packages/engine/engine/run/accounts.js`**: pede ao módulo novo a conta, a troca e a espera. A lógica atual fica para a flag desligada.
- **`packages/engine/engine/run/`**: `sessions.js`, `turns.js`, `resume.js` e `costs.js` recebem o id da conta, a conferência antes de cada chamada e o custo registrado.
- **`packages/engine/domains/local/local-usage.js`**: lê a pasta de cada conta Codex, não só a padrão.
- **`packages/engine/domains/cli/provider-accounts.js`**, **`engine/provider-limits.js`** e **`packages/shared/providers/`** (`claude.js`, `codex.js`, `grok.js`): login, modalidade da conta e erro de login do provedor.
- **`packages/engine/service/run-queue.js`** e **`service/areas/runs.js`**: a fila para a previsão e as execuções em curso por conta.
- **`packages/contract/contract.json`**, **`packages/shared/types.js`**, **`packages/engine/modules.json`** e **`scripts/layers.js`**: canais novos, campos dos eventos e o registro do módulo.

**Alterados: agentes fora da execução**

- **Citados na Spec**: `oracle/oracle.js`, `po/product-owner.js`, `supervisor/supervisor.js`, `supervisor/supervisor-chat.js` e `refactor/refactor-priority.js`, em `packages/engine/domains/`.
- **Encontrados no código**: `packages/engine/fronts/build/domains/supervisor-watch.js`, e `docs-join.js` e `mockup-designer.js` em `packages/engine/fronts/plan/domains/`. Eles também chamam `runTurn`, então R21 vale para eles.

**Alterados: telas**

- **`packages/ui-kit/views/settings/`**: `settings.js`, `settings-markup.js` e `settings.css` recebem as cinco abas.
- **`apps/desktop/renderer/index.html`** e **`apps/web/renderer/index.html`**: carregam as telas novas.
- **`fronts/build/views/run/run-activity-model.js`**, **`run-overview.js`** e **`views/runchat/run-chat-model.js`**: a conta usada, o motivo e cada troca.
- **`packages/shared/i18n/en.json`** e **`pt-BR.json`**: todos os textos novos.
- **`scripts/screenshot/views/settings.js`**: contas de exemplo para as capturas.
- **`docs/agents/engine/providers.md`** e **`gates-and-run-end.md`**: as novas regras de escolha e de espera.

## Ordem do trabalho

Cada passo é uma issue. Todo passo mantém passando os testes de R1 com a flag desligada. Antes do passo 8, as dez imagens de referência precisam estar versionadas ao lado da Spec, no repositório de documentos.

**Base**

1. **Flags, armazenamento e importação** (R1, R2). Declarar as flags, criar os arquivos de `accounts/` e reutilizar os cadastros existentes com ids estáveis. Importar por referência o perfil padrão de cada CLI com login feito, identificado como Padrão do sistema.
   - Depende de: nada.
   - Pronto quando: o serviço recusa uma revisão desatualizada, e desligar a flag deixa a lista atual intacta. Repetir a importação mantém os mesmos ids, não cria duplicata e deixa as credenciais onde estão. Uma conta de modalidade incerta fica fora da distribuição até o dono confirmar.
2. **Conferir o que cada provedor oferece de fato** (R6, R7, R9, R12). Testar login de API, saldo, percentual usado, modalidade da conta e erro de login. Testar duas contas Claude no macOS.
   - Depende de: nada.
   - Pronto quando: `providers.md` traz o resultado por provedor, e uma modalidade que falhou no teste não é oferecida.
3. **Leituras e estados** (R4, R9, R10, R12). Ler o Codex por pasta, estimar o Claude como diz D4 da Spec e calcular os estados das contas.
   - Depende de: 1 e 2.
   - Pronto quando: toda leitura tem origem e horário, e dado ausente aparece como desconhecido.
4. **Consumo registrado e limites** (R11, R12, R19, R20). Registrar cada chamada e aplicar saldo mínimo, tetos e preço conhecido.
   - Depende de: 1.
   - Pronto quando: os tetos renovam no fuso do workspace e valores inválidos são recusados.

**Escolha e execuções**

5. **Escolha com Prioridade** (R13, R14, R16, R17). Criar elegibilidade, limiar, reserva e as três políticas.
   - Depende de: 3 e 4.
   - Pronto quando: cada motivo de exclusão tem um teste, e a escolha devolve uma conta ou uma espera com o motivo.
6. **Execuções com a nova escolha** (R21, R22, R23, R24, R25). Conferir antes de cada chamada, trocar no limite com um resumo, depois tentar o fallback configurado e, por fim, esperar.
   - Depende de: 5.
   - Pronto quando: uma execução simulada troca, espera, retoma após reiniciar e registra a conta por id e nome.
7. **Agentes fora da execução** (R21, R22). Os oito arquivos acima pedem uma conta por conversa nova e registram o custo.
   - Depende de: 5.
   - Pronto quando: uma conta bloqueada impede a próxima chamada de cada um, e os orçamentos gerais continuam valendo.

**Tela Contas**

8. **Abas e lista de contas** (R1, R2, R3, R4, R9, R24). Criar a página com cinco abas, as linhas, a contagem e o aviso de espera com seu intervalo.
   - Depende de: 3 e 6.
   - Pronto quando: todo estado aparece por escrito e a ordem continua igual depois de uma pausa.
9. **Ações da conta** (R5, R6, R7, R8, R9). Adicionar, entrar, renomear, remover, pausar e retomar.
   - Depende de: 2, 4 e 8.
   - Pronto quando: nenhum campo ou canal aceita uma chave, e Remover é recusado enquanto uma execução usa a conta.
10. **Consumo expandido** (R10, R11, R12, R19, R20). Mostrar as janelas semanal e de 5 horas, o gasto de API, Atualizar saldo e a edição dos tetos.
    - Depende de: 4 e 8.
    - Pronto quando: as duas modalidades mostram origem e horário ao lado de cada número.

**Distribuição**

11. **Tela Distribuição com Prioridade** (R14, R16, R17, R19, R20). Criar ordem, limiar, reserva, política e limites por conta.
    - Depende de: 5 e 8.
    - Pronto quando: a ordem muda arrastando e pelo teclado, só em Prioridade.
12. **Alternada e Inteligente** (R2, R14, R15, R17). Incluir as duas estratégias, cada uma atrás de sua flag e com o selo Beta.
    - Depende de: 6, 7 e 11.
    - Pronto quando: os exemplos da Spec passam, com as contas pós-pagas por último.
13. **Próxima execução** (R18). Mostrar modelo, conta prevista e motivo enquanto houver fila.
    - Depende de: 11 e 12.
    - Pronto quando: o cartão não aparece sem fila, e o início confere a escolha de novo.
14. **Conta na tela da execução** (R25). Mostrar a conta, o motivo da escolha e cada troca.
    - Depende de: 6.
    - Pronto quando: o registro continua legível depois de renomear e de remover.

**Uso exclusivo e fechamento**

15. **Uso exclusivo no serviço** (R8, R26, R27, R29, R30). Aplicar as quatro durações, a confirmação de cobranças, a recusa de mudanças e a volta às regras salvas.
    - Depende de: 6, 7 e 12.
    - Pronto quando: termina na hora certa com o app fechado, e é recusado para API em Somente assinaturas. Enquanto está ativo, o serviço recusa desligar Contas v2, a partir de qualquer janela. Depois do fim, desligar é permitido, mas nunca automático.
16. **Uso exclusivo na tela** (R8, R18, R26, R27, R28, R29). Criar o diálogo, a confirmação, a faixa nas duas abas e a Distribuição somente para leitura.
    - Depende de: 9, 11, 13 e 15.
    - Pronto quando: o diálogo lista os agentes que vão esperar, e o cartão da próxima execução some.
17. **Janela estreita** (R31). Empilhar os cartões das contas e levar três abas para Mais. Usar a largura do conteúdo conforme D2.
    - Depende de: 10, 11 e 16.
    - Pronto quando: toda ação da janela larga funciona na estreita.
18. **Conferência completa e liberação dos controles** (R1, R2, R6). Rodar a jornada inteira, procurar uma chave de teste e incluir os controles das flags de D3.
    - Depende de: todos os outros.
    - Pronto quando: as suítes passam com as flags desligadas e ligadas, e a documentação está atualizada. Durante o uso exclusivo, o controle de Contas v2 fica bloqueado em todas as janelas e diz que é preciso encerrá-lo ou aguardar a expiração. Depois, o controle é liberado e continua ligado até o dono desligar.

## Riscos

**Dinheiro**

- **Duas execuções escolhem ao mesmo tempo**: as duas poderiam ver a mesma conta livre. Mitigação: escolher a conta e registrar a execução nela em uma só operação com trava, com teste de dois processos.
- **Uma execução que caiu ainda conta como em curso**: a Inteligente evitaria a conta dela. Mitigação: registrar o processo de cada execução e ignorar os que não existem mais.
- **Uma chamada interrompida não informa o custo**: o teto não a contaria. Mitigação: estimar pelos tokens vistos e identificar como estimativa. Se também não houver tokens, marcar o gasto como incompleto na tela.
- **O registro de consumo não pode ser gravado**: os limites deixariam de contar. Mitigação: recusar novas chamadas de API até a gravação voltar, e dizer por quê.
- **Uma assinatura com login de API paga**: poderia gerar cobrança inesperada. Mitigação: uma conta de modalidade incerta não é escolhida até o dono confirmar (D12 da Spec).

**Compatibilidade**

- **O comportamento atual muda com a flag desligada**: os arquivos de execução e de configurações são compartilhados. Mitigação: um só desvio na entrada de `engine/run/accounts.js`, e os quatro testes de R1 sem alteração em todos os passos.
- **A flag muda durante uma execução**: ela poderia misturar os dois caminhos. Mitigação: ler a flag no início da execução e mantê-la até o fim, também depois de reiniciar.
- **Os registros identificam a conta pelo nome**: `resume.js` compara nomes. Mitigação: guardar id e nome. Sem id, manter a comparação atual.
- **Uma conversa fica na pasta da sua conta**: outra conta não consegue abri-la. Mitigação: começar uma nova a partir do resumo, como as execuções já fazem.
- **Uma simulação mexe em dados reais**: poderia bloquear uma conta ou somar gasto. Mitigação: manter o consumo simulado separado, como `accounts-out.json` faz hoje.

**Provedores e segurança**

- **Login de API, saldo ou percentual podem não existir**. Mitigação: o passo 2 vem cedo. O que faltar aparece como estimativa ou desconhecido, e uma modalidade de API que falhar no teste não é oferecida.
- **Duas contas Claude no macOS podem dividir o Keychain**. Mitigação: permitir só uma nesse sistema até o teste do passo 2 passar.
- **Uma chave pode vazar para um arquivo ou log**. Mitigação: nenhum campo ou canal para ela, e uma busca por uma chave de teste nas pastas do workspace e das execuções.

**Tela e entrega**

- **As referências divergem da Spec**: mostram campo de chave, selo Recomendada e campos editáveis durante o uso exclusivo. Mitigação: cada issue de tela cita o requisito que prevalece.
- **As imagens de referência podem se perder**: existem só como anexos. Mitigação: versioná-las antes do passo 8.
- **A flag é ligada antes de o trabalho terminar**. Mitigação: D3 mantém os controles fora da tela até o passo 18.

Contas v2 não pode ser desligada durante o uso exclusivo. A tela e o serviço recusam, também a partir de outra janela, e explicam que o dono precisa encerrar o uso exclusivo ou aguardar a expiração. Quando ele termina, desligar a flag volta a ser permitido, mas Contas v2 continua ligada até o dono fazer isso.

**D1. O que acontece com quem usa só o login normal do computador, sem conta cadastrada?**

**Recomendado:** A importação cria uma conta para cada CLI com login feito, usando a pasta padrão como hoje. Sem isso, a lista nova nasceria vazia e nenhuma execução poderia começar. A modalidade segue D12 da Spec.

- Alternativas: começar com a lista vazia e pedir que o dono adicione cada conta; continuar usando o login normal fora da lista, sem limites
**Escolhido:** Ao ativar Contas v2, importar automaticamente cada CLI autenticado usando a pasta padrão. Reutilizar contas existentes sem duplicá-las. Não copiar nem mover credenciais. Identificar essas contas como “Padrão do sistema”. Detectar o provedor e a modalidade automaticamente com dados confiáveis. Em caso de dúvida sobre a modalidade, manter a conta visível e fora da distribuição até o dono confirmar se é assinatura ou API, conforme D12 da Spec.

**D2. Como o app de desktop chega ao layout estreito, se a janela não fica menor que 1100 px?**

**Recomendado:** Com Contas v2 ligada, baixar o mínimo para 720 px e usar o layout empilhado quando a página tiver menos de 900 px. Com a flag desligada, continua em 1100 px. As outras telas não foram conferidas em 720 px, então o passo 17 as confere.

- Alternativas: manter 1100 px e oferecer o layout estreito só no app web; baixar o mínimo para todos, o que muda o comportamento atual
**Escolhido:** Manter a largura mínima do desktop em 1100 px, independentemente de Contas v2. Na web e no desktop, empilhar os cartões quando a área disponível para Contas tiver menos de 900 px, inclusive quando o menu lateral e o Oráculo reduzirem esse espaço. Tratar qualquer redução da largura mínima global em uma iniciativa separada.

**D3. Onde o dono liga as três flags?**

**Recomendado:** Em Configurações › Execução, com controles que só aparecem no passo 18. Até lá, as flags são definidas em `settings.json`, para ninguém ligar por acidente um trabalho inacabado.

- Alternativas: mostrar os controles desde o passo 1 com um aviso; manter as flags só em `settings.json`
**Escolhido:** No passo 18, disponibilizar a seção Funcionalidades experimentais em Configurações. Até lá, configurar as flags apenas em `settings.json`. Contas v2, Alternada e Inteligente começam desligadas. Enquanto Contas v2 estiver desligada, manter os controles de Alternada e Inteligente bloqueados.

## Prova

Cada issue roda `npm test` e `npm run typecheck`. Os passos com tela também rodam `npm run test:e2e`. Contas, valores e horários dos testes são ilustrativos.

| Requisito | Como se mostra pronto |
|---|---|
| R1 | Os quatro testes existentes passam sem alteração com a flag desligada; captura da página atual |
| R2 | Teste do serviço: com a flag da Alternada ou da Inteligente desligada, o serviço recusa essa estratégia, e vale a Prioridade se ela era a salva |
| R3 | E2E: contas de três provedores, 4 de 8 disponíveis, mesma ordem depois de uma pausa |
| R4 | Teste unitário e captura dos oito estados |
| R5 | E2E: a conta pausada não recebe execução, a atual termina, e retomar confere de novo |
| R6 | E2E do formulário; busca por uma chave de teste nas pastas do workspace e das execuções |
| R7 | E2E: Entrar abre o terminal na pasta certa; as outras contas continuam com login |
| R8 | E2E: renomear mantém o histórico; remover pede confirmação e a pasta continua lá |
| R9 | Teste do serviço recusa uma segunda conta Grok; captura da linha dela |
| R10 | E2E: Semanal abre primeiro, 5 horas alterna, e uma conta sem limite semanal mostra uma só janela |
| R11 | E2E: três períodos ativos; a linha da conta mostra o período com menos dólares livres |
| R12 | Teste unitário de leitura oficial, estimada, desconhecida e desatualizada |
| R13 | Um teste unitário por motivo de exclusão |
| R14 | Teste unitário: A, B pausada e C resultam em A, C, A, C; Prioridade resulta em A |
| R15 | Teste unitário: Trabalho, com 80 por hora, vence Pessoal, com 16; sem dados, segue a Prioridade |
| R16 | Teste unitário: 92% e 94% com a reserva ligada e desligada, e uma conta com limiar próprio |
| R17 | Teste unitário de cada política e do exemplo A, B e C da Spec; com a Inteligente em Assinaturas e API, uma assinatura e uma conta pré-paga empatadas em execuções em curso resultam na assinatura |
| R18 | E2E com e sem fila; a conta muda entre a previsão e o início |
| R19 | Teste unitário: US$ 5 bloqueia com mínimo de US$ 5; a recarga libera; saldo desconhecido bloqueia |
| R20 | Teste unitário do dia, da segunda-feira e do dia 1 no fuso do workspace, e de valores inválidos; mudar um teto mantém o gasto registrado |
| R21 | Teste de chamada bloqueada em uma execução e em cada um dos oito arquivos de agentes; duas execuções simultâneas, com duas chamadas ao mesmo tempo registradas uma vez cada, sem perda nem duplicação; o limite é conferido antes de cada chamada e, no teto, novas chamadas são bloqueadas, enquanto as já iniciadas podem terminar acima dele |
| R22 | Execução simulada: uma conta até o limite, depois uma troca com resumo |
| R23 | Execução simulada: o fallback vem só depois de todas as contas, com os mesmos limites |
| R24 | Execução simulada com relógio falso: esperas de 30 minutos, 1 hora e 2 horas, depois nova conferência |
| R25 | E2E da tela da execução antes e depois de renomear e de remover |
| R26 | Teste unitário dos quatro fins; o primeiro é recusado sem renovação conhecida |
| R27 | Teste do serviço: recusado sem confirmação e em Somente assinaturas; com assinaturas disponíveis, aceito após a confirmação em API como reserva e em Assinaturas e API, com saldo mínimo, tetos e demais proteções ainda valendo; captura do texto |
| R28 | E2E: faixa nas duas abas, Encerrar funciona, cartão da próxima execução ausente |
| R29 | E2E com duas janelas: campos desabilitados e mudança da segunda janela recusada |
| R30 | Execução simulada: espera no limite sem fallback; o prazo termina com o app fechado. Teste do serviço e E2E com duas janelas: desligar Contas v2 é recusado com o motivo durante o uso exclusivo e permitido depois que ele é encerrado ou expira, com a flag ainda ligada até o dono desligar |
| R31 | E2E e capturas na web estreita e no desktop com menu lateral e Oráculo abertos. Conferir as ações principais abaixo de 900 px de conteúdo e ao recuperar espaço |

**Capturas**

- **Telas**: Contas, Distribuição, as duas em uso exclusivo, as duas janelas expandidas, os diálogos e a janela estreita. Cada uma é comparada com sua imagem de referência.
- **Comando**: `npm run screenshot -- --view settings`, com as contas de exemplo de `scripts/screenshot/views/settings.js`, incluídas a partir do passo 8.
- **Não verificado**: a captura das telas novas. Este plano não tem capturas anexadas.

**Execução simulada final**: duas assinaturas, uma conta pré-paga e uma pós-paga. O trabalho passa por uma troca, uma espera e o uso exclusivo, e depois volta às regras salvas.

## Progresso

| Passo | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. Flags, armazenamento e importação | não iniciado |  |  |  |
| 2. Conferir o que cada provedor oferece de fato | não iniciado |  |  |  |
| 3. Leituras e estados | não iniciado |  |  |  |
| 4. Consumo registrado e limites | não iniciado |  |  |  |
| 5. Escolha com Prioridade | não iniciado |  |  |  |
| 6. Execuções com a nova escolha | não iniciado |  |  |  |
| 7. Agentes fora da execução | não iniciado |  |  |  |
| 8. Abas e lista de contas | não iniciado |  |  |  |
| 9. Ações da conta | não iniciado |  |  |  |
| 10. Consumo expandido | não iniciado |  |  |  |
| 11. Tela Distribuição com Prioridade | não iniciado |  |  |  |
| 12. Alternada e Inteligente | não iniciado |  |  |  |
| 13. Próxima execução | não iniciado |  |  |  |
| 14. Conta na tela da execução | não iniciado |  |  |  |
| 15. Uso exclusivo no serviço | não iniciado |  |  |  |
| 16. Uso exclusivo na tela | não iniciado |  |  |  |
| 17. Janela estreita | não iniciado |  |  |  |
| 18. Conferência completa e liberação dos controles | não iniciado |  |  |  |
