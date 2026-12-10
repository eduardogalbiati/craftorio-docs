#!/usr/bin/env node
// Os casos de uso da importação (casos.json), para máquinas. Node, sem dependência.
//   node casos.js conferir [--regras regras.json] [--testes ~/projetos-teste/esperado.json]
//   node casos.js novo --sozinho --testa=local --publica=decidir --junta=nao [--gitlab --sem-testes --teste=staging ...]
//   node casos.js novo '{"respostas":{"time":"time","ambiente":"branch"},"novos":{"teste":"staging"}}'
//   node casos.js roteiro UC-07
//   node casos.js perto UC-07            (os repositórios de teste mais parecidos com o caso)
//   node casos.js escrever               (reescreve ../use-cases.md e ../use-cases.pt-BR.md a partir do casos.json)
// A conferência sai com 1 só quando o catálogo está errado (repetidos, opção sem caso, caso sem prova, passo
// desconhecido, um "nunca" violado). Enquanto regras.json tem as perguntas antigas (v1), o que difere das regras
// é dito, com o porquê, e não faz falhar; quando regras.json tiver as quatro perguntas, uma diferença faz falhar.
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');

const AQUI = __dirname;
const C = JSON.parse(fs.readFileSync(path.join(AQUI, 'casos.json'), 'utf8'));
// um caso retirado ("retirado": "<data>: por quê") sai das conferências e dos documentos, mas o número dele nunca volta
const TODOS = C.casos;
C.casos = TODOS.filter((c) => !c.retirado);
const args = process.argv.slice(2);
const opt = (nome, padrao) => { const i = args.indexOf(nome); return i >= 0 ? args[i + 1] : padrao; };
const lerJson = (p) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; } };
const REGRAS = lerJson(opt('--regras', path.join(AQUI, 'regras.json')));
const ESPERADO = lerJson(opt('--testes', path.join(os.homedir(), 'projetos-teste', 'esperado.json')));

const Q = Object.fromEntries(C.perguntas.map((q) => [q.id, q]));
const PERG = ['time', 'ambiente', 'publica', 'juntar'];
const PREENCH = Object.fromEntries(C.preenchidos.map((p) => [p.id, p]));
const porId = Object.fromEntries(C.casos.map((c) => [c.id, c]));
const num = (id) => Number(String(id).replace(/\D/g, ''));
const proximoNumero = () => `UC-${String(Math.max(...TODOS.map((c) => num(c.id))) + 1).padStart(2, '0')}`;

// ---------- textos ----------
function preencher(s, d) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (d[k] != null ? d[k] : m)); }
function dadosDe(c) { return { plataforma: c.novos.plataforma, prox: '1.4.0', teste: c.novos.teste || c.preenchido.teste || 'develop', main: c.novos.main }; }
function passo(tok, c, lang, curto = false) {
  const [k, arg] = tok.split(/:(.*)/s);
  const p = C.passos[k]; if (!p) return null;
  const [de, para] = (arg || '').split('>');
  const t = curto ? p.c[lang] : p[lang];
  return preencher(t, { ...dadosDe(c), b: arg, de, para });
}
const caminhoTexto = (c, qual, lang, curto = false) => c.caminhos[qual].map((t) => passo(t, c, lang, curto)).join(curto ? ' › ' : '; ');
function opcao(qid, v, c, lang) {
  if (v == null) return Q[qid].vazia[lang];
  const o = Q[qid].opcoes.find((x) => x.id === v);
  return o ? preencher(o[lang], dadosDe(c)) : `?${v}`;
}
function preenchidoTexto(id, v, c, lang) {
  const p = PREENCH[id]; if (!p || v == null) return null;
  return preencher((p.valores[v] || { [lang]: v })[lang], dadosDe(c));
}

// ---------- as regras de regras.json (o mesmo motor de ~/import-mockup/src/motor.js) ----------
const lista = (v) => (Array.isArray(v) ? v : [v]);
const vale = (se, fatos, resp) => Object.entries(se || {}).every(([k, v]) => lista(v).includes(k[0] === '@' ? resp[k.slice(1)] : fatos[k]));
function avaliar(R, fatos) {
  const resp = {}; const out = {};
  for (const q of R.perguntas) {
    const regra = q.regras.find((r) => vale(r.se, fatos, resp));
    out[q.id] = { aparece: vale(q.aparece, fatos, resp), valor: regra.recomenda };
    resp[q.id] = regra.recomenda;
  }
  return out;
}
const regrasNovas = () => !!(REGRAS && REGRAS.perguntas.some((q) => q.id === 'ambiente'));

// o que a v1 dá, traduzido para as quatro perguntas
function v1Traduzido(c) {
  const a = avaliar(REGRAS, c.fatos); const T = C.traducaoV1;
  const como = a.como.valor; const fork = como === 'fork';
  const comDev = ['sozinho-develop', 'time-develop'].includes(como);
  const amb = fork ? null : a.main.valor === 'teste' ? 'branch' : a.main.valor === 'clientes' && !comDev ? 'direto' : 'local';
  // a 3 que a pessoa vê depende da 2 que ela deu: traduz pela 2 do caso (a v1 não sabe do ambiente de teste)
  const comAmb = Q.publica.comAmbiente.includes(c.respostas.ambiente !== undefined ? c.respostas.ambiente : amb);
  return {
    respostas: { time: T.time[como], ambiente: amb, publica: fork ? null : comAmb ? T.publicaComAmbiente[a.quando.valor] : a.quando.valor, juntar: fork ? null : T.juntar[a.decide.valor] },
    preenchido: { ordem: a.ordem.valor, cuidado: a.cuidado.valor, rc: a.rc.valor, publicador: a.publicador.valor, envio: undefined },
    bruto: { como, main: a.main.valor, quando: a.quando.valor, decide: a.decide.valor },
  };
}
function contexto(c) { return { ...c.fatos, ...c.novos, testeDefinido: !!c.novos.teste && c.novos.teste !== c.novos.main }; }
function explica(campo, espera, v1, c) {
  const ctx = contexto(c);
  return C.explicacoes.find((e) => e.campo === campo && (!('espera' in e) || e.espera === espera) && (!('v1' in e) || e.v1 === v1) && vale(e.se, ctx, {}));
}
function diferencasV1(c) {
  const v = v1Traduzido(c); const out = [];
  for (const k of PERG) {
    if ((c.naoRecomendado || []).includes(k)) continue;
    const esp = c.respostas[k]; const got = v.respostas[k];
    if (esp !== got) out.push({ campo: k, espera: esp, v1: got });
  }
  for (const k of ['ordem', 'cuidado', 'rc', 'publicador']) if (c.preenchido[k] !== v.preenchido[k]) out.push({ campo: k, espera: c.preenchido[k], v1: v.preenchido[k] });
  if (c.novos.plataforma !== 'nenhuma' && c.respostas.time === 'sozinho') out.push({ campo: 'envio', espera: c.preenchido.envio, v1: undefined });
  return out.map((d) => ({ ...d, porque: explica(d.campo, d.espera, d.v1, c) }));
}


