#!/usr/bin/env node
// Os casos de uso da importação (casos.json), para máquinas. Node, sem dependência.
//   node casos.js conferir [--regras regras.json] [--testes ~/projetos-teste/esperado.json]
//   node casos.js novo --sozinho --testa=nao --publica=decidir --junta=mostra [--gitlab --sem-testes --teste=staging ...]
//   node casos.js novo '{"respostas":{"como":"time","ambiente":"branch"},"novos":{"teste":"staging"}}'
//   node casos.js roteiro UC-07
//   node casos.js perto UC-07            (os repositórios de teste mais parecidos com o caso)
//   node casos.js escrever               (reescreve ../use-cases.md e ../use-cases.pt-BR.md a partir do casos.json)
// A conferência sai com 1 só quando o catálogo está errado (repetidos, opção sem caso, caso sem prova, passo
// desconhecido, um "nunca" violado, uma diferença das regras SEM explicação). Uma diferença entre um caso e regras.json
// (v2, as quatro perguntas aprovadas) com explicação em `explicacoes` (uma decisão mais nova do dono, uma pergunta em
// aberto, um fato que as regras ainda não leem) é dita, com o porquê, e não faz falhar.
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
const PERG = ['como', 'ambiente', 'quando', 'decide'];
const PREENCH = Object.fromEntries(C.preenchidos.map((p) => [p.id, p]));
const porId = Object.fromEntries(C.casos.map((c) => [c.id, c]));
const num = (id) => Number(String(id).replace(/\D/g, ''));
const proximoNumero = () => `UC-${String(Math.max(...TODOS.map((c) => num(c.id))) + 1).padStart(2, '0')}`;
const M = require(path.join(AQUI, 'motor.js'));

// ---------- textos ----------
function preencher(s, d) { return String(s).replace(/\{(\w+)\}/g, (m, k) => (d[k] != null ? d[k] : m)); }
const temTeste = (c) => c.fatos.develop === 'sim';
function dadosDe(c) { return { plataforma: c.novos.plataforma, prox: '1.4.0', teste: temTeste(c) ? c.novos.teste : c.novos.main, main: c.novos.main }; }
function passo(tok, c, lang, curto = false) {
  const [k, arg] = tok.split(/:(.*)/s);
  const p = C.passos[k]; if (!p) return null;
  const [de, para] = (arg || '').split('>');
  const t = curto ? p.c[lang] : p[lang];
  return preencher(t, { ...dadosDe(c), b: arg, de, para });
}
const caminhoTexto = (c, qual, lang, curto = false) => c.caminhos[qual].map((t) => passo(t, c, lang, curto)).join(curto ? ' › ' : '; ');
// o rótulo de uma opção, com as variantes de regras.json: plural no time, e "Assim que aprovado"/"Toda semana" com branch de teste
const comTeste = (c) => c.respostas.ambiente === 'branch' && temTeste(c);
function opcao(qid, v, c, lang) {
  if (v == null) return Q[qid].vazia[lang];
  const o = Q[qid].opcoes.find((x) => x.id === v);
  if (!o) return `?${v}`;
  const x = (o.comTeste && comTeste(c)) ? o.comTeste : (o.time && c.respostas.como === 'time') ? o.time : o;
  return preencher(x[lang], dadosDe(c));
}
function preenchidoTexto(id, v, c, lang) {
  const p = PREENCH[id]; if (!p || v == null) return null;
  if (p.soQuandoNaoPerguntada && (c.respostas[id] != null || !['sozinho', 'time'].includes(c.respostas.como))) return null;
  return preencher((p.valores[v] || { [lang]: v })[lang], dadosDe(c));
}
const tituloDe = (qid, c) => (qid === 'quando' && comTeste(c) ? Q.quando.tituloComTeste.pt : Q[qid].titulo.pt);

