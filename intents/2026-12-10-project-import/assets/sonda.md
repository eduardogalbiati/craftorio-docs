# A Sonda

**O que é.** Uma mudança inofensiva que faz o caminho inteiro de uma entrega, numa cópia do projeto, para aprender como
ele funciona: o que instala, o que roda, quanto leva, o que já está quebrado. Nada é mergeado, nada é alterado no projeto e a cópia é descartada no fim.
Ela busca aprendizados: um erro é uma descoberta, e ela não para no primeiro.

**É uma execução** (dono, 10 de dez, 20:25). "Rodar agora" inicia uma execução do workflow "Sonda": aparece no painel das
execuções ao vivo e em Automação › Execuções, e abre na mesma tela de qualquer execução (etapas, conversa, eventos). No fim,
o Resumo da execução mostra o relatório. Entender › Sonda guarda o último relatório, a nota, as anteriores, "Lançar de novo"
e "Ver execução". Ela é oferecida num modal do Oráculo logo depois de "Ativar projeto", uma vez por projeto, com o pull
request de teste desmarcado; "Deixar para depois" não insiste. A mudança inofensiva e a quebra de propósito só são contadas
no relatório. Se os testes apontam para um banco que não parece de teste, ela para antes de rodar e pergunta.

## As etapas, em ordem

| # | Etapa | O que colhe | O que alimenta |
|---|---|---|---|
| 1 | Instalar | o comando que funciona, o tempo, o que faltou (banco, segredo, ferramenta) | Sonda; o comando em "Como funciona" |
| 2 | Construir | se constrói, o tempo | Sonda |
| 3 | Verificações do projeto | ESLint, tipos, formatação, o `check` dele: o que passa e o que já acusa hoje | Sonda; os avisos antigos em Qualidade |
| 4 | Testes como estão | quantos passam, quais já falham hoje, o tempo, a cobertura (se o projeto mede) | a nota inteira de Testes; "Os testes da API" |
| 5 | Mudança inofensiva | um comentário numa linha, passado por cada etapa de novo: o caminho de uma mudança | Sonda |
| 6 | Quebra de propósito | uma conta trocada numa parte sensível: algum teste nota? | Testes; uma sugestão para o Roadmap |
| 7 | Pull request (só se a pessoa marcar) | abre e fecha: a permissão, o CI do projeto, quanto ele leva | Sonda; "Como vocês trabalham" e "Quando algo entra na `main`" |

**Testes em dois tempos.** Na hora, de ler o código: quantos testes, de que tipo, as partes sem nenhum, a ferramenta; nota
"parcial". Depois da sonda: quantos passam, quantos já falham, o tempo, se notaram a quebra, a cobertura; nota inteira.

**"Você disse" / "Eu vi".** O relatório compara as respostas da importação com o que foi visto, uma linha por diferença,
com "Usar o que vi" e "Manter o meu". Um fato (o comando que funciona) já vem ajustado e contado, com "Desfazer". Uma
decisão (como trabalham, quando publicam, quanto a IA decide) nunca muda sozinha. Sem diferença: "Tudo é como você disse."
Em "Como funciona", cada escolha mostra "conferido pela sonda" com o dia, "ainda não", ou "a sonda não vê isto" (quando
sai uma versão, quanto a IA decide). Cada sonda aparece também em Automação › Execuções.

## Quem faz o quê
- **Código, de graça:** roda cada comando, mede o tempo, lê a saída (testes que falharam, contagens, cobertura), compara
  com a base, vigia cada etapa (parou de se mexer, saiu com erro, faltou programa) e desfaz tudo no fim.
- **Oráculo, só quando chamado:** quando uma etapa trava ou surpreende. Ele decide sabendo para que a sonda serve: tenta
  outro comando, sobe o banco do `docker-compose`, pula a etapa e segue. Conta em duas frases e anota. No fim, escreve as
  frases do relatório. Sonda sem surpresa: uma chamada só.

