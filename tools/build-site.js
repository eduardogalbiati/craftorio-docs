#!/usr/bin/env node
// Builds the read-only portal in site/ from the initiatives' front matter and markdown.
// Plain Node, no dependencies: `node tools/build-site.js [--out site]`.
//
// Only initiatives whose lead file says `visibility: public` are published. Anything else (and the
// gitignored private/ folder) never reaches the output. As a second guard, the build fails when a page
// it is about to publish contains a private path or something shaped like a token.
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const INTENTS = path.join(ROOT, 'intents');
const outArg = process.argv.indexOf('--out');
const OUT = path.resolve(ROOT, outArg > 0 ? process.argv[outArg + 1] : 'site');
const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, 'portal.json'), 'utf8'));

const STAGES = ['intent', 'spec', 'plan', 'building', 'released'];
const DOC_ORDER = ['intent', 'milestone', 'study', 'spec', 'plan', 'test', 'deploy', 'maintain'];
const LANGS = ['en', 'pt-BR'];

const T = {
  en: {
    roadmap: 'Roadmap by stage', stages: { intent: 'Intent', spec: 'Spec', plan: 'Plan', building: 'Building', released: 'Released' },
    guess: 'stage not confirmed yet', issues: 'Issues', prs: 'Pull requests', release: 'Release', roadmapItem: 'Roadmap item',
    documents: 'Documents', back: 'All initiatives', other: 'Português', none: 'Nothing here yet.',
    docs: { intent: 'Intent', milestone: 'Milestone', study: 'Study', spec: 'Spec', plan: 'Plan', test: 'Test', deploy: 'Deploy', maintain: 'Maintain' },
    kind: { feature: 'feature', study: 'study', milestone: 'milestone' }, updated: 'Built on', stage: 'Stage',
    note: 'Only public documents are published here. Generated from the craftorio-docs repository.',
  },
  'pt-BR': {
    roadmap: 'Roadmap por estágio', stages: { intent: 'Intent', spec: 'Spec', plan: 'Plano', building: 'Em construção', released: 'Entregue' },
    guess: 'estágio ainda não confirmado', issues: 'Issues', prs: 'Pull requests', release: 'Release', roadmapItem: 'Item do roadmap',
    documents: 'Documentos', back: 'Todas as iniciativas', other: 'English', none: 'Nada aqui ainda.',
    docs: { intent: 'Intent', milestone: 'Marco', study: 'Estudo', spec: 'Spec', plan: 'Plano', test: 'Teste', deploy: 'Deploy', maintain: 'Manutenção' },
    kind: { feature: 'feature', study: 'estudo', milestone: 'marco' }, updated: 'Gerado em', stage: 'Estágio',
    note: 'Só documentos públicos são publicados aqui. Gerado a partir do repositório craftorio-docs.',
  },
};

