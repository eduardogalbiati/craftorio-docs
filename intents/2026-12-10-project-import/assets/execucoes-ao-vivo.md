# As execuções ao vivo, o pull request e o que voltou

**Onde moram.** Um ícone no pé da barra fina, logo acima do Oráculo. Some quando nada roda, nada espera e nada falhou.
| Lugar | A favor | Contra |
|---|---|---|
| Pé da barra fina (o escolhido) | existe em toda tela; fica junto de quem avisa; some sem mexer em nada | em 40 px só cabem o estado mais grave e um número |
| Faixa no alto de cada tela | o título e a etapa são lidos sem clicar | gasta 32 px de toda tela, sempre; disputa com o título e a ação principal |
| Pé do menu da área (o de hoje) | cabe a lista inteira | a Home e os Terminais não têm menu; empurra os itens; é o que o dono não gosta |

**Por que este:** é o único lugar que está em todas as telas e pode sumir. O que a lista de hoje mostra passa para o painel.
**Três estados**, aparece o mais grave, e a forma muda com a cor: anel que gira devagar (roda), balão amarelo (algo espera você), triângulo vermelho (algo falhou). O número conta o que está vivo.
**O painel** abre por cima e não redesenha a tela de baixo: o texto, a rolagem e o cursor ficam (a captura `42c` confere). Ordem: esperando você (as falhas primeiro), rodando, terminou há pouco; cada linha diz o projeto. Um clique na linha vai à execução; no selo, ao pull request; "Parar" pede confirmação.
**Resposta curta no painel: vale** para sim ou não e para até três opções curtas, com a recomendada marcada. Não vale quando é preciso ler antes (o banco que não parece de teste): aí a linha oferece "Ver e responder".
**A ordem das três falas:** o modal; com "Rodar agora", a bolinha vai do botão ao pé da barra e o ícone aparece com "1"; só depois o balão "eu fico aqui". Com "Deixar para depois", só o balão.

**O selo do pull request** (hoje `RunBadges.prBadgeHtml`) voltou no painel, em Execuções, no Backlog, no Roadmap, na Home, na execução e em Pull requests. A ponta do desenho diz o estado: nó (aberto), olho (esperando aprovação), arco que gira (checks rodando), xis (checks falharam), triângulo (conflito); o merge tem o desenho dele; o fechado é riscado. A palavra aparece ao passar o mouse. "Rascunho" e "pronto para merge", de hoje, continuam. No GitLab: "merge request" e "!12". Hoje o selo abre o navegador; no desenho leva à tela Pull requests.

**O que o protótipo tinha perdido das execuções de hoje** (voltou, salvo o último item):
- o estado em pílula (Rodando, Esperando você, Falhou, Sucesso, Parado) e as estações, com a etapa atual;
- a duração, o custo e as bolinhas das etapas em cada linha; os números do alto; os filtros e a busca; a issue e o workflow;
- as abas da execução (Resumo, Artefatos, Sessões, Eventos, Chat, 3D), "Mostrar o log", "Retomar da etapa…" na falha, "Parar";
- "O que precisa de você" na Home, com um botão por linha;
- não desenhei, e ficam como hoje: a fila e as vagas, as tentativas anteriores, "Quando terminar…", o Supervisor, os terminais da execução, "Mantendo acordado".

**As telas de hoje que só mudam de lugar** (ganham no alto a nota do painel; o resto é o que têm hoje):
- **Segurança:** as ferramentas na máquina e "Executar todas"; os números por severidade (Crítica, Alta, Média, Baixa, cada uma com a sua cor), novos e corrigidos; os filtros por severidade, estado e ferramenta; cada achado com CVSS, CVE, versão corrigida e "Criar issue e priorizar"; os pacotes e "Aceitar o risco".
- **Qualidade:** o relatório e "Atualizar"; os três maiores riscos e a Danger Zone; os filtros (Alta, Média, Baixa; novos, mantidos); cada achado com o score de 0 a 100 na cor da severidade, "Ler mais" e "Criar issue"; "Números do git".
- **Mapa do código:** a Cidade (colorir por, busca, "Testes") e o Mapa de conflitos. **Relatórios** não tinha lugar no menu novo: entrou em Entender.
- **Testes** e **Atividade** não existem hoje: são do painel novo. Skills entrou em Automação; "Regras e limites" saiu (é Configurações › Execução e Orçamento).