// um repositório de teste contra um caso: os fatos que diferem (a pasta não conta quando o caso escolhe o repositório e o
// teste é importado como pasta com remoto), a plataforma, e o que o caso tem de novo que nenhum repositório de teste tem
const NOVOS_SEM_REPO = ['testeAmbiente', 'previa', 'tresRamos', 'divergiu', 'revisor', 'forkProibido', 'pacotes', 'versoesVivas', 'suiteVermelha', 'regrasIA', 'configurado', 'releaseBranches'];
const REPO_TEM = { suiteVermelha: /suite-vermelha/, regrasIA: /agents|claude|copilot|cursor|gemini|windsurf|kiro|aider|ordens/, configurado: /configurado/, releaseBranches: /gitflow|git-flow/ };
function difRepo(c, nome) {
  const e = ESPERADO.casos[nome];
  const d = Object.keys(c.fatos).filter((k) => e.fatos[k] !== c.fatos[k] && !(k === 'pasta' && c.fatos.pasta === 'nao' && e.fatos.pasta === 'com-remoto')).map((k) => `${k} ${e.fatos[k]}≠${c.fatos[k]}`);
  const plat = e.dados.plataforma === 'computador' ? 'nenhuma' : e.dados.plataforma;
  if (plat !== c.novos.plataforma) d.push(`plataforma ${plat}≠${c.novos.plataforma}`);
  for (const k of NOVOS_SEM_REPO) if (c.novos[k] && !(REPO_TEM[k] && REPO_TEM[k].test(nome)) && !(k === 'testeAmbiente' && c.novos.teste === c.novos.main && e.fatos.publica === 'teste')) d.push(`sem ${k}`);
  if (c.novos.teste && c.novos.teste !== 'develop' && c.novos.teste !== c.novos.main) d.push(`sem a branch ${c.novos.teste}`);
  return d;
}

// ---------- o que distingue um caso, além das respostas ----------
const SITUACAO = ['plataforma', 'remoto', 'pasta', 'podeEnviar', 'historico', 'pessoas', 'entrada', 'testes', 'teste', 'testeAmbiente', 'previa', 'releaseBranches', 'tresRamos', 'divergiu', 'revisor', 'forkProibido', 'regrasIA', 'configurado', 'suiteVermelha', 'pacotes', 'versoesVivas', 'rc'];
function situacao(c) {
  const f = c.fatos; const n = c.novos;
  return { plataforma: n.plataforma, remoto: f.remoto, pasta: f.pasta, podeEnviar: f.podeEnviar, historico: f.historico, pessoas: f.pessoas, entrada: f.entrada, testes: f.testes === 'nenhum' ? 'nenhum' : f.testes === 'poucos' ? 'poucos' : 'tem', teste: !n.teste ? 'nao' : n.teste === n.main ? 'na-main' : 'propria', testeAmbiente: n.testeAmbiente, previa: n.previa, releaseBranches: n.releaseBranches, tresRamos: n.tresRamos, divergiu: n.divergiu, revisor: n.revisor, forkProibido: n.forkProibido, regrasIA: n.regrasIA, configurado: n.configurado, suiteVermelha: n.suiteVermelha, pacotes: n.pacotes, versoesVivas: n.versoesVivas, rc: f.rc };
}
const chave = (c) => JSON.stringify({ r: PERG.map((k) => c.respostas[k]), c: c.caminhos });

