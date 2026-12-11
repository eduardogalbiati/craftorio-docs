# As notas das caixas de "O que importa"
**A escala: cinco letras, de A a E, cada uma com a sua palavra e uma régua de cinco traços.**

| Nota | Palavra | Quer dizer |
|---|---|---|
| A | Em ordem | nada a fazer |
| B | Pequenos ajustes | para uma hora calma |
| C | Pede atenção | entra no Roadmap |
| D | Pede prioridade | sobe no Roadmap |
| E | Comece por aqui | antes de qualquer outra coisa |

Por que esta e não outra:
- De 0 a 10 lembra boletim, e a diferença entre 6 e 7 não quer dizer nada. Cinco degraus: cada um muda o que se faz.
- A palavra diz o quanto aquilo pede, não o quanto o time vale. Não existe F, nem vermelho, nem média geral do projeto.
- A régua mostra, sem legenda, os cinco degraus e o lado melhor. A letra não tem cor; a pior caixa vem primeiro.

**De onde sai cada nota** (regra fixa, igual para todo projeto; o "?" da caixa diz em uma linha, com o que faria subir):
- **Segurança**: a pior coisa aberta decide, não a contagem. A nada aberto; B só pontos leves; C uma falha conhecida
  com correção pronta; D uma coisa grave (senha no código, falha grave ao alcance); E duas graves ou mais.
- **Testes**, em dois tempos. De ler o código (marcada "parcial"): quantas das partes sensíveis têm teste. A todas; B uma
  com poucos; C uma quase sem; D a maioria sem; E nenhum teste. Depois de uma sonda fica inteira: desce um degrau se
  há testes falhando hoje ou se a quebra de propósito passou sem ninguém notar.
- **Sonda**: o caminho de uma entrega. A tudo funcionou na primeira tentativa; B funcionou, mas lento ou só na segunda;
  C uma verificação do projeto já falha hoje; D uma etapa não funciona; E não instala ou não constrói.
- **Qualidade**: de cada 100 arquivos, quantos têm algo que atrapalha mudar (repetição grande, arquivo enorme, função
  emaranhada). A menos de 1; B até 3; C até 6; D até 12; E mais.
- **Atividade**: em quanto tempo fecha a metade dos pull requests. A um dia; B dois; C uma semana; D um mês; E mais.
  Um parado há mais que o dobro desce um degrau. Do time inteiro, nunca por pessoa.

**"Ainda não sei"** aparece no lugar da letra, com a régua vazia e, na linha, o que falta. Vai para o fim da fila e não
conta como ruim. Casos: Sonda antes da primeira; Atividade com menos de 5 pull requests em 30 dias; Testes quando não
consigo ligar os testes ao código. A nota de uma sonda antiga fica até a nova voltar.

**Num projeto muito diferente do nosso**
- Uma pessoa só, sem pull requests: Atividade fica em "Ainda não sei" ("Você trabalha direto na `main`"), para sempre e sem peso.
- Sem partes sensíveis marcadas: Testes usa as partes do Mapa do código. Sem nenhum teste: Testes é E (é fato, não falta de dado).
- Sem etapa de construir, ou sem remoto: a Sonda pula a etapa e diz que pulou; etapa pulada não tira nota.
- Outra linguagem: Segurança e Qualidade só dão nota onde há leitor para ela; fora disso, "Ainda não sei", com o porquê.
  Repositório enorme: as regras vão por proporção ou pelo pior caso, não por contagem; o tamanho não piora a nota.