## Limites, o que nunca faz, como desfaz
- **Limites:** no máximo 3 tentativas por etapa (depois anota "não consegui" e segue); uma sonda por projeto e uma suíte
  inteira por máquina de cada vez; teto de tempo e de gasto, visto antes de lançar; "Parar" a qualquer momento.
- **Nunca:** mudar o projeto da pessoa (pasta, branch, configuração); fazer merge; publicar; rodar um deploy; mandar a quebra
  para fora do computador; usar segredos que não lhe deram; mudar uma decisão da pessoa; abrir pull request sem ela marcar.
- **Desfaz:** trabalha numa cópia à parte (um worktree), numa branch `sonda/<data>`. No fim, com ou sem erro: remove a
  cópia, apaga a branch (local e remota), fecha o pull request, derruba o banco e os processos que subiu. Se o app fechar
  no meio, a limpeza roda na próxima abertura. O relatório lista o que foi desfeito.

## Custo, tempo e quando roda de novo (estimativas, a medir)
- **Tempo:** o da suíte, umas 3 vezes (como está, com a mudança, com a quebra), mais instalar e construir. No exemplo: 10 a 15 minutos.
- **IA:** uma chamada para o relatório, mais uma por surpresa: centavos de dólar por sonda. **CI:** com o pull request, uma rodada do CI do projeto.
- **De novo:** a pedido ("Lançar de novo"); por agenda, se a pessoa ligar (sugestão: uma vez por semana); e ela se oferece,
  sem rodar sozinha, quando "Como funciona" ou o CI mudou: a escolha mudada volta a "ainda não conferido".

## Os casos difíceis
- **Sem testes:** as etapas 4 e 6 são puladas e ditas; Testes fica E (é fato); a Sonda dá nota só ao resto do caminho.
- **Suíte vermelha desde o começo:** o que falha na base é "já estava quebrado", com nome; a quebra de propósito só conta se um teste novo falhar.
- **Suíte de duas horas:** avisa antes, roda a suíte inteira uma vez e, nas etapas 5 e 6, só os testes do arquivo tocado.
- **Sem permissão para enviar:** a etapa 7 vira "não consegui enviar", com o conserto em uma linha; o resto vale.
- **Banco de dados:** tenta o que o projeto declara (`docker-compose`, `make`), sobe, usa e derruba. Sem isso, anota "falta o banco" e segue.
- **Segredos faltando:** nunca inventa nem procura. Diz quais variáveis faltaram; os testes que dependem delas contam como "não rodou", não como falha.
- **Máquina ocupada:** espera a vez na fila da máquina e diz que está esperando; se a pessoa preferir, deixa para depois.

## O que já existe em `code/` e ela pode usar
- **A checagem da base:** `packages/engine/domains/project/base-health.js`, `service/areas/base-health.js` e
  `engine/base-health-store.js`: os testes que já falham na base, por arquivo e teste, o último commit verde, os instáveis.
- **A prévia local:** `domains/local/local-preview.js`: o comando de instalar e de rodar, declarado ou detectado, e a porta ocupada.
- **As execuções simuladas:** `engine/simulation.js` e `packages/shared/providers/mock.js`: a sonda inteira sem chamar modelo, para testar.
- **A etapa da suíte:** `engine/suite-step.js` (acha o comando, roda, lê as falhas, compara com a base), com `suite-counts.js`,
  `suite-flaky.js`, `suite-stall.js`, `suite-slot.js` (uma por máquina); `check-tools.js` (o linter e os tipos do projeto); `domains/evidence/coverage-summary.js`.
- **Os worktrees:** `engine/run/checkout.js` (a cópia por execução, a cópia da base, as dependências do cache) e
  `domains/oracle/oracle-check.js`, que já roda um teste numa cópia à parte e a remove.
- Também: `engine/ci-triggers.js` (o que o CI roda), `push-access.js` (pode enviar?), `probes.js` (o CI de um pull
  request, sem IA), `domains/oracle/oracle-wake.js`. **Não existe ainda:** a quebra de propósito e o "Você disse / Eu vi".