// ---------- as regras de regras.json, pelo mesmo motor do mockup (motor.js) ----------
const regrasNovas = () => !!(REGRAS && PERG.every((k) => REGRAS.perguntas.some((q) => q.id === k)));
// os fatos de um caso para as regras: os de regras.json; o resto (`novos`) as regras não leem
const fatosDe = (c) => ({ ...c.fatos });
// o que as regras dão para o caso, com as respostas DADAS pela pessoa do caso (cada pergunta é julgada sabendo as anteriores)
function pelasRegras(c) {
  const dadas = {}; for (const k of PERG) if (c.respostas[k] != null) dadas[k] = c.respostas[k];
  const a = M.avaliar(REGRAS, fatosDe(c), dadas);
  const out = {};
  for (const k of PERG) out[k] = a[k].perguntada ? a[k].recomenda : null;
  for (const k of Object.keys(PREENCH)) {
    if (!a[k]) continue;
    if (PREENCH[k].soQuandoNaoPerguntada) out[`pre.${k}`] = a[k].aparece && !a[k].perguntada ? a[k].recomenda : null;
    else out[`pre.${k}`] = a[k].aparece ? a[k].recomenda : null;
  }
  return { out, a };
}
// o que o caso espera, na mesma forma; `pr` e `nenhum` em "Quando fica pronta" são linhas que dizem que a pergunta não aparece
function doCaso(c) {
  const out = {};
  for (const k of PERG) out[k] = c.respostas[k];
  for (const k of Object.keys(PREENCH)) { const v = c.preenchido[k]; out[`pre.${k}`] = k === 'envio' && ['pr', 'nenhum'].includes(v) ? null : v ?? null; }
  return out;
}
function contexto(c) { return { ...c.fatos, ...c.novos }; }
function explica(campo, c) {
  const ctx = contexto(c);
  return C.explicacoes.find((e) => e.campo === campo && M.vale(e.se, ctx, {}));
}
function diferencas(c) {
  const { out } = pelasRegras(c); const esp = doCaso(c); const d = [];
  for (const k of Object.keys(esp)) {
    if (!(k in out)) continue;
    const campo = k.replace(/^pre\./, '');
    if ((c.naoRecomendado || []).includes(campo)) continue;
    if (esp[k] !== out[k]) d.push({ campo: k.startsWith("pre.") ? `${campo} (Tudo certo?)` : campo, chave: campo, espera: esp[k], regras: out[k], porque: explica(campo, c) });
  }
  return d;
}

// um repositório de teste contra um caso: os fatos que diferem (a pasta não conta quando o caso escolhe o repositório e o
// teste é importado como pasta com remoto), a plataforma, e o que o caso tem de novo que nenhum repositório de teste tem
const NOVOS_SEM_REPO = ['testeAmbiente', 'previa', 'tresRamos', 'divergiu', 'revisor', 'forkProibido', 'pacotes', 'versoesVivas', 'suiteVermelha', 'regrasIA', 'configurado', 'releaseBranches'];
const REPO_TEM = { suiteVermelha: /suite-vermelha/, regrasIA: /agents|claude|copilot|cursor|gemini|windsurf|kiro|aider|ordens/, configurado: /configurado/, releaseBranches: /gitflow|git-flow/ };
const marcas = (c) => ({ ...c.novos, testeAmbiente: c.fatos.testeAr === 'ambiente' || (c.novos.teste === c.novos.main && c.fatos.publica === 'teste'), previa: c.fatos.previa === 'sim', releaseBranches: c.fatos.releases === 'sim' });
function difRepo(c, nome) {
  const e = ESPERADO.casos[nome];
  const d = Object.keys(c.fatos).filter((k) => k in e.fatos && e.fatos[k] !== c.fatos[k] && !(k === 'pasta' && c.fatos.pasta === 'nao' && e.fatos.pasta === 'com-remoto')).map((k) => `${k} ${e.fatos[k]}≠${c.fatos[k]}`);
  const plat = e.dados.plataforma === 'computador' ? 'nenhuma' : e.dados.plataforma;
  if (plat !== c.novos.plataforma) d.push(`plataforma ${plat}≠${c.novos.plataforma}`);
  const m = marcas(c);
  for (const k of NOVOS_SEM_REPO) if (m[k] && !(REPO_TEM[k] && REPO_TEM[k].test(nome)) && !(k === 'testeAmbiente' && c.novos.teste === c.novos.main && e.fatos.publica === 'teste')) d.push(`sem ${k}`);
  if (c.novos.teste && c.novos.teste !== 'develop' && c.novos.teste !== c.novos.main) d.push(`sem a branch ${c.novos.teste}`);
  return d;
}