// ---------- front matter (the small YAML subset the documents use) ----------
function parseFrontMatter(text) {
  if (!text.startsWith('---\n')) return { data: {}, body: text };
  const end = text.indexOf('\n---\n', 4);
  if (end < 0) return { data: {}, body: text };
  const data = {};
  let listKey = null;
  for (const raw of text.slice(4, end).split('\n')) {
    if (/^\s*#/.test(raw) || !raw.trim()) continue;
    const item = raw.match(/^\s+-\s+(.*)$/);
    if (item && listKey) { data[listKey].push(clean(item[1])); continue; }
    const kv = raw.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    const value = clean(kv[2]);
    if (value === '') { data[kv[1]] = []; listKey = kv[1]; continue; }
    listKey = null;
    data[kv[1]] = value === '[]' ? [] : value === 'null' ? null : value === 'true' ? true : value === 'false' ? false : value;
  }
  return { data, body: text.slice(end + 5) };
}
function clean(v) {
  const s = v.trim();
  if (s.startsWith('"')) { const e = s.indexOf('"', 1); return s.slice(1, e < 0 ? undefined : e); }
  if (s.startsWith("'")) { const e = s.indexOf("'", 1); return s.slice(1, e < 0 ? undefined : e); }
  return s.replace(/\s+#.*$/, '').trim();
}

// ---------- markdown (a small, escaping renderer: no raw HTML passes through) ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function safeUrl(url, ctx) {
  const u = url.trim();
  if (/^https?:\/\//i.test(u)) return u;
  if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return null; // javascript:, data:, file: …
  if (u.startsWith('#')) return u;
  return ctx.rewrite(u);
}

function inline(text, ctx) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = esc(s);
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g, (m, alt, url) => {
    const u = safeUrl(url.replace(/&amp;/g, '&'), ctx);
    return u ? `<img alt="${alt}" src="${esc(u)}" loading="lazy">` : alt;
  });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
    const u = safeUrl(url.replace(/&amp;/g, '&'), ctx);
    return u ? `<a href="${esc(u)}">${label}</a>` : label;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  s = s.replace(/(^|[\s(])(eduardogalbiati\/[\w.-]+)#(\d+)/g, (m, pre, repo, n) => `${pre}<a href="https://github.com/${repo}/issues/${n}">${repo}#${n}</a>`);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[Number(i)])}</code>`);
}

function slug(s) {
  return s.toLowerCase().replace(/[`*_]/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
}

function renderMarkdown(md, ctx) {
  const lines = md.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  const isTableSep = (l) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(l);
  const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
  const startsBlock = (j) => /^(#{1,6})\s|^\s*(```|~~~)|^\s*>|^\s*([-*+]|\d+[.)])\s+/.test(lines[j]) ||
    (lines[j].includes('|') && j + 1 < lines.length && isTableSep(lines[j + 1]));
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const fence = line.match(/^(\s*)(```+|~~~+)\s*(\S*)/);
    if (fence) {
      const close = fence[2]; const lang = fence[3]; const buf = []; i++;
      while (i < lines.length && !lines[i].trim().startsWith(close)) buf.push(lines[i++]);
      i++;
      out.push(`<pre class="code${lang ? ' lang-' + esc(lang) : ''}"><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const level = Math.min(6, h[1].length + 1); // the page owns <h1>, each document owns an <h2>
      out.push(`<h${level} id="${ctx.prefix}${slug(h[2])}">${inline(h[2], ctx)}</h${level}>`); i++; continue;
    }
    if (/^\s*(-\s*){3,}$|^\s*(\*\s*){3,}$/.test(line)) { out.push('<hr>'); i++; continue; }
    if (line.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = cells(line); i += 2; const rows = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) rows.push(cells(lines[i++]));
      out.push('<div class="table"><table><thead><tr>' + head.map((c) => `<th>${inline(c, ctx)}</th>`).join('') + '</tr></thead><tbody>' +
        rows.map((r) => '<tr>' + r.map((c) => `<td>${inline(c, ctx)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^\s*>/.test(line)) {
      const buf = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) buf.push(lines[i++].replace(/^\s*>\s?/, ''));
      const alert = buf[0] && buf[0].match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/);
      if (alert) buf.shift();
      out.push(`<blockquote${alert ? ` class="alert ${alert[1].toLowerCase()}"` : ''}>${renderMarkdown(buf.join('\n'), ctx)}</blockquote>`);
      continue;
    }
    if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) { i = renderList(lines, i, out, ctx); continue; }
    const buf = [];
    while (i < lines.length && lines[i].trim() && (buf.length === 0 || !startsBlock(i))) buf.push(lines[i++].trim());
    out.push(`<p>${buf.map((l) => inline(l, ctx)).join('\n')}</p>`);
  }
  return out.join('\n');
}

function renderList(lines, start, out, ctx) {
  const indentOf = (l) => l.match(/^\s*/)[0].length;
  const base = indentOf(lines[start]);
  const ordered = /^\s*\d+[.)]\s+/.test(lines[start]);
  const items = [];
  let i = start;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) {
      if (i + 1 < lines.length && lines[i + 1].trim() && (indentOf(lines[i + 1]) > base || /^\s*([-*+]|\d+[.)])\s+/.test(lines[i + 1]) && indentOf(lines[i + 1]) === base)) { i++; continue; }
      break;
    }
    const ind = indentOf(l);
    const m = l.match(/^\s*([-*+]|\d+[.)])\s+(.*)$/);
    if (ind === base && m) { items.push([m[2]]); i++; continue; }
    if (ind > base && items.length) { items[items.length - 1].push(l.slice(Math.min(ind, base + 2))); i++; continue; }
    break;
  }
  const tag = ordered ? 'ol' : 'ul';
  out.push(`<${tag}>` + items.map(([first, ...rest]) => {
    const task = first.match(/^\[( |x|X)\]\s+(.*)$/);
    const head = task ? `<span class="task ${task[1] === ' ' ? 'open' : 'done'}">${task[1] === ' ' ? '☐' : '☑'}</span> ${inline(task[2], ctx)}` : inline(first, ctx);
    const sub = rest.length ? renderMarkdown(rest.join('\n'), ctx) : '';
    return `<li${task ? ` class="task-item ${task[1] === ' ' ? 'open' : 'done'}"` : ''}>${head}${sub}</li>`;
  }).join('') + `</${tag}>`);
  return i;
}

// ---------- collect ----------
function collect() {
  const initiatives = [];
  let hidden = 0;
  for (const item of fs.readdirSync(INTENTS).sort()) {
    const dir = path.join(INTENTS, item);
    if (!fs.statSync(dir).isDirectory()) continue;
    const docs = {};
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
      const m = f.match(/^([\w-]+?)(\.pt-BR)?\.md$/);
      if (!m) continue;
      (docs[m[1]] = docs[m[1]] || {})[m[2] ? 'pt-BR' : 'en'] = parseFrontMatter(fs.readFileSync(path.join(dir, f), 'utf8'));
    }
    const leadName = DOC_ORDER.find((d) => docs[d] && docs[d].en && docs[d].en.data.stage);
    if (!leadName) { console.warn(`not published: ${item} has no lead file with a stage`); hidden++; continue; }
    const state = docs[leadName].en.data;
    if (state.visibility !== 'public') { hidden++; continue; } // private, or the field is missing: never published
    if (!STAGES.includes(state.stage)) throw new Error(`${item}: unknown stage "${state.stage}"`);
    const rank = (d) => { const r = DOC_ORDER.indexOf(d); return r < 0 ? 99 : r; };
    const order = Object.keys(docs).filter((d) => docs[d].en).sort((a, b) => rank(a) - rank(b));
    initiatives.push({ item, dir, state, leadName, docs, order });
  }
  return { initiatives, hidden };
}

function leadDoc(init, lang) { return init.docs[init.leadName][lang] || init.docs[init.leadName].en; }
function titleOf(init, lang) {
  const d = leadDoc(init, lang);
  if (d.data.title) return d.data.title;
  if (init.state.title && lang === 'en') return init.state.title;
  const h = d.body.match(/^#\s+(.*)$/m);
  const t = (h ? h[1] : init.item).replace(/^(Intent|Intenção|Study|Estudo|Milestone|Marco)\s*:\s*/i, '').replace(/`/g, '');
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function summaryOf(init, lang) {
  const d = leadDoc(init, lang);
  if (d.data.summary) return d.data.summary;
  const m = d.body.split('\n').find((l) => l.trim() && !/^(#|!|\||>|```|-|\*|\d+\.)/.test(l.trim()));
  return m ? m.replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').trim() : '';
}
const list = (v) => (Array.isArray(v) ? v : v ? [v] : []);
function refLink(ref) {
  const m = String(ref).match(/^([\w.-]+\/[\w.-]+)#(\d+)$/);
  if (m) return `<a href="https://github.com/${esc(m[1])}/issues/${m[2]}">${esc(ref.replace(/^eduardogalbiati\//, ''))}</a>`;
  if (/^https:\/\//.test(ref)) return `<a href="${esc(ref)}">${esc(ref.replace(/^https:\/\/(www\.)?github\.com\//, ''))}</a>`;
  return esc(ref);
}

// ---------- pages ----------
function page({ lang, title, rel, body, alt, home }) {
  const t = T[lang];
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'none'">
<title>${esc(title)}</title>
<link rel="stylesheet" href="${rel}assets/portal.css">
</head>
<body>
<header class="top"><a class="brand" href="${home}">${esc(CONFIG.title)}</a><span class="kicker">${esc(CONFIG.kicker[lang])}</span><a class="lang" href="${alt}" hreflang="${lang === 'en' ? 'pt-BR' : 'en'}">${t.other}</a></header>
<main>
${body}
</main>
<footer>${esc(t.note)} ${t.updated} ${new Date().toISOString().slice(0, 10)}.</footer>
</body>
</html>
`;
}

function badge(state, lang) {
  const t = T[lang];
  return `<span class="stage s-${state.stage}">${esc(t.stages[state.stage])}</span>` +
    (state.stage_guess === true ? ` <span class="guess" title="${esc(t.guess)}">? ${esc(t.guess)}</span>` : '');
}

function indexPage(initiatives, lang) {
  const t = T[lang];
  const rel = lang === 'en' ? '' : '../';
  const cols = STAGES.map((s) => {
    const items = initiatives.filter((x) => x.state.stage === s).sort((a, b) => b.item.localeCompare(a.item));
    const cards = items.map((x) => `<li class="card"><a href="i/${x.item}/index.html">${esc(titleOf(x, lang))}</a>
<span class="meta">${esc(x.item.slice(0, 10))} · ${esc(t.kind[x.state.kind] || x.state.kind || '')}${x.state.stage_guess === true ? ` · <span class="guess" title="${esc(t.guess)}">?</span>` : ''}</span>
<p>${esc(summaryOf(x, lang).slice(0, 200))}${summaryOf(x, lang).length > 200 ? '…' : ''}</p></li>`).join('\n');
    return `<section class="col s-${s}"><h3>${esc(t.stages[s])} <span class="count">${items.length}</span></h3><ul>${cards || `<li class="empty">${t.none}</li>`}</ul></section>`;
  }).join('\n');
  const body = `<section class="hero"><h1>${esc(CONFIG.title)}</h1><p class="tagline">${esc(CONFIG.tagline[lang])}</p><p>${esc(CONFIG.intro[lang])}</p></section>
<h2>${t.roadmap}</h2>
<div class="board">${cols}</div>`;
  return {
    file: path.join(OUT, lang === 'en' ? '' : 'pt-BR', 'index.html'),
    html: page({ lang, title: CONFIG.title, rel, body, home: 'index.html', alt: lang === 'en' ? 'pt-BR/index.html' : '../index.html' }),
  };
}

function initiativePage(init, lang) {
  const t = T[lang];
  const rel = lang === 'en' ? '../../' : '../../../';
  const assetBase = lang === 'en' ? '' : `../../../i/${init.item}/`;
  const s = init.state;
  const facts = [
    [t.stage, badge(s, lang)],
    [t.issues, list(s.issues).map(refLink).join(', ')],
    [t.prs, list(s.prs).map(refLink).join(', ')],
    [t.release, list(s.release).map(refLink).join(', ')],
    [t.roadmapItem, list(s.roadmap).map(esc).join(', ')],
  ].filter(([, v]) => v);
  const docsHtml = init.order.map((name) => {
    const d = init.docs[name][lang] || init.docs[name].en;
    const ctx = {
      prefix: `${name}-`,
      rewrite: (u) => {
        const own = u.match(/^(?:\.\/)?([\w-]+?)(?:\.pt-BR)?\.md(#.*)?$/);
        if (own && init.docs[own[1]]) return own[2] ? `#${own[1]}-${own[2].slice(1)}` : `#${own[1]}`;
        if (/^(images|mockups)\/[\w./-]+$/.test(u) && !u.includes('..')) return assetBase + u;
        const other = u.match(/^\.\.\/([\w-]+)\/[\w.-]*$/);
        if (other) return `../${other[1]}/index.html`;
        return null; // anything else (a path into the product repo, say) stays plain text
      },
    };
    const body = d.body.replace(/^\s*#\s+.*\n/, '');
    return `<section class="doc" id="${name}"><h2>${esc(t.docs[name] || name)}</h2>${renderMarkdown(body, ctx)}</section>`;
  }).join('\n');
  const toc = init.order.map((n) => `<a href="#${n}">${esc(t.docs[n] || n)}</a>`).join(' · ');
  const body = `<p class="crumb"><a href="../../index.html">← ${t.back}</a></p>
<h1>${esc(titleOf(init, lang))}</h1>
<dl class="facts">${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}</dl>
<nav class="toc">${t.documents}: ${toc}</nav>
${docsHtml}`;
  return {
    file: path.join(OUT, lang === 'en' ? '' : 'pt-BR', 'i', init.item, 'index.html'),
    html: page({
      lang, title: `${titleOf(init, lang)} · ${CONFIG.title}`, rel, body, home: '../../index.html',
      alt: lang === 'en' ? `../../pt-BR/i/${init.item}/index.html` : `../../../i/${init.item}/index.html`,
    }),
  };
}

// ---------- guard and write ----------
const LEAKS = [
  [/\/home\/[a-z_][\w-]*\//i, 'a home-folder path'],
  [/[A-Z]:\\Users\\|[A-Z]:\/Users\//i, 'a Windows user path'],
  [/\bgh[pousr]_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}/, 'a GitHub token'],
  [/\bsk-(ant-)?[A-Za-z0-9_-]{20,}/, 'an API key'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'a private key'],
];
function guard(file, text) {
  for (const [re, what] of LEAKS) {
    if (re.test(text)) throw new Error(`refusing to publish ${path.relative(ROOT, file)}: it contains ${what}. Mark the initiative private or redact it.`);
  }
}

function copyDir(from, to) {
  if (!fs.existsSync(from)) return [];
  const copied = [];
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from)) {
    const a = path.join(from, f); const b = path.join(to, f);
    if (fs.statSync(a).isDirectory()) copied.push(...copyDir(a, b)); else { fs.copyFileSync(a, b); copied.push(b); }
  }
  return copied;
}

function main() {
  const { initiatives, hidden } = collect();
  const pages = [];
  for (const lang of LANGS) {
    pages.push(indexPage(initiatives, lang));
    for (const init of initiatives) pages.push(initiativePage(init, lang));
  }
  for (const p of pages) guard(p.file, p.html);
  for (const init of initiatives) for (const sub of ['mockups']) {
    const dir = path.join(init.dir, sub);
    if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) guard(path.join(dir, f), fs.readFileSync(path.join(dir, f), 'utf8'));
  }
  fs.rmSync(OUT, { recursive: true, force: true });
  for (const p of pages) { fs.mkdirSync(path.dirname(p.file), { recursive: true }); fs.writeFileSync(p.file, p.html); }
  for (const init of initiatives) for (const sub of ['images', 'mockups']) copyDir(path.join(init.dir, sub), path.join(OUT, 'i', init.item, sub));
  copyDir(path.join(__dirname, 'assets'), path.join(OUT, 'assets'));
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
  const privateDir = path.join(ROOT, 'private', 'intents');
  const kept = fs.existsSync(privateDir) ? fs.readdirSync(privateDir).length : 0;
  console.log(`site: ${initiatives.length} public initiatives, ${pages.length} pages, ${hidden} in intents/ not published, ${kept} in private/ never read -> ${path.relative(ROOT, OUT) || '.'}`);
}

if (require.main === module) main();
module.exports = { parseFrontMatter, renderMarkdown };
