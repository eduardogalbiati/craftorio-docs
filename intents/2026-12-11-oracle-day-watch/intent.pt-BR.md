---
item: 2026-12-11-oracle-day-watch
doc_stage: intent
status: draft
translation_of: intent.md
date: 2026-12-11
---

# Intenção: o Oráculo de vigia durante o dia

## Problema

Um roadmap roda por horas, e alguém precisa ficar por perto. Uma run para numa pergunta de resposta óbvia, um pull request verde fica parado porque a base andou, a main fica vermelha e ninguém sabe até outra run esbarrar, o motor para e nada o liga de novo. Cada caso leva minutos para resolver, e horas quando ninguém está olhando.

A Vigília noturna já faz parte disso, só à noite e com permissões próprias. De dia, a vigia é a pessoa.

Visto numa manhã deste projeto (11/12/2026), cada um resolvido à mão:

- uma run parou porque o desenho "não estava lá", e estava;
- um pull request verde conflitou com o que tinha entrado dez minutos antes;
- três falhas na main que nenhuma run tinha causado, encontradas pelo pull request seguinte;
- uma vaga livre que nenhum item pegou, por um motivo que só o log dizia;
- um motor que não voltou depois de reiniciar.

## Resultado proposto

- **O Oráculo acompanha as runs, os pull requests e a main, de dia e de noite**, e resolve sozinho o que tem permissão para resolver.
- **A pessoa decide o que ele pode fazer**, em palavras simples: responder uma pergunta que tem recomendação, tentar uma etapa de novo, atualizar uma branch, abrir o conserto de uma main vermelha. O padrão é o lado cuidadoso.
- **Ele só chama a pessoa para o que é dela**: uma mensagem com o que aconteceu, por que importa, a resposta que ele daria e o que segue andando enquanto isso.
- **Tudo o que ele fez fica num lugar só**, com o jeito de desfazer.
- **O que ele não consegue ver é dito**: um motor que não responde é avisado por alguém de fora dele.

## Quem é afetado

- **A pessoa**: deixa de vigiar e recebe menos perguntas, e melhores.
- **O Oráculo**: as regras da Vigília noturna viram as regras da vigia, com o horário como escolha.
- **O motor**: as perguntas, o monitor de pull request, a checagem da branch principal, o reinício.

## Restrições

- Nunca faz merge do que não está verde, nunca publica versão, nunca muda uma permissão e nunca responde pergunta sobre segurança, dinheiro ou exclusão.
- Cada permissão é dada pela pessoa, uma a uma, e pode ser tirada a qualquer momento.
- Gasta pouco: lê o que o motor já sabe e só chama um modelo para julgar.
- Sem IA conectada, a vigia ainda diz o que parou.

## Perguntas em aberto

1. Quais permissões já vêm ligadas, se é que alguma?
2. Como ele avisa a pessoa longe do computador?
3. A Vigília noturna vira um horário desta, ou continua separada?