// ---------- o que distingue um caso, além das respostas ----------
const SITUACAO = ['semTags', 'plataforma', 'remoto', 'pasta', 'podeEnviar', 'historico', 'pessoas', 'entrada', 'testes', 'teste', 'testeAmbiente', 'previa', 'releaseBranches', 'tresRamos', 'divergiu', 'revisor', 'forkProibido', 'regrasIA', 'configurado', 'suiteVermelha', 'pacotes', 'versoesVivas', 'rc', 'publica', 'versoes', 'publicaNaTag'];
function situacao(c) {
  const f = c.fatos; const n = c.novos; const m = marcas(c);
  return { semTags: n.semTags, plataforma: n.plataforma, remoto: f.remoto, pasta: f.pasta, podeEnviar: f.podeEnviar, historico: f.historico, pessoas: f.pessoas, entrada: f.entrada, testes: f.testes === 'nenhum' ? 'nenhum' : f.testes === 'poucos' ? 'poucos' : 'tem', teste: !n.teste ? 'nao' : n.teste === n.main ? 'na-main' : 'propria', testeAmbiente: m.testeAmbiente, previa: m.previa, releaseBranches: m.releaseBranches, tresRamos: n.tresRamos, divergiu: n.divergiu, revisor: n.revisor, forkProibido: n.forkProibido, regrasIA: n.regrasIA, configurado: n.configurado, suiteVermelha: n.suiteVermelha, pacotes: n.pacotes, versoesVivas: n.versoesVivas, rc: f.rc, publica: f.publica, versoes: f.versoes, publicaNaTag: f.publicaNaTag };
}
const chave = (c) => JSON.stringify({ r: PERG.map((k) => c.respostas[k]), c: c.caminhos });
// as respostas que uma pessoa pode dar juntas (regras.json v2): a 3 não é feita com "testo no computador" nem quando nada foi
// publicado; com uma branch de teste que atualiza um ambiente, a 3 não tem milestone
function validas(como, amb) {
  if (amb === 'local') return [''];
  if (amb === 'branch') return ['decidir', 'cada', 'data', ''];
  return ['decidir', 'marco', 'cada', 'data', ''];
}