// ---------- conferir ----------
function conferir(saida = console.log) {
  let erros = 0; const L = (s = '') => saida(s); const achados = [];
  L(`# Conferência dos casos (${C.casos.length} casos, casos.json v${C.versao})`);

  // 1. as regras
  L('');
  if (!REGRAS) { L('## 1. As regras: regras.json não foi achado (use --regras).'); erros += 1; }
  else if (regrasNovas()) {
    L(`## 1. As regras (regras.json v${REGRAS.versao}, com as quatro perguntas)`);
    let dif = 0;
    for (const c of C.casos) {
      const a = avaliar(REGRAS, { ...c.fatos, ...c.novos });
      for (const k of [...PERG, ...Object.keys(PREENCH)]) {
        if (!a[k] || (c.naoRecomendado || []).includes(k)) continue;
        const esp = PERG.includes(k) ? c.respostas[k] : c.preenchido[k];
        const got = a[k].aparece ? a[k].valor : PERG.includes(k) ? null : a[k].valor;
        if (esp !== got) { dif += 1; L(`- ${c.id} ${k}: o caso espera ${esp}, as regras dão ${got}`); }
      }
    }
    if (dif) { erros += dif; achados.push(`${dif} diferenças entre os casos e as regras`); } else L('Todas as respostas e todos os preenchidos batem com as regras.');
  } else {
    L(`## 1. As regras (regras.json v${REGRAS.versao}: ainda as perguntas antigas)`);
    L('Cada caso é passado pelas regras de hoje, e a resposta é traduzida para as quatro perguntas (casos.json, `traducaoV1`). O que difere é dito com o porquê; não faz falhar.');
    const porMotivo = new Map(); const sem = [];
    let iguais = 0;
    for (const c of C.casos) {
      const d = diferencasV1(c).filter((x) => x.campo !== 'envio');
      if (!d.length) { iguais += 1; continue; }
      for (const x of d) {
        if (x.porque) { const k = x.porque.pt; if (!porMotivo.has(k)) porMotivo.set(k, []); porMotivo.get(k).push(`${c.id} (${x.campo}: v1 ${x.v1 ?? '—'}, caso ${x.espera ?? '—'})`); }
        else sem.push(`${c.id} ${x.campo}: o caso espera ${x.espera ?? 'não perguntada'}, a v1 dá ${x.v1 ?? 'nada'}`);
      }
    }
    const semEnvio = C.casos.filter((c) => c.respostas.time === 'sozinho' && c.novos.plataforma !== 'nenhuma').map((c) => c.id);
    L(`- Batem em tudo: ${iguais} de ${C.casos.length}.`);
    for (const [k, v] of porMotivo) L(`- ${k} ${v.join('; ')}.`);
    L(`- ${C.explicacoes.find((e) => e.campo === 'envio').pt} Casos que a mostram: ${semEnvio.join(', ')}.`);
    if (sem.length) { L('- **Sem explicação** (o catálogo e as regras discordam; decidir quem está certo):'); for (const s of sem) L(`  - ${s}`); achados.push(`${sem.length} diferenças sem explicação`); }
    else L('- Nenhuma diferença sem explicação.');
    achados.push(`${C.casos.length - iguais} casos diferem da v1, todos com o porquê`);
  }

  // 2. repetidos
  L(''); L('## 2. Repetidos (mesmas respostas e mesmos caminhos)');
  const grupos = new Map();
  for (const c of C.casos) { const k = chave(c); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(c); }
  let rep = 0;
  for (const g of grupos.values()) {
    if (g.length < 2) continue;
    const base = g.filter((c) => !c.variacaoDe);
    const ok = base.length === 1 && g.every((c) => c === base[0] || c.variacaoDe === base[0].id);
    if (ok) {
      for (const c of g) if (c !== base[0]) { const sa = situacao(base[0]); const sb = situacao(c); const dif = SITUACAO.filter((k) => sa[k] !== sb[k]).map((k) => `${k} ${sa[k]}→${sb[k]}`); L(`- ${c.id} é variação declarada de ${base[0].id}: difere em ${dif.join(', ') || 'nada lido (corrigir)'}`); if (!dif.length) rep += 1; }
    } else { rep += 1; L(`- **Repetidos**: ${g.map((c) => c.id).join(', ')}`); }
  }
  for (const c of C.casos) if (c.variacaoDe && (!porId[c.variacaoDe] || chave(porId[c.variacaoDe]) !== chave(c))) { rep += 1; L(`- **${c.id} diz ser variação de ${c.variacaoDe}, mas as respostas ou os caminhos diferem**`); }
  if (!rep) L('Nenhum repetido fora das variações declaradas.'); else { erros += rep; achados.push(`${rep} repetidos`); }

  L(''); L('## 2b. Mesmas respostas, caminhos diferentes (o que decide é um fato lido, não a resposta)');
  const porResp = new Map();
  for (const c of C.casos.filter((x) => !x.variacaoDe)) { const k = PERG.map((q) => c.respostas[q]).join('|'); if (!porResp.has(k)) porResp.set(k, []); porResp.get(k).push(c); }
  let amb = 0;
  for (const g of porResp.values()) {
    if (g.length < 2) continue; amb += 1;
    const sa = situacao(g[0]); const ks = SITUACAO.filter((k) => g.some((c) => String(situacao(c)[k]) !== String(sa[k])));
    L(`- ${g.map((c) => c.id).join(', ')} (${opcao('time', g[0].respostas.time, g[0], 'pt')} · ${opcao('ambiente', g[0].respostas.ambiente, g[0], 'pt')} · ${opcao('publica', g[0].respostas.publica, g[0], 'pt')} · ${opcao('juntar', g[0].respostas.juntar, g[0], 'pt')}): separados por ${ks.join(', ') || 'nada (corrigir)'}`);
  }
  if (!amb) L('Nenhum.'); else achados.push(`${amb} grupos de casos com as mesmas quatro respostas e caminhos diferentes`);

  // 3. opções
  L(''); L('## 3. Cada opção de cada pergunta tem um caso');
  let semCaso = 0;
  for (const q of C.perguntas) {
    const partes = [...q.opcoes.map((o) => o.id), null].map((v) => { const cs = C.casos.filter((c) => c.respostas[q.id] === v).map((c) => c.id); if (v !== null && !cs.length) semCaso += 1; return `${v ?? '(não perguntada)'}: ${cs.length ? cs.join(' ') : '**nenhum**'}`; });
    L(`- ${q.id}: ${partes.join(' · ')}`);
  }
  for (const p of C.preenchidos) {
    const partes = Object.keys(p.valores).map((v) => `${v}: ${C.casos.filter((c) => c.preenchido[p.id] === v).length}`);
    L(`- (preenchido) ${p.id}: ${partes.join(' · ')}`);
  }
  if (semCaso) { erros += semCaso; achados.push(`${semCaso} opções sem caso`); }

  // 4. provas
  L(''); L('## 4. Provas');
  let semProva = 0; const aprox = []; const semRepo = [];
  for (const c of C.casos) {
    const p = c.prova;
    if (!p.repositorio && !p.tela && !p.motor && !p.issue && !p.semProva) { semProva += 1; L(`- **${c.id} não tem prova nem diz que não tem**`); }
    if (!p.repositorio) semRepo.push(c.id);
    else if (ESPERADO) {
      const e = ESPERADO.casos[p.repositorio];
      if (!e) { erros += 1; L(`- **${c.id}: o repositório ${p.repositorio} não existe em esperado.json**`); }
      else { const d = difRepo(c, p.repositorio); if (d.length) aprox.push(`${c.id} ~ ${p.repositorio}: ${d.join(', ')}`); }
    }
  }
  L(`- Com repositório de teste: ${C.casos.length - semRepo.length}; sem: ${semRepo.length} (${semRepo.join(', ')}).`);
  if (!ESPERADO) L('- esperado.json não foi achado: os repositórios não foram comparados (use --testes).');
  else if (aprox.length) { L(`- Aproximados (o repositório difere do caso nos fatos):`); for (const a of aprox) L(`  - ${a}`); }
  const semNada = C.casos.filter((c) => c.prova.semProva).map((c) => `${c.id} (${c.prova.semProva})`);
  if (semNada.length) L(`- Dizem que não têm prova: ${semNada.join('; ')}`);
  if (semProva) { erros += semProva; achados.push(`${semProva} casos sem prova`); }
  achados.push(`${semRepo.length} casos sem repositório de teste e ${aprox.length} aproximados`);

  // 5. nunca
  L(''); L('## 5. O que nunca se recomenda');
  let viol = 0;
  for (const c of C.casos) {
    const semT = c.fatos.testes === 'nenhum' || c.preenchido.ordem === 'sem';
    const r = [];
    if (semT && c.respostas.juntar === 'sim') r.push('juntar sozinha sem testes');
    if (semT && c.respostas.publica === 'cada') r.push('“a cada mudança” sem testes');
    if (semT && c.preenchido.envio === 'vai') r.push('“vai sozinha” sem testes');
    if (c.fatos.podeEnviar === 'nao' && c.respostas.juntar) r.push('juntar num projeto em que não pode enviar');
    for (const qual of Object.keys(c.caminhos)) for (const t of c.caminhos[qual]) if (passo(t, c, 'pt') == null) r.push(`passo desconhecido “${t}”`);
    for (const k of PERG) if (c.respostas[k] != null && !Q[k].opcoes.some((o) => o.id === c.respostas[k])) r.push(`resposta desconhecida ${k}=${c.respostas[k]}`);
    if (c.respostas.publica && Q.publica.opcoes.find((o) => o.id === c.respostas.publica).comAmbiente !== Q.publica.comAmbiente.includes(c.respostas.ambiente)) r.push('a 3 não combina com a 2');
    if (r.length) { viol += r.length; L(`- **${c.id}**: ${r.join('; ')}`); }
  }
  if (!viol) L('Nenhum caso sem testes junta, publica a cada mudança ou envia sozinho; nenhum fork junta; todo passo e toda resposta existem.');
  else { erros += viol; achados.push(`${viol} violações`); }

  // 6. combinações sem caso
  L(''); L('## 6. Combinações de respostas que nenhum caso cobre (as mais prováveis primeiro)');
  const cobre = new Set(C.casos.map((c) => PERG.map((k) => c.respostas[k] ?? '').join('|')));
  const W = C.pesos; const comb = [];
  for (const t of Object.keys(W.time)) for (const a of Object.keys(W.ambiente)) {
    const comA = Q.publica.comAmbiente.includes(a);
    const pubs = [...Q.publica.opcoes.filter((o) => o.comAmbiente === comA).map((o) => o.id), ''];
    for (const p of pubs) for (const j of Object.keys(W.juntar)) {
      const k = [t, a, p, j].join('|'); if (cobre.has(k)) continue;
      comb.push({ k, t, a, p, j, w: W.time[t] * W.ambiente[a] * W.publica[p] * W.juntar[j] });
    }
  }
  comb.sort((x, y) => y.w - x.w);
  const total = comb.length + cobre.size;
  L(`${comb.length} das ${total} combinações não têm caso (o fork e quem não pode enviar ficam fora: não respondem). Pesos: ${W.sobre.pt}`);
  const mostra = (x) => `${opcao('time', x.t, { novos: { plataforma: 'GitHub' }, preenchido: {} }, 'pt')} · ${opcao('ambiente', x.a, { novos: { teste: 'develop', plataforma: 'GitHub' }, preenchido: {} }, 'pt')} · ${x.p ? opcao('publica', x.p, { novos: {}, preenchido: {} }, 'pt') : '(3 não perguntada)'} · junta: ${x.j}`;
  comb.slice(0, 12).forEach((x, i) => L(`${i + 1}. ${mostra(x)} (peso ${(x.w * 1000).toFixed(1)})`));
  achados.push(`${comb.length} de ${total} combinações sem caso; a mais provável: ${mostra(comb[0])}`);

  // 7. estados
  L(''); L('## 7. Estados');
  for (const e of Object.keys(C.estados)) { const cs = C.casos.filter((c) => c.estado.id === e); L(`- ${C.estados[e].pt}: ${cs.length} (${cs.map((c) => c.id).join(' ')})`); }
  const issues = new Map(); for (const c of C.casos) if (c.estado.id === 'falta-no-motor') { const k = c.estado.issue || 'sem issue'; issues.set(k, [...(issues.get(k) || []), c.id]); }
  L(`- O que falta, por issue: ${[...issues].map(([k, v]) => `${k}: ${v.join(' ')}`).join(' · ')}`);

  L(''); L(erros ? `**${erros} erro(s) no catálogo.**` : 'Catálogo sem erro.');
  return { erros, achados };
}

