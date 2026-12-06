---
item: 2026-12-03-craftorio-docs
issue: "eduardogalbiati/craftorio#302"
doc_stage: build
status: building
author: Claude (sessão do Code)
approver: Eduardo Galbiati (product owner)
date: 2026-12-06
source: plan.md (English)
---

# Plan: um repositório de documentação do SDLC

O intent ([intent.pt-BR.md](intent.pt-BR.md)) foi direto para a construção em 2026-12-03, sem spec nem plano. Este plano foi escrito depois, em 2026-12-06, para que o passo `sdlc-record` das runs tenha uma tabela de andamento onde registrar: antes dele, os registros da #303 e da #304 terminavam com "No plan for 2026-12-03-craftorio-docs". Cada passo abaixo é uma issue: as fases do épico [#302](https://github.com/eduardogalbiati/craftorio/issues/302) e as issues relacionadas que o intent lista.

## Ordem do trabalho

1. **Fase 1, a tela Documents e o write-doc no repositório de documentos** (#259): feita numa sessão do Code em 2026-12-03.
2. **As runs registram e enviam lá** (#290, #299): o passo `sdlc-record` escreve no repositório de documentos do projeto, e uma configuração do projeto deixa o app enviar.
3. **Fase 4 e o local dos documentos** (#305, #308): `docs/work` e o portal antigo saem do repositório do produto; o local fica em `.craftorio/project.yaml`.
4. **Fase 2b, as runs leem lá** (#303): as runs de feature, fix e issue e o `sdlc-test` leem e registram no repositório de documentos.
5. **Fase 3, releases, documentos só locais e a escolha do wizard** (#304). O follow-up, um repositório de documentos novo criado pelo Craftorio quando o lockdown estiver definido, é a #310.

A #301 (sessões de fora escrevem documentos pelo canal de controle) ficou listada aqui até 2026-12-06, quando o dono a tirou desta iniciativa: ela não faz parte do épico #302 e segue sozinha.

## Progress

| Passo | Status | Run | Commit / PR | Issue |
|---|---|---|---|---|
| 1. Tela Documents e write-doc aqui (fase 1) | feito | sessão do Code | a60adf7c | #259 |
| 2. As runs registram aqui, configuração de push | feito | 20261205-111450-76c68eec | 8ca71b7e | #290 |
| 3. sdlc-record: doc_stage aqui, fim limpo no lint | feito | 20261205-142515-3a789c83 | 94df2b01 | #299 |
| 4. docs/work e o portal antigo removidos (fase 4) | feito | 20261205-183122-90b0b607 | 8f61b65b | #305 |
| 5. O local dos documentos no project.yaml | feito | 20261205-183122-90b0b607 | 8f61b65b | #308 |
| 6. As runs e o sdlc-test leem aqui (fase 2b) | feito | 20261206-013901-7703dde8 | 222a641a | #303 |
| 7. sdlc-release, documentos só locais, escolha do wizard (fase 3) | feito | 20261206-030337-90c2b329 | 92fa9791 | #304 |

Os passos 6 e 7 saíram na v1.9.0.
