# Um balão só

**A regra.** O Oráculo fala num lugar por vez, no app inteiro: no bloco da tela (onde a tela tem a fala dele) ou num
balão ao lado do rosto, na barra fina. Nunca nos dois, nunca dois balões.

1. Um balão novo toma o lugar do anterior. O anterior não some: se era um aviso, fica em Avisos, com o ponto no sino.
2. Ele espera enquanto a pessoa lê ou escreve para ele: com a conversa da barra aberta, ou numa tela onde ele já fala
   ("Tudo certo?", "O que importa", a oferta e o relatório da Sonda). O ponto no sino aparece na hora; o balão, quando ela sair.
3. Se a novidade é da tela em que a pessoa está, a tela muda e não há balão.
4. Onde ele já fala na tela, clicar no rosto da barra leva à conversa da tela, em vez de abrir outra.
5. A lista de Avisos e a conversa da barra ocupam o lugar do balão. Abrir uma fecha o que estiver ali.
6. Depois de esperar, só o aviso mais recente vira balão. Os outros ficam em Avisos.
7. Depois de "Ativar projeto", três coisas querem falar, e falam nesta ordem: o modal da sonda (o rosto dele, grande); ao
   fechar com "Rodar agora", a bolinha que vai do botão ao pé da barra, onde o ícone das execuções aparece com "1"; só
   depois, o balão "eu fico aqui". Com "Deixar para depois", só o balão. O painel das execuções também ocupa o lugar do balão.

**As sobreposições que achei na história** (v9) e o que mudou:
- "Eu fico aqui" e, por cima, "Terminei de ler o loja-web" (a do dono): eram dois estados soltos. Agora é um lugar só; o segundo toma o lugar do primeiro.
- A análise terminava com a pessoa parada em "O que importa": a tela já mostrava o resultado e o aviso vinha por cima. Agora a tela muda, sem balão.
- O aviso chegava com a conversa da barra aberta: balão sobre balão. Agora espera a conversa fechar.
- A lista de Avisos aberta e o balão do aviso, um sobre o outro, dizendo a mesma coisa. Agora a lista fecha o balão.
- O rosto da barra abria a conversa em telas onde ele já falava: dois balões dele na mesma tela. Agora leva à conversa da tela.
- O nome do ícone ("Oráculo", "Avisos", "Terminais") aparecia por cima do balão ao passar o mouse. Agora não aparece enquanto ele fala.
- O seletor de projeto, aberto, cobria o rosto dele na tela. Agora tem a largura do menu.

`tools/shots-menu-v10.js` conta os balões em cada foto, nas 60 telas com um aviso aberto e na história clicada: nunca mais de um.