// ---------- novo ----------
const ALIAS = {
  ambiente: { branch: 'branch', teste: 'branch', sim: 'branch', pr: 'por-pr', 'por-pr': 'por-pr', previa: 'por-pr', local: 'local', computador: 'local', nao: 'local', direto: 'direto', clientes: 'direto' },
  publica: { decidir: 'decidir', eu: 'decidir', alguem: 'alguem-decide', 'alguem-decide': 'alguem-decide', semana: 'semana', aprovado: 'aprovado', marco: 'marco', milestone: 'marco', cada: 'cada', data: 'data', trem: 'data', nao: null, nenhuma: null, '': null },
};
function lerNovo(a) {
  const j = a.find((x) => x.trim().startsWith('{')) || (a[0] && fs.existsSync(a[0]) && !a[0].startsWith('--') ? fs.readFileSync(a[0], 'utf8') : null);
  if (j) { const o = JSON.parse(j); return { respostas: o.respostas || {}, sit: { ...(o.novos || {}), ...(o.fatos || {}), ...(o.situacao || {}) }, caminhos: o.caminhos || null }; }
  const r = {}; const s = {};
  for (const x of a) {
    const [k, v] = x.replace(/^--/, '').split(/=(.*)/s);
    if (k === 'sozinho' || k === 'time') r.time = k;
    else if (k === 'fork') { r.time = null; r.ambiente = null; r.publica = null; r.juntar = null; s.podeEnviar = 'nao'; }
    else if (k === 'testa' || k === 'ambiente') r.ambiente = ALIAS.ambiente[v] ?? v;
    else if (k === 'publica') r.publica = v in ALIAS.publica ? ALIAS.publica[v] : v;
    else if (k === 'junta' || k === 'juntar') r.juntar = v;
    else if (k === 'gitlab') s.plataforma = 'GitLab';
    else if (k === 'bitbucket') { s.plataforma = 'Bitbucket'; s.remoto = 'outro'; }
    else if (k === 'sem-remoto') { s.plataforma = 'nenhuma'; s.remoto = 'nenhum'; }
    else if (k === 'pasta') s.pasta = v || 'com-remoto';
    else if (k === 'sem-permissao') s.podeEnviar = 'nao';
    else if (k === 'sem-testes') s.testes = 'nenhum';
    else if (k === 'poucos-testes') s.testes = 'poucos';
    else if (k === 'vazio') s.historico = 'vazio';
    else if (k === 'teste') { s.teste = v === 'nao' ? 'nao' : ['main', 'master', 'trunk'].includes(v) ? 'na-main' : 'propria'; }
    else if (k === 'ambiente-de-teste') s.testeAmbiente = true;
    else if (k === 'previa') s.previa = true;
    else if (k === 'release') s.releaseBranches = true;
    else if (k === 'tres') s.tresRamos = true;
    else if (k === 'divergiu') s.divergiu = true;
    else if (k === 'revisor') s.revisor = true;
    else if (k === 'sem-fork') s.forkProibido = true;
    else if (k === 'regras-ia') s.regrasIA = true;
    else if (k === 'configurado') s.configurado = true;
    else if (k === 'vermelha') s.suiteVermelha = true;
    else if (k === 'pacotes') s.pacotes = true;
    else if (k === 'versoes-vivas') s.versoesVivas = true;
    else if (k === 'rc') s.rc = 'sim';
    else throw new Error(`não conheço --${k}`);
  }
  return { respostas: r, sit: s, caminhos: null };
}
function novo(a) {
  const { respostas, sit, caminhos } = lerNovo(a);
  const dadas = PERG.filter((k) => k in respostas);
  if (!dadas.length) { console.log('Diga ao menos uma resposta (--sozinho ou --time, --testa=, --publica=, --junta=).'); return 2; }
  const faltam = PERG.filter((k) => !(k in respostas));
  const comResp = C.casos.filter((c) => dadas.every((k) => c.respostas[k] === respostas[k]) && (!caminhos || JSON.stringify(c.caminhos) === JSON.stringify(caminhos)));
  const difSit = (c) => Object.keys(sit).filter((k) => String(situacao(c)[k]) !== String(sit[k]));
  const nota = faltam.length ? ` (comparei sem ${faltam.join(', ')}, que você não disse)` : '';
  const iguais = comResp.filter((c) => !difSit(c).length).sort((x, y) => !!x.variacaoDe - !!y.variacaoDe);
  // as respostas não bastam quando casos com as mesmas respostas têm caminhos diferentes: o que desempata é um fato
  const bases = iguais.filter((c) => !c.variacaoDe);
  if (bases.length > 1 && new Set(bases.map((c) => JSON.stringify(c.caminhos))).size > 1) {
    const sa = situacao(bases[0]);
    const chaves = SITUACAO.filter((k) => bases.some((c) => String(situacao(c)[k]) !== String(sa[k])));
    console.log(`as respostas não bastam: ${bases.map((c) => `${c.id} (${c.nome.pt})`).join(', ')} têm essas respostas e caminhos diferentes${nota}.`);
    console.log(`O que os separa: ${chaves.map((k) => `${k} (${bases.map((c) => `${c.id} ${situacao(c)[k]}`).join(', ')})`).join('; ')}. Diga qual (por exemplo --teste=nao ou --teste=develop).`);
    return 0;
  }
  if (iguais.length) {
    const [c, ...outros] = iguais;
    console.log(`já coberto pelo ${c.id} (${c.nome.pt})${outros.length ? `; também por ${outros.map((x) => x.id).join(', ')}` : ''}${nota}.`);
    return 0;
  }
  if (comResp.length) {
    const c = comResp.sort((x, y) => difSit(x).length - difSit(y).length)[0];
    console.log(`mesmas respostas que o ${c.id} (${c.nome.pt}), mas difere em: ${difSit(c).map((k) => `${k} ${situacao(c)[k]}→${sit[k]}`).join(', ')}${nota}.`);
    console.log(`Se isso muda o que a tela mostra ou o que a IA faz, é uma variação do ${c.id}, com o número ${proximoNumero()}; se não, já está coberto pelo ${c.id}.`);
    return 0;
  }
  const dist = (c) => { const r = dadas.filter((k) => c.respostas[k] !== respostas[k]); const s = difSit(c); return { c, r, s, n: r.length * 3 + s.length }; };
  const perto = C.casos.map(dist).sort((x, y) => x.n - y.n)[0];
  const quais = [...perto.r.map((k) => `${Q[k].curto.pt}: ${opcao(k, perto.c.respostas[k], perto.c, 'pt')} → ${opcao(k, respostas[k], perto.c, 'pt')}`), ...perto.s.map((k) => `${k} ${situacao(perto.c)[k]}→${sit[k]}`)];
  console.log(`é novo: difere do ${perto.c.id} (${perto.c.nome.pt}) em ${quais.join('; ')}${nota}. Ganharia o número ${proximoNumero()}.`);
  return 0;
}