// ---------- conferir ----------
function conferir(saida = console.log) {
  let erros = 0; const L = (s = '') => saida(s); const achados = [];
  L(`# Conferência dos casos (${C.casos.length} casos, casos.json v${C.versao})`);

  // 1. as regras
  L('');
  if (!REGRAS) { L('## 1. As regras: regras.json não foi achado (use --regras).'); erros += 1; }
  else if (!regrasNovas()) { L(`## 1. As regras: regras.json v${REGRAS.versao} não tem as quatro perguntas (como, ambiente, quando, decide).`); erros += 1; }
  else {
    L(`## 1. As regras (regras.json v${REGRAS.versao}, pelo motor dos mockups)`);
    L('Cada caso passa pelas regras com as respostas que a pessoa dele dá; compara-se a recomendação de cada pergunta e de cada linha do “Tudo certo?” que aparece.');
    const porMotivo = new Map(); const sem = []; let iguais = 0;
    for (const c of C.casos) {
      const d = diferencas(c);
      if (!d.length) { iguais += 1; continue; }
      for (const x of d) {
        const txt = `${c.id} (${x.campo}: regras ${x.regras ?? '—'}, caso ${x.espera ?? '—'})`;
        if (x.porque) { const k = `${x.porque.pt} [${x.porque.decisao}]`; if (!porMotivo.has(k)) porMotivo.set(k, []); porMotivo.get(k).push(txt); }
        else sem.push(txt);
      }
    }
    L(`- **Batem em tudo: ${iguais} de ${C.casos.length}.**`);
    for (const [k, v] of porMotivo) L(`- ${k} ${v.join('; ')}.`);
    if (sem.length) { L('- **Sem explicação** (o catálogo e as regras discordam; decidir quem está certo):'); for (const s of sem) L(`  - ${s}`); erros += sem.length; achados.push(`${sem.length} diferenças sem explicação`); }
    else L('- Nenhuma diferença sem explicação.');
    achados.push(`${iguais} de ${C.casos.length} casos batem com regras.json v${REGRAS.versao}; os outros ${C.casos.length - iguais} diferem, todos com o porquê`);
    const naoRec = C.casos.filter((c) => (c.naoRecomendado || []).length).map((c) => `${c.id} (${c.naoRecomendado.join(', ')})`);
    if (naoRec.length) L(`- Escolhas da pessoa, contra a recomendação (não comparadas): ${naoRec.join('; ')}.`);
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
    L(`- ${g.map((c) => c.id).join(', ')} (${PERG.map((q) => opcao(q, g[0].respostas[q], g[0], 'pt')).join(' · ')}): separados por ${ks.join(', ') || 'nada (corrigir)'}`);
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
    const escolheu = (k) => (c.naoRecomendado || []).includes(k);
    const r = [];
    // dono, 19:40: sem testes a pessoa PODE escolher o merge sozinha; o que nunca acontece é RECOMENDAR
    if (semT && ['duvida', 'segue'].includes(c.respostas.decide) && !escolheu('decide')) r.push('recomendar o merge sozinha sem testes');
    if (semT && c.respostas.quando === 'cada' && !escolheu('quando')) r.push('recomendar “a cada mudança” sem testes');
    if (semT && c.preenchido.envio === 'remoto') r.push('recomendar “vai sozinha” sem testes');
    if (c.fatos.podeEnviar === 'nao' && ['duvida', 'segue'].includes(c.respostas.decide)) r.push('merge sozinha num projeto em que não pode fazer push');
    for (const qual of Object.keys(c.caminhos)) for (const t of c.caminhos[qual]) if (passo(t, c, 'pt') == null) r.push(`passo desconhecido “${t}”`);
    for (const k of PERG) if (c.respostas[k] != null && !Q[k].opcoes.some((o) => o.id === c.respostas[k])) r.push(`resposta desconhecida ${k}=${c.respostas[k]}`);
    if (c.respostas.como && c.respostas.como !== 'fork' && c.respostas.ambiente && !validas(c.respostas.como, c.respostas.ambiente).includes(c.respostas.quando ?? '')) r.push('a 3 não combina com a 2');
    if (escolheu('decide') && semT && !/uma vez/.test(c.oraculo.pt)) r.push('escolheu o merge sozinha sem testes, e o Oráculo não diz uma vez o que isso quer dizer');
    if (r.length) { viol += r.length; L(`- **${c.id}**: ${r.join('; ')}`); }
  }
  if (!viol) L('Nenhum caso sem testes recebe a recomendação de merge sozinha, de publicar a cada mudança ou de push sozinha (escolher é livre, com uma frase do Oráculo); nenhum fork faz o merge; todo passo e toda resposta existem.');
  else { erros += viol; achados.push(`${viol} violações`); }

  // 6. combinações sem caso
  L(''); L('## 6. Combinações de respostas que nenhum caso cobre (as mais prováveis primeiro)');
  const cobre = new Set(C.casos.filter((c) => ['sozinho', 'time'].includes(c.respostas.como)).map((c) => PERG.map((k) => c.respostas[k] ?? '').join('|')));
  const W = C.pesos; const comb = [];
  for (const t of Object.keys(W.como)) for (const a of Object.keys(W.ambiente)) for (const p of validas(t, a)) for (const j of Object.keys(W.decide)) {
    const k = [t, a, p, j].join('|'); if (cobre.has(k)) continue;
    comb.push({ k, t, a, p, j, w: W.como[t] * W.ambiente[a] * W.quando[p] * W.decide[j] });
  }
  comb.sort((x, y) => y.w - x.w);
  const total = comb.length + cobre.size;
  L(`${comb.length} das ${total} combinações não têm caso (o fork fica fora: responde só a 1 e a 4). Pesos: ${W.sobre.pt}`);
  const exemplo = (x) => ({ respostas: { como: x.t, ambiente: x.a }, fatos: { develop: x.a === 'local' || x.a === 'branch' ? 'sim' : 'nao' }, novos: { teste: 'develop', main: 'main', plataforma: 'GitHub' }, preenchido: {} });
  const mostra = (x) => `${opcao('como', x.t, exemplo(x), 'pt')} · ${opcao('ambiente', x.a, exemplo(x), 'pt')} · ${x.p ? opcao('quando', x.p, exemplo(x), 'pt') : '(3 não perguntada)'} · ${opcao('decide', x.j, exemplo(x), 'pt')}`;
  comb.slice(0, 12).forEach((x, i) => L(`${i + 1}. ${mostra(x)} (peso ${(x.w * 1000).toFixed(1)})`));
  if (comb.length) achados.push(`${comb.length} de ${total} combinações sem caso; a mais provável: ${mostra(comb[0])}`);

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
  ambiente: { branch: 'branch', teste: 'branch', sim: 'branch', pr: 'previa', 'por-pr': 'previa', previa: 'previa', local: 'local', computador: 'local', nao: 'nao', direto: 'nao', clientes: 'nao' },
  quando: { decidir: 'decidir', eu: 'decidir', alguem: 'decidir', 'alguem-decide': 'decidir', semana: 'data', aprovado: 'cada', marco: 'marco', milestone: 'marco', cada: 'cada', data: 'data', trem: 'data', nao: null, nenhuma: null, '': null },
  decide: { nao: 'mostra', mostra: 'mostra', sim: 'duvida', duvida: 'duvida', sempre: 'segue', segue: 'segue' },
};
function lerNovo(a) {
  const j = a.find((x) => x.trim().startsWith('{')) || (a[0] && fs.existsSync(a[0]) && !a[0].startsWith('--') ? fs.readFileSync(a[0], 'utf8') : null);
  if (j) { const o = JSON.parse(j); return { respostas: o.respostas || {}, sit: { ...(o.novos || {}), ...(o.fatos || {}), ...(o.situacao || {}) }, caminhos: o.caminhos || null }; }
  const r = {}; const s = {};
  for (const x of a) {
    const [k, v] = x.replace(/^--/, '').split(/=(.*)/s);
    if (k === 'sozinho' || k === 'time') r.como = k;
    else if (k === 'fork') { r.como = 'fork'; r.ambiente = null; r.quando = null; r.decide = 'mostra'; s.podeEnviar = 'nao'; }
    else if (k === 'testa' || k === 'ambiente') r.ambiente = ALIAS.ambiente[v] ?? v;
    else if (k === 'publica' || k === 'quando') r.quando = v in ALIAS.quando ? ALIAS.quando[v] : v;
    else if (k === 'junta' || k === 'juntar' || k === 'merge' || k === 'decide') r.decide = ALIAS.decide[v] ?? v;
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
  if (!dadas.length) { console.log('Diga ao menos uma resposta (--sozinho, --time ou --fork, --testa=, --publica=, --merge=).'); return 2; }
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
    const titulo = tituloDe(k, c);
    if (v == null) P(`“${titulo}” não aparece (${q.vazia.pt})${k === 'quando' && preenchidoTexto('quando', c.preenchido.quando, c, 'pt') ? `; “Tudo certo?” mostra “${preenchidoTexto('quando', c.preenchido.quando, c, 'pt')}”` : ''}.`);
    else P(`“${titulo}”: ver “${opcao(k, v, c, 'pt')}” ${(c.naoRecomendado || []).includes(k) ? 'escolhido pela pessoa (não é o recomendado)' : 'marcado como recomendado'}${k === 'ambiente' && v === 'branch' ? `; a \`${d.teste}\` é um controle quieto que abre as branches do projeto` : ''}.`);
  }
  if (c.novos.tresRamos) P('Uma linha quieta pergunta qual branch é a de teste e qual a de produção.');
  const linhas = Object.keys(PREENCH).map((k) => [PREENCH[k].nome.pt, preenchidoTexto(k, c.preenchido[k], c, 'pt')]).filter(([, v]) => v);
  P(`“Tudo certo?”: uma linha por escolha, cada uma com a sua razão: ${linhas.map(([k, v]) => `${k}: ${v}`).join('; ')}${c.novos.teste ? `; “Vai para os clientes pela \`${c.novos.main}\`”` : ''}.`);
  P(`O Oráculo, onde importa: ${c.oraculo.pt}`);
  P('“Ativar projeto”: o projeto fica ativo só agora; a análise a fundo começa em segundo plano.');
  P('O modal do Oráculo oferece a sonda, uma vez: “Rodar agora” grande, “Deixar para depois” quieto embaixo, o pull request de teste desmarcado (só se o projeto trabalha com pull request). “Rodar agora”: a bolinha vai do botão ao pé da barra, o ícone das execuções aparece com “1”, e só depois o balão “eu fico aqui”.');
  P(`A sonda é uma execução comum: abre na mesma tela de qualquer run. No fim, o relatório: “Você disse / Eu vi” diz “Tudo é como você disse” para este caso, ou a diferença com “Usar o que vi” e “Manter o meu”; nada é mergeado e a cópia é descartada.`);
  P('“O que importa”: as caixas com nota (Segurança, Qualidade, Testes “parcial” até a sonda, Atividade do time, Sonda), o Oráculo em cima; “Priorizar no Roadmap” não começa nada.');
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
    top: 'Os dez que mais importam', perguntas: 'As quatro perguntas (dono, 19:15; telas aprovadas às 20:20)',
    perguntasTxt: 'Na importação entra só o que muda o dia a dia. Tudo o mais vem preenchido no “Tudo certo?”, cada linha com a sua razão. Os textos são os do `regras.json` v2 (no time, no plural). O conserto urgente não é da importação: ao criar um conserto se pergunta “Está quebrado para os clientes agora?”. Recomendar não é travar: a pessoa pode escolher qualquer opção mostrada (dono, 19:40).',
    tabela: 'Todos os casos', cols: ['Nº', 'Nome', '1. Sozinho ou time', '2. Ambiente de teste', '3. Quando publica', '4. Merge sozinha', 'Uma mudança', 'Uma versão', 'Estado'],
    estados: 'Os estados', card: { quem: 'Quem', achado: 'O que se acha', resp: 'As quatro respostas', preen: 'Vem preenchido', mud: 'Uma mudança', ver: 'Uma versão', urg: 'Um conserto urgente', orc: 'O Oráculo', nunca: 'Nunca', prova: 'O que prova', estado: 'Estado', nota: 'Nota', var: 'Variação de' },
    proposto: 'proposto', top10: 'um dos dez', repo: 'repositório de teste', aprox: 'aproximado: difere em', tela: 'tela', issue: 'issue', semProva: 'sem prova', semIssue: 'sem issue', naoRec: 'a pessoa escolhe; não é o recomendado',
    conf: 'O que a conferência achou', confTxt: 'Resumo de `node assets/casos.js conferir` no momento em que este documento foi escrito:',
  },
  en: {
    titulo: 'The use cases of the project import', trad: 'Translation: `use-cases.pt-BR.md`. Part of the intent `intent.md`.',
    gerado: 'Written by `node assets/casos.js escrever` from `assets/casos.json`: do not edit by hand; change the JSON and write again. How the catalogue is used and how a case enters, changes and retires: `validation.md`.',
    quantos: (n, b, v, p, f) => `**${n} cases**: ${b} with answers or paths of their own and ${v} variations (the same answers and paths as another case, but what is found in the project changes what the screen must recommend or show). ${p} are **proposed** by the assistant (common ways the owner did not mention), with how common they are. **Working today: ${f}.**`,
    top: 'The ten that matter most', perguntas: 'The four questions (owner, 19:15; screens approved at 20:20)',
    perguntasTxt: 'The import holds only what changes the day to day. Everything else comes filled in on “Tudo certo?”, each line with its reason. The texts are those of `regras.json` v2 (plural for a team). The urgent fix is not part of the import: when a fix is created, “Está quebrado para os clientes agora?” is asked. Recommending is not locking: the person may choose any option shown (owner, 19:40).',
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
    const NOTA_Q = {
      como: { pt: '. O Fork só aparece sem permissão de push, e então “Em time” some.', en: '. Fork only shows without push permission, and then “In a team” is hidden.' },
      ambiente: { pt: '. Sem branch de teste, “Sim” diz “a partir da `main`” e “Não” diz “O que fica pronto entra direto na `main`” (ou “já vai para os clientes”, quando vai). “Um para cada pull request” só no GitHub e no GitLab. Não é feita para o Fork. Um projeto que não fica no ar (biblioteca, pacote, app de loja) terá no lugar “Como as pessoas recebem uma versão nova?” (dono, 19:40), ainda fora das telas e das regras.', en: '. With no test branch, “Yes” says “from `main`” and “No” says “What is ready goes straight into `main`” (or “already goes to the customers”, when it does). “One for each pull request” only on GitHub and GitLab. Not asked for Fork. A project that does not stay online (a library, a package, a store app) will have “Como as pessoas recebem uma versão nova?” in its place (owner, 19:40), not yet in the screens nor the rules.' },
      quando: { pt: '. Com uma branch de teste que atualiza o ambiente, o título é “Quando o que está no teste vai para os clientes?” e as opções são “Quando alguém decidir” / “Assim que aprovado” / “Toda semana”. Não é feita quando nada foi publicado ainda nem com “testo no computador”: vem preenchida.', en: '. With a test branch that updates the environment, the title is “Quando o que está no teste vai para os clientes?” and the options are “When someone decides” / “As soon as approved” / “Every week”. Not asked when nothing was published yet nor with “I test on my computer”: it comes filled in.' },
      decide: { pt: '. Para o Fork, só “Não, quero ver antes”.', en: '. For Fork, only “No, I want to see it first”.' },
    };
    C.perguntas.forEach((q, i) => o.push(`${i + 1}. “${q.titulo.pt}”${lang === 'en' ? ` (${q.titulo.en})` : ''}: ${q.opcoes.map((x) => `“${x.pt}”${lang === 'en' ? ` (${x.en})` : ''}`).join(' / ')}${NOTA_Q[q.id] ? NOTA_Q[q.id][lang] : ''}`));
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
