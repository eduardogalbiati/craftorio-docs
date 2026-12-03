---
item: 2026-11-26-agentic-factories
source: study.md (English)
---

# Estudo: o Craftorio e as fábricas de software agênticas

Quanto a arquitetura do Craftorio segue o que Dex Horthy, Lauren Tan e o mercado de 2026 dizem sobre fábricas de software feitas com agentes. Estudo só de leitura, de 2026-11-26, sobre o `main` local (`docs/`, `packages/engine`, `workflows/`, `.craftorio/workflows/`).

O relatório completo, em português, é um artifact privado do dono ("Craftorio e as fábricas agênticas"). A pesquisa por trás dele, com cada fonte e o grau de confiança, está em [notes.md](notes.md), em inglês.

## Resumo

- **O "12 Factory App" não é um documento escrito.** É a palestra de Dex Horthy com 12 práticas para uma fábrica de software, "A software factory needs pressure in both directions" (AI Engineer CODE 2026, 12/11/2026), lançada junto com o manifesto No AI Slop. A lista de 12 vem da transcrição e da imprensa; não há página oficial.
- **O Craftorio está bem alinhado:** motor determinístico, verificação forte (testes de aceitação antes do código, checks de máquina, evidência, verificação das afirmações), specs e planos aprovados por uma pessoa, e contexto controlado por handoffs.
- **As lacunas principais são as que Horthy e Tan mais enfatizam:** transformar erros repetidos em checks automáticos, evals que medem a qualidade quando muda um modelo ou uma skill, e um plano revisável por issue, proporcional ao risco.
- **Em alguns pontos o Craftorio vai além:** o Night watch com permissões e desfazer, o Oracle com uma allowlist que nunca responde um gate, testes de aceitação travados contra reward hacking, observabilidade por turno.

## Placar

| Fonte | Autor, data | Craftorio |
|---|---|---|
| 12 práticas da fábrica | Dex Horthy, 12/11/2026 | 5 segue, 7 parcial |
| Advanced Context Engineering (RPI, depois QRSPI) | Dex Horthy, ago/2025, atualizado em 2026 | 5 segue, 4 parcial |
| Trust before parallelism | Lauren Tan, set a nov/2026 | 7 segue, 3 parcial, 2 não |
| Manifesto No AI Slop (as resoluções que se aplicam) | Palestrantes da AIE CODE, 12/11/2026 | 3 segue, 2 parcial, 1 não |
| 12-Factor Agents (já comparado) | Dex Horthy, abr/2025 | 11 segue, 2 parcial |

## Lacunas que valem fechar

Em ordem de valor: quanto cada uma melhora o que é entregue contra o esforço.

1. **Erro repetido vira check automático** (Tan 5, Horthy 6, manifesto 12). Juntar os achados de `code_review`, `rule_check` e `verify_change` entre runs. Quando o mesmo tipo aparece N vezes, o retrospective propõe uma regra de lint, um teste ou um check de máquina, não só texto de skill, com o diff pronto para o dono aceitar.
2. **Evals do próprio fluxo** (Horthy 8 e 12). Um conjunto fixo de issues de referência, rodadas em simulação numa cópia, sempre que mudar o modelo, o esforço, uma skill ou um workflow. Elas comparam runs verdes, custo, rodadas de review e retrabalho. A falha de um run real vira um caso novo.
3. **Plano por issue, proporcional ao risco** (ACE 2 e 6, Horthy 3). Para issue de complexidade alta, ou que toca os arquivos quentes do mapa de conflitos, um step `plan` curto depois do `warm_up`: a abordagem, as interfaces e os arquivos. Um gate opcional (ou uma revisão do Oracle) vem antes do `develop`.
4. **Revisão humana por amostragem, conforme o risco** (Tan 11 e 12, manifesto 9). Uma política por projeto: revisar sempre o que é de alto impacto ou irreversível, e mostrar X% dos runs auto-mergeados para revisão depois do merge. O que a revisão achar alimenta a lacuna 1.
5. **Contexto como fração da janela** (ACE 4). Trocar o `max_context` fixo por um alvo relativo à janela do modelo (compactar a 50%, por exemplo) e mostrar a fração no chat do run.
6. **Métricas de resultado e de atenção humana** (Horthy 11, manifesto 10). Ao lado do chip 24/7: taxa de revert, retrabalho depois do merge e minutos humanos em gates por mudança entregue.
7. **Paralelismo ligado à confiança** (Tan 1). Os slots de runs paralelos do projeto sobem ou descem com o histórico recente. Vale menos enquanto a lacuna 6 não existir para alimentá-lo.

## Issues candidatas

Nenhuma issue foi aberta. Onde cada lacuna entraria:

| Lacuna | Épico | Por quê |
|---|---|---|
| 1 · Erro repetido vira check | craftorio#48 (Better agents) | É sobre os checks dos agentes (ESLint, types). |
| 2 · Evals do fluxo | craftorio#13 (AI-SDLC fixes), ou um épico novo | Mede o fluxo inteiro, não um agente. |
| 3 · Plano por issue | craftorio#13 | Muda o workflow de desenvolvimento. |
| 4 · Revisão por amostragem | craftorio#13 | Uma política de gates do SDLC. |
| 5 · Contexto como fração | craftorio#48 | Uma configuração pequena, por agente. |
| 6 e 7 · Métricas e paralelismo | a decidir | Dependem de 1 e 2. |