// ---------- perto ----------
function perto(id) {
  const c = porId[id]; if (!c) { console.log(`não conheço ${id}`); return 2; }
  if (!ESPERADO) { console.log('esperado.json não foi achado (use --testes).'); return 2; }
  const ds = Object.keys(ESPERADO.casos).map((nome) => ({ nome, d: difRepo(c, nome) }));
  ds.sort((x, y) => x.d.length - y.d.length);
  console.log(`${id} ${c.nome.pt} (${c.novos.plataforma}):`);
  for (const x of ds.slice(0, 6)) console.log(`  ${x.nome} difere em ${x.d.length}: ${x.d.join(', ') || 'nada'}`);
  return 0;
}

// ---------- roteiro ----------
function roteiro(id) {
  const c = porId[id]; if (!c) { console.log(`não conheço ${id}`); return 2; }
  const L = (s = '') => console.log(s); let n = 0; const P = (t) => L(`${n += 1}. ${t}`);
  const d = dadosDe(c);
  L(`# Roteiro do ${c.id}: ${c.nome.pt}`); L(c.quem.pt); L();
  L('## Antes');
  if (c.prova.repositorio) {
    const e = ESPERADO && ESPERADO.casos[c.prova.repositorio];
    const dif = e ? difRepo(c, c.prova.repositorio) : [];
    P(`Em ~/projetos-teste: \`node gerar.js ${c.prova.repositorio}\`.${dif.length ? ` O repositório é aproximado: difere do caso em ${dif.join(', ')}; onde diferir, vale o que o repositório tem.` : ''}`);
  } else P(`Não há repositório de teste para este caso (ver ~/projetos-teste/pedido-5.md). Monte um com: ${c.achado.pt}`);
  if (c.prova.tela) P(`No mockup: ${c.prova.tela}.`);
  L(); L('## Na tela');
  const origem = c.fatos.pasta === 'com-remoto' ? 'escolha “Usar uma pasta deste computador”; ver “Esta pasta é do repositório …”, com “Usar o repositório” recomendado'
    : c.fatos.pasta === 'sem-remoto' || c.fatos.remoto === 'nenhum' ? (c.novos.vazio ? 'escolha “Começar um projeto vazio” e dê um nome' : 'escolha “Usar uma pasta deste computador”; ver “Esta pasta só existe neste computador”')
      : `escolha o repositório no ${d.plataforma}`;
  P(`Novo projeto › abertura › ${origem}.`);
  if (!c.novos.vazio) P(`Lendo: o Oráculo se apresenta; as linhas dizem o que é lido. Ver, ao fim: ${c.achado.pt}`);
  if (!c.novos.vazio) P(`“Foi isto que entendi”: as linhas batem com o que foi achado${c.novos.regrasIA ? '; uma linha diz que uma IA já trabalha ali, e uma ordem achada é mostrada, não seguida' : ''}. Nenhuma linha inventada.`);
  for (const k of PERG) {
    const v = c.respostas[k]; const q = Q[k];
    const titulo = k === 'publica' && Q.publica.comAmbiente.includes(c.respostas.ambiente) ? q.tituloComAmbiente.pt : q.titulo.pt;
    if (v == null) P(`“${titulo}” não aparece (${q.vazia.pt})${k === 'publica' && c.preenchido.publica ? `; “Tudo certo?” mostra “${opcao('publica', c.preenchido.publica, c, 'pt')}”` : ''}.`);
    else P(`“${titulo}”: ver “${opcao(k, v, c, 'pt')}” ${(c.naoRecomendado || []).includes(k) ? 'escolhido pela pessoa (não é o recomendado)' : 'marcado como recomendado'}${k === 'ambiente' && v === 'branch' ? `; a \`${d.teste}\` é um controle quieto que abre as branches do projeto` : ''}.`);
  }
  if (c.novos.tresRamos) P('Uma linha quieta pergunta qual branch é a de teste e qual a de produção.');
  const linhas = Object.keys(PREENCH).map((k) => [PREENCH[k].nome.pt, preenchidoTexto(k, c.preenchido[k], c, 'pt')]).filter(([, v]) => v);
  P(`“Tudo certo?”: uma linha por escolha, cada uma com a sua razão: ${linhas.map(([k, v]) => `${k}: ${v}`).join('; ')}${c.novos.teste ? `; “Vai para os clientes pela \`${c.novos.main}\`”` : ''}.`);
  P(`O Oráculo, onde importa: ${c.oraculo.pt}`);
  P('“Ativar projeto”: o cartão diz “Lendo o código a fundo”.');
  L(); L('## Depois da tela');
  P(`Uma mudança comum (crie uma tarefa pequena, como mudar um texto). Ver, nesta ordem: ${caminhoTexto(c, 'mudanca', 'pt')}.`);
  P(`Uma versão. Ver: ${caminhoTexto(c, 'versao', 'pt')}.`);
  P(`Um conserto urgente (crie um conserto e responda “Está quebrado para os clientes agora?” com “Sim, é urgente”). Ver: ${caminhoTexto(c, 'urgente', 'pt')}.`);
  L(); L('## Nunca'); for (const x of c.nunca.pt) L(`- [ ] ${x}`);
  L(); L(`## Estado: ${C.estados[c.estado.id].pt}${c.estado.issue ? ` (${c.estado.issue})` : ''}`); L(c.estado.pt);
  return 0;
}

// ---------- escrever os documentos ----------
const TXT = {
  pt: {
    titulo: 'Os casos de uso da importação', trad: 'Tradução de `use-cases.md`. Parte do intent `intent.pt-BR.md`.',
    gerado: 'Escrito por `node assets/casos.js escrever` a partir de `assets/casos.json`: não edite à mão; mude o JSON e escreva de novo. Como o catálogo é usado e como um caso entra, muda e sai: `validation.md`.',
    quantos: (n, b, v, p, f) => `**${n} casos**: ${b} com respostas ou caminhos próprios e ${v} variações (as mesmas respostas e caminhos de outro caso, mas o que se acha no projeto muda o que a tela deve recomendar ou mostrar). ${p} são **propostos** pelo assistente (jeitos comuns que o dono não citou), com o quanto são comuns. **Funcionam hoje: ${f}.**`,
    top: 'Os dez que mais importam', perguntas: 'As quatro perguntas (dono, 19:15)',
    perguntasTxt: 'Na importação entra só o que muda o dia a dia. Tudo o mais vem preenchido no “Tudo certo?”, cada linha com a sua razão. O conserto urgente não é da importação: ao criar um conserto se pergunta “Está quebrado para os clientes agora?”.',
    tabela: 'Todos os casos', cols: ['Nº', 'Nome', '1. Sozinho ou time', '2. Ambiente de teste', '3. Quando publica', '4. Junta sozinha', 'Uma mudança', 'Uma versão', 'Estado'],
    estados: 'Os estados', card: { quem: 'Quem', achado: 'O que se acha', resp: 'As quatro respostas', preen: 'Vem preenchido', mud: 'Uma mudança', ver: 'Uma versão', urg: 'Um conserto urgente', orc: 'O Oráculo', nunca: 'Nunca', prova: 'O que prova', estado: 'Estado', nota: 'Nota', var: 'Variação de' },
    proposto: 'proposto', top10: 'um dos dez', repo: 'repositório de teste', aprox: 'aproximado: difere em', tela: 'tela', issue: 'issue', semProva: 'sem prova', semIssue: 'sem issue', naoRec: 'a pessoa escolhe; não é o recomendado',
    conf: 'O que a conferência achou', confTxt: 'Resumo de `node assets/casos.js conferir` no momento em que este documento foi escrito:',
  },
  en: {
    titulo: 'The use cases of the project import', trad: 'Translation: `use-cases.pt-BR.md`. Part of the intent `intent.md`.',
    gerado: 'Written by `node assets/casos.js escrever` from `assets/casos.json`: do not edit by hand; change the JSON and write again. How the catalogue is used and how a case enters, changes and retires: `validation.md`.',
    quantos: (n, b, v, p, f) => `**${n} cases**: ${b} with answers or paths of their own and ${v} variations (the same answers and paths as another case, but what is found in the project changes what the screen must recommend or show). ${p} are **proposed** by the assistant (common ways the owner did not mention), with how common they are. **Working today: ${f}.**`,
    top: 'The ten that matter most', perguntas: 'The four questions (owner, 19:15)',
    perguntasTxt: 'The import holds only what changes the day to day. Everything else comes filled in on “Tudo certo?”, each line with its reason. The urgent fix is not part of the import: when a fix is created, “Está quebrado para os clientes agora?” is asked.',
    tabela: 'All the cases', cols: ['No.', 'Name', '1. Alone or team', '2. Test environment', '3. When it publishes', '4. Merges alone', 'A change', 'A version', 'State'],
    estados: 'The states', card: { quem: 'Who', achado: 'What is found', resp: 'The four answers', preen: 'Filled in', mud: 'A change', ver: 'A version', urg: 'An urgent fix', orc: 'The Oracle', nunca: 'Never', prova: 'What proves it', estado: 'State', nota: 'Note', var: 'Variation of' },
    proposto: 'proposed', top10: 'one of the ten', repo: 'test repository', aprox: 'approximate: differs in', tela: 'screen', issue: 'issue', semProva: 'no proof', semIssue: 'no issue', naoRec: 'the person’s choice; not the recommended one',
    conf: 'What the check found', confTxt: 'The output of `node assets/casos.js conferir` when this document was written (the tool speaks Portuguese):',
  },
};
function escrever() {
  const linhas = []; const res = conferir((s) => linhas.push(s));
  for (const lang of ['en', 'pt']) {
    const t = TXT[lang]; const o = [];
    const varN = C.casos.filter((c) => c.variacaoDe).length;
    const prop = C.casos.filter((c) => c.proposto).length;
    const func = C.casos.filter((c) => c.estado.id === 'funciona-hoje');
    o.push(`# ${t.titulo}`, '', t.trad, '', t.gerado, '');
    o.push(t.quantos(C.casos.length, C.casos.length - varN, varN, prop, `${func.length} (${func.map((c) => c.id).join(', ')})`), '');
    o.push(`## ${t.top}`, '');
    C.casos.filter((c) => c.top).sort((a, b) => a.top - b.top).forEach((c) => o.push(`${c.top}. **${c.id}** ${c.nome[lang]}${c.proposto ? ` (${t.proposto})` : ''}`));
    o.push('', `## ${t.perguntas}`, '', t.perguntasTxt, '');
    C.perguntas.forEach((q, i) => o.push(`${i + 1}. “${q.titulo.pt}”${lang === 'en' ? ` (${q.titulo.en})` : ''}: ${q.opcoes.map((x) => `“${x.pt}”${lang === 'en' ? ` (${x.en})` : ''}`).join(' / ')}${q.tituloComAmbiente ? (lang === 'en' ? `. With a test environment the title is “${q.tituloComAmbiente.pt}” and the first three options are shown; without one, the last four; not asked when nothing was published yet.` : `. Com ambiente de teste o título é “${q.tituloComAmbiente.pt}” e aparecem as três primeiras opções; sem, as quatro últimas; não é feita quando nada foi publicado ainda.`) : ''}`));
    o.push('', `## ${t.tabela}`, '', `| ${t.cols.join(' | ')} |`, `|${t.cols.map(() => '---').join('|')}|`);
    for (const c of C.casos) {
      const r = PERG.map((k) => (c.respostas[k] == null ? '—' : opcao(k, c.respostas[k], c, lang)));
      o.push(`| ${c.id} | ${c.nome[lang]}${c.proposto ? ` *(${t.proposto})*` : ''} | ${r.join(' | ')} | ${caminhoTexto(c, 'mudanca', lang, true)} | ${caminhoTexto(c, 'versao', lang, true)} | ${C.estados[c.estado.id][lang]}${c.estado.issue ? ` ${c.estado.issue}` : c.estado.id === 'falta-no-motor' ? ` (${t.semIssue})` : ''} |`);
    }
    o.push('', `## ${t.estados}`, '');
    for (const [k, e] of Object.entries(C.estados)) o.push(`- **${e[lang]}**: ${e.regra[lang]}`);
    for (const g of C.grupos) {
      o.push('', `## ${g[lang]}`);
      for (const c of C.casos.filter((x) => x.grupo === g.id)) {
        const k = t.card; const tags = [C.comum[c.comum][lang], c.proposto ? t.proposto : null, c.top ? `${t.top10} (${c.top})` : null].filter(Boolean).join(' · ');
        o.push('', `### ${c.id} ${c.nome[lang]}`, '', `*${tags}*`, '');
        if (c.variacaoDe) o.push(`- **${k.var}** ${c.variacaoDe}.`);
        o.push(`- **${k.quem}**: ${c.quem[lang]}`);
        o.push(`- **${k.achado}**: ${c.achado[lang]}`);
        o.push(`- **${k.resp}**: ${PERG.map((q, i) => `${i + 1}. ${opcao(q, c.respostas[q], c, lang)}${(c.naoRecomendado || []).includes(q) ? ` (${t.naoRec})` : ''}`).join(' · ')}`);
        const pre = Object.keys(PREENCH).map((x) => [PREENCH[x].nome[lang], preenchidoTexto(x, c.preenchido[x], c, lang)]).filter(([, v]) => v);
        if (c.respostas.publica == null && c.preenchido.publica && c.respostas.time !== null) pre.unshift([Q.publica.curto[lang], opcao('publica', c.preenchido.publica, c, lang)]);
        o.push(`- **${k.preen}**: ${pre.map(([a, b]) => `${a}: ${b}`).join(' · ')}`);
        o.push(`- **${k.mud}**: ${caminhoTexto(c, 'mudanca', lang)}.`);
        o.push(`- **${k.ver}**: ${caminhoTexto(c, 'versao', lang)}.`);
        o.push(`- **${k.urg}**: ${caminhoTexto(c, 'urgente', lang)}.`);
        o.push(`- **${k.orc}**: ${c.oraculo[lang]}`);
        o.push(`- **${k.nunca}**: ${c.nunca[lang].join('; ')}.`);
        const p = c.prova; const pr = [];
        if (p.repositorio) { const e = ESPERADO && ESPERADO.casos[p.repositorio]; const dif = e ? difRepo(c, p.repositorio) : []; pr.push(`${t.repo} \`${p.repositorio}\`${dif.length ? ` (${t.aprox} ${dif.join(', ')})` : ''}`); }
        if (p.tela) pr.push(`${t.tela}: ${p.tela}`);
        if (p.motor) pr.push(p.motor);
        if (p.issue) pr.push(`${t.issue} ${p.issue}`);
        if (p.semProva) pr.push(`${t.semProva}: ${p.semProva}`);
        o.push(`- **${k.prova}**: ${pr.join('; ') || '—'}.`);
        o.push(`- **${k.estado}**: ${C.estados[c.estado.id][lang]}${c.estado.id === 'falta-no-motor' ? ` (${c.estado.issue || t.semIssue})` : ''}. ${c.estado[lang]}`);
        if (c.nota) o.push(`- **${k.nota}**: ${c.nota[lang]}`);
      }
    }
    o.push('', `## ${t.conf}`, '', t.confTxt, '', '```', ...linhas, '```', '');
    fs.writeFileSync(path.join(AQUI, '..', lang === 'en' ? 'use-cases.md' : 'use-cases.pt-BR.md'), o.join('\n'));
  }
  console.log(`escritos use-cases.md e use-cases.pt-BR.md (${C.casos.length} casos); conferência: ${res.erros ? `${res.erros} erro(s)` : 'sem erro'}.`);
  return res.erros ? 1 : 0;
}

// ---------- entrada ----------
const cmd = args[0];
let codigo = 0;
try {
  if (cmd === 'conferir') codigo = conferir().erros ? 1 : 0;
  else if (cmd === 'novo') codigo = novo(args.slice(1).filter((x, i, a) => !['--regras', '--testes'].includes(x) && !['--regras', '--testes'].includes(a[i - 1])));
  else if (cmd === 'roteiro') codigo = roteiro(args[1]);
  else if (cmd === 'perto') codigo = perto(args[1]);
  else if (cmd === 'escrever') codigo = escrever();
  else { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 9).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); codigo = cmd ? 2 : 0; }
} catch (e) { console.error(e.message); codigo = 2; }
process.exitCode = codigo;
