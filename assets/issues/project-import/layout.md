# Layout: de onde vem cada distância

Vale para os dois mockups e para o componente da pergunta. Apoia-se nas skills do Craftorio (`design-system`,
`ui-conventions`, `mockup-design`) e não diz outra coisa: escolhe, dentro do que elas permitem, poucos degraus e diz onde
cada um se usa; o que falta nelas está em `para-as-skills.md`. A fonte é uma só, `src/layout.css` (com `src/pergunta.js` e
`src/oraculo.js`); `tools/mede-layout.js` mede as telas contra este arquivo, com a Segoe UI. Tolerância: 0,5 px.

## 1. A escala: base de 4 px, sete degraus
Todo espaço interno, margem e vão é um degrau. O espaço interno conta da borda para dentro (16 = 15 + 1 de borda).

| Degrau | Onde |
|---|---|
| 4 | um título e o seu texto, dentro de um cartão ou de uma linha; um rótulo e o seu valor |
| 8 | coisas pequenas vizinhas: ícone e rótulo de um botão, um balão e a resposta, as pílulas; o título da tela e a linha dele |
| 12 | entre cartões da mesma lista; do ícone ao texto; os lados de um balão |
| 16 | o espaço interno de um cartão, nos quatro lados |
| 24 | entre blocos: o título e as opções, as opções e o botão principal, um grupo e o seguinte (16 na tela estreita, menos o botão) |
| 32 | entre a coluna das opções e a do Oráculo; as margens de uma página |
| 48 | o respiro do alto de uma página solta; a altura da faixa do alto e do botão principal |

Os controles têm altura, não espaço em cima e embaixo: 24, 32 (botão, campo, item de menu), 40 (linha de lista) e 48. Margem negativa, só no botão quieto: a área de toque sobra um degrau para fora, e o texto alinha.

## 2. O ritmo do texto: tamanho e altura de linha em pares
11/16 (título de seção, em maiúsculas) · 12/16 (nota, rótulo, fim de linha) · 13/20 (corpo, balão) · 16/24 (título de cartão,
frase, botão principal) · 20/28 (a fala grande do Oráculo; a pergunta na tela estreita) · 28/36 (a pergunta, o título).
Pesos 400 e 600. Toda linha é múltiplo de 4, então toda caixa também. Um trecho de `código` dentro de uma frase tem a linha
em 1: a fonte de largura fixa não pode engordar a linha (era o que fazia cartões de 80 e de 81 na mesma lista).

## 3. As colunas
A pergunta fica presa no alto, sempre no mesmo lugar; as duas colunas (624 + 32 + 320 = 976) ficam no meio da largura.

| Janela | Opções | Oráculo | Primeira opção |
|---|---|---|---|
| 1366, importação | de 195 a 819 | de 851 a 1171, ao lado | a 203 do alto |
| 1024, importação | de 200 a 824 | acima das opções: rosto em 200, balão de 240 a 824 | a 259 do alto |
| 1366, app (barra de 48 e menu de 208) | de 323 a 947 | de 979 a 1299, ao lado | a 203 do alto |
| 1024, app (menu de 192) | de 320 a 944 | acima das opções | a 259 do alto |

O título fica numa faixa de altura fixa (96; 56 na estreita) e encosta embaixo dela, a 24 das opções: cabe a linha de antes
ou a de depois, e a primeira opção não muda de lugar de uma pergunta para a outra. Com menos de 980 px para as duas
colunas, o Oráculo sobe para cima das opções, num bloco de 96 de altura.

## 4. O ícone
- Vem do kit: desenho de 16, traço de 1,5. Num cartão de opção é desenhado a 20 (traço de 1,9), para pesar como o título de 16.
- Vive numa caixa da altura da linha do texto ao lado (24 no cartão, 24 × 24), a 12 do texto, encostada no espaço interno.
- Centro óptico: o centro do ícone fica a meio caminho entre o centro das minúsculas e o das maiúsculas da primeira linha,
  ou seja, (1cap + 1ex) / 4 acima da linha de base. Centrar pela caixa da linha deixa o ícone alto (1,7 px na Segoe UI a 16).
- Sempre na primeira linha do título, nunca centrado na altura do cartão: quando o cartão cresce, o ícone fica com o título.
- A borda esquerda do texto é a mesma no título, na descrição e em tudo o que o cartão abrir.
- Numa lista, ou todos os cartões têm ícone (ou bola, ou caixa), ou nenhum tem. O ícone sozinho num botão fica no centro dele.

## 5. O fim da linha de um cartão
“Recomendado” (ou “Foi o que li”), o nome usual e “Como funciona”, nesta ordem, em 12/16, a 12 um do outro: na linha de
base do título, com a borda direita no espaço interno do cartão, igual em todos os cartões da lista.

## 6. A altura dos cartões
Cartões iguais têm a mesma altura em todas as telas: 80 com título e uma linha (16 + 24 + 4 + 20 + 16), 56 só com título.
Um cartão só cresce quando abre alguma coisa (“Como funciona”, um aviso, um campo), e cresce para baixo.

## 7. Os balões
- Espaço interno: 8 em cima e embaixo, 12 dos lados; texto em 13/20, três linhas no máximo. Entre um balão e o seguinte: 8.
- O rabicho é um quadrado de 8 girado, com o centro em cima da borda do balão e no eixo do centro do rosto.
- Largo: rosto de 64 no centro da coluna, balão a 12 dele; o balão e o campo vão de uma borda à outra da coluna.
- Estreito: rosto de 28 à esquerda, a 12 do balão, com o centro na primeira linha da fala.
- O que a pessoa disse e o que ela pode clicar encostam na borda direita da coluna.

## 8. O botão principal
Altura de 48, texto em 16/24, 24 de cada lado; um por tela. A borda esquerda dele é a dos cartões, e ele fica a 24 do que
vem antes, seja o que for. Ao lado, a 24, só ações quietas (texto), na mesma linha de base.

## 9. O que é centrado e o que não é
- Texto: sempre à esquerda (quem desce a coluna acha cada linha no mesmo lugar). A coluna, ou o par: no meio da largura.
- Uma tela de uma coisa só (escolher o projeto, o nome, a leitura): no meio da altura, porque não há outra tela a comparar.
- Uma pergunta: presa no alto, porque se passa de uma para a outra e nada deve pular.
- Centrados: o rosto do Oráculo sobre o balão (é para ele que o rabicho aponta) e o ícone sozinho num botão.

## 10. Correções ópticas (as únicas)
O ícone no centro óptico da linha, e não no geométrico; o ícone de opção a 20 px, para o traço pesar como o texto ao
lado; o `código` dentro da frase a 0,88 do tamanho, para a altura das letras bater com a do texto.
