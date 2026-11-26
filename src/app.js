(function () {
'use strict';
/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fold = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
};
const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const sentence = s => { const t = s.toLowerCase(); return t.charAt(0).toUpperCase() + t.slice(1); };
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }
function copyText(text) {
  const fallback = () => { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } ta.remove(); toast(ok ? 'Copiado' : 'No se pudo copiar: seleccioná el texto y copialo a mano'); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => toast('Copiado al portapapeles'), fallback); else fallback();
}

/* ---------- índices ---------- */
const TITLE_FIX = { '6.8': 'Informes al Sistema Nacional de Trazabilidad (SNT)' };
const CAP_TITLE = {}; NORMA.caps.forEach(c => { CAP_TITLE[c.n] = sentence(c.t).replace('sospechas de medicamentos ilegítimos', 'sospechas de medicamentos ilegítimos'); });
const SECS = [];
NORMA.caps.forEach(c => c.secs.forEach(s => SECS.push({ id: s.id, t: TITLE_FIX[s.id] || s.t, cap: c.n, items: s.items })));
const SEC_ORDER = ['intro'].concat(SECS.map(s => s.id));
const secInfo = id => id === 'intro' ? { id: 'intro', t: 'Introducción, propósito y alcances', cap: 0 } : SECS.find(s => s.id === id);
const slug = id => 'sec-' + String(id).replace(/\./g, '-');
const fromSlug = h => h.replace(/^sec-/, '').replace(/-/g, '.');
const CHECKS = []; // {key, sec, cap, i, q, ref, ev, c}
SEC_ORDER.forEach(id => { const g = GUIA.secs[id]; if (g && g.check) g.check.forEach((c, i) => CHECKS.push({ key: id + '#' + i, sec: id, cap: secInfo(id).cap, i, q: c[0], ref: c[1], ev: c[2], c: c[3] })); });
const CRIT = { C: 'Crítico', M: 'Mayor', m: 'Menor' };
const ST = { C: 'Conforme', NC: 'No conforme', OBS: 'Observación', NA: 'No aplica' };

/* referencias → enlaces */
function refHTML(ref, prefix) {
  if (!ref) return '';
  const parts = String(ref).split('·').map(s => s.trim()).filter(Boolean);
  const html = parts.map(p => {
    const m = p.match(/^(\d+)\.(\d+)/);
    if (m && secInfo(m[1] + '.' + m[2])) return `<a class="ref" href="#${slug(m[1] + '.' + m[2])}">${esc((prefix || '') + p)}</a>`;
    if (/^\d+$/.test(p) && GUIA.caps[p]) return `<a class="ref" href="#cap-${p}">${esc('Cap. ' + p)}</a>`;
    if (/Art|Alcance|Definic|Propós|Introd/i.test(p)) return `<a class="ref" href="#texto">${esc(p)}</a>`;
    return `<span class="ref">${esc(p)}</span>`;
  }).join('');
  return `<span class="refs">${html}</span>`;
}

/* ---------- estado ---------- */
let audit = store.get('g2069-audit', { meta: { suc: 'CBA', fecha: new Date().toISOString().slice(0, 10), auditor: '', alcance: 'Todos los capítulos' }, items: {} });
const saveAudit = () => store.set('g2069-audit', audit);
let ruta = store.get('g2069-ruta', null);
let query = '';
let pendingScroll = null;
let examState = null, examPreset = null, simState = null, drill = null, tabSim = 'preg', confirmReset = false;
let chkFilter = { cap: 'all', st: 'all', c: 'all' };

/* ---------- iconos ---------- */
const I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7M9 8h3"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
  hash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 9h14M5 15h14M10 3L8 21M16 3l-2 18"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  badge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="5"/><path d="M8.5 12.5L7 21l5-3 5 3-1.5-8.5"/></svg>',
  quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5V14M12 17.5v.5"/></svg>',
  board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="1"/><path d="M8 20l4-4 4 4"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'
};

/* ---------- navegación lateral ---------- */
function renderNav(h) {
  const curCap = h.startsWith('cap-') ? +h.slice(4) : h.startsWith('sec-') ? (secInfo(fromSlug(h)) || {}).cap : null;
  const normaOpen = h === 'norma' || curCap !== null && curCap !== undefined;
  const a = (href, label, icon, extra) => `<a href="#${href}" class="${h === href ? 'on' : ''}">${icon || ''}<span>${label}</span>${extra || ''}</a>`;
  let caps = '';
  if (normaOpen) {
    caps = '<div class="sub">' + a('sec-intro', 'Introducción y alcances', '<span class="n">0</span>') +
      NORMA.caps.map(c => {
        let html = a('cap-' + c.n, GUIA.caps[c.n].short, `<span class="n">${c.n}</span>`);
        if (curCap === c.n) html += '<div class="sub">' + c.secs.map(s => a(slug(s.id), esc(TITLE_FIX[s.id] || s.t), `<span class="n">${s.id}</span>`)).join('') + '</div>';
        return html;
      }).join('') + '</div>';
  }
  $('#side').innerHTML = `<nav class="nav" aria-label="Secciones">
    <h4>La guía</h4>
    ${a('inicio', 'Inicio', I.home)}
    ${a('norma', 'La norma', I.layers)}${caps}
    ${a('texto', 'Texto oficial completo', I.doc)}
    ${a('glosario', 'Glosario', I.book)}
    ${a('numeros', 'Los números de la norma', I.hash)}
    <h4>Herramientas</h4>
    ${a('checklist', 'Checklist de auditoría', I.check)}
    ${a('mapa', 'Mapa de cumplimiento', I.grid)}
    ${a('simulacro', 'Simulacro de inspección', I.badge)}
    ${a('examen', 'Examen de práctica', I.quiz)}
    ${a('capacitacion', 'Capacitación', I.board)}
    ${a('plantillas', 'Plantillas', I.copy)}
  </nav>
  <p class="side-note">Guía de estudio basada en la Disp. ANMAT 2069/2018 (BPD). No es un documento oficial: ante dudas prevalece el texto del Boletín Oficial.</p>`;
}

/* ---------- vistas ---------- */
const crumbs = list => `<div class="crumbs"><a href="#inicio">Guía BPD 2069</a>${list.map(([t, h]) => `<span>›</span>${h ? `<a href="#${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`}`).join('')}</div>`;

function routeBanner(h) {
  if (!ruta) return '';
  const r = EXTRA.rutas.concat(EXTRA_RUTAS).find(x => x.id === ruta.id); if (!r) return '';
  const pasos = r.pasos.map(p => p.replace(/^sec-(.*)$/, (m, id) => slug(id)));
  const idx = pasos.indexOf(h);
  if (idx >= 0) ruta.step = idx;
  const step = ruta.step;
  return `<div class="route-banner no-print"><b>${esc(r.t)} · paso ${step + 1} de ${pasos.length}</b><span class="spacer"></span>
    ${step > 0 ? `<a class="btn sm" href="#${pasos[step - 1]}">Anterior</a>` : ''}
    ${step < pasos.length - 1 ? `<a class="btn sm pri" href="#${pasos[step + 1]}">Siguiente</a>` : `<button class="btn sm pri" data-act="ruta-fin">Terminar recorrido</button>`}
    <button class="btn sm" data-act="ruta-fin" aria-label="Salir del recorrido">Salir</button></div>`;
}
const EXTRA_RUTAS = [{ id: 'simular', t: 'Simular una inspección', d: 'Preguntas reales de inspector al azar y ejercicios de retiro, frío, ilegítimos y corte de energía.', pasos: ['simulacro'] }];

function viewInicio() {
  const capCount = n => NORMA.caps[n - 1].secs.reduce((a, s) => a + s.items.length, 0);
  const step = (id, t, href) => `<a class="fm-step" href="#${href}"><span class="mono">${id}</span><span>${t}</span></a>`;
  const pillar = n => `<a class="fm-pillar" href="#cap-${n}"><span class="mono">Cap. ${n} · ${capCount(n)} incisos</span>${GUIA.caps[n].short}</a>`;
  const loop = n => `<a class="fm-loop" href="#cap-${n}"><span class="mono">Cap. ${n} · ${capCount(n)} incisos</span>${GUIA.caps[n].short}</a>`;
  const allR = EXTRA.rutas.concat(EXTRA_RUTAS);
  return `<div class="wrap wide">
  <div class="head"><span class="eyebrow">Disposición ANMAT 2069/2018 · Buenas Prácticas de Distribución</span>
  <h1>La norma de un vistazo</h1>
  <p class="lead">El recorrido del medicamento por la droguería, apoyado en cinco capítulos de base y vigilado por tres que controlan y corrigen. Tocá cualquier bloque para entrar.</p></div>
  <div class="card flowmap">
    <div class="fm-in"><b>ENTRA</b>Medicamento con registro, de un proveedor habilitado y evaluado ${refHTML('2.2.3 · 2.3.1')}</div>
    <span class="fm-label">El recorrido · capítulos 6 y 10</span>
    <div class="fm-flow">${step('6.2', 'Recepción', 'sec-6-2')}${step('6.3', 'Almacenamiento', 'sec-6-3')}${step('6.5 · 6.6', 'Preparación y frío', 'sec-6-5')}${step('6.7', 'Despacho', 'sec-6-7')}${step('6.8', 'Informe al SNT', 'sec-6-8')}${step('10', 'Transporte', 'cap-10')}</div>
    <div class="fm-out"><b>SALE</b>A un destinatario habilitado, en su domicilio habilitado, con remito completo ${refHTML('6.7.1 · 10.2.3')}</div>
    <span class="fm-label">Lo que controla y corrige</span>
    <div class="fm-side">${loop(7)}${loop(8)}${loop(9)}</div>
    <span class="fm-label">La base</span>
    <div class="fm-base">${pillar(1)}${pillar(2)}${pillar(3)}${pillar(4)}${pillar(5)}</div>
    <p class="fm-cap">Anexo I: 10 capítulos, 42 apartados, 200 incisos y 25 definiciones.</p>
  </div>
  <div class="block"><h2>¿Qué venís a hacer hoy?</h2><p class="muted small">Elegí un recorrido: te lleva paso a paso por las pantallas de la guía.</p>
  <div class="routes">${allR.map(r => `<button class="route" data-act="ruta" data-id="${r.id}"><b>${esc(r.t)}</b><p>${esc(r.d)}</p><span class="go">Empezar · ${r.pasos.length} ${r.pasos.length === 1 ? 'paso' : 'pasos'}</span></button>`).join('')}</div></div>
  <details class="sec"><summary>Lo básico</summary><div class="in">${basicoHTML()}</div></details>
  <details class="sec"><summary>Resumen para la dirección</summary><div class="in">${EXTRA.direccion.map(([t, l]) => `<h3>${esc(t)}</h3><ul class="list">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</div></details>
  <div class="block"><div class="row"><h2>Los números de la norma</h2><span class="spacer"></span><a class="btn sm" href="#numeros">Ver los 15</a></div>
  <div class="nums">${EXTRA.numeros.slice(0, 6).map(numCard).join('')}</div></div>
  </div>`;
}
const basicoHTML = () => EXTRA.basico.map(([t, d]) => `<div><h3>${esc(t)}</h3><p class="small" style="margin-top:4px">${esc(d)}</p></div>`).join('');
const numCard = ([n, d, r]) => `<div class="card num-card"><span class="big">${esc(n)}</span><p>${esc(d)}</p>${refHTML(r)}</div>`;

function viewBasico() {
  return `<div class="wrap">${crumbs([['Lo básico']])}<div class="head"><span class="eyebrow">Antes de empezar</span><h1>Lo básico</h1><p class="lead">Qué es la 2069, a quién alcanza, cómo está armada y cómo se lee.</p></div>
  <div class="card card-pad block">${basicoHTML()}</div>
  <details class="sec" open><summary>Resumen para la dirección</summary><div class="in">${EXTRA.direccion.map(([t, l]) => `<h3>${esc(t)}</h3><ul class="list">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</div></details></div>`;
}

function viewNumeros() {
  return `<div class="wrap wide">${crumbs([['Los números de la norma']])}<div class="head"><span class="eyebrow">Plazos, frecuencias y mínimos</span><h1>Los números de la norma</h1><p class="lead">Lo que conviene saber de memoria: el inspector los pregunta y son los hallazgos más fáciles de evitar.</p></div>
  <div class="nums">${EXTRA.numeros.map(numCard).join('')}</div></div>`;
}

function viewNorma() {
  return `<div class="wrap">${crumbs([['La norma']])}<div class="head"><h1>La norma</h1><p class="lead">Elegí un capítulo y después el apartado que necesitás.</p></div>
  <div class="card"><div class="card-pad" style="padding-bottom:6px"><a href="#sec-intro" style="text-decoration:none;color:inherit"><h3>Introducción, propósito y alcances</h3></a></div></div>
  ${NORMA.caps.map(c => `<div class="card"><div class="card-pad" style="padding-bottom:8px"><a href="#cap-${c.n}" style="text-decoration:none;color:inherit" class="row"><span class="mono muted">Capítulo ${c.n}</span><h3>${esc(CAP_TITLE[c.n])}</h3></a></div>
  <div class="seclist">${c.secs.map(s => secRow(s.id)).join('')}</div></div>`).join('')}</div>`;
}
function secRow(id) {
  const g = GUIA.secs[id] || {}; const s = secInfo(id);
  const nC = (g.check || []).filter(x => x[3] === 'C').length;
  return `<a href="#${slug(id)}"><span class="mono">${id}</span><span>${esc(s.t)}</span><span class="badges">${nC ? `<span class="badge b-C">${nC} crítico${nC > 1 ? 's' : ''}</span>` : ''}</span></a>`;
}

function viewCap(n) {
  const c = NORMA.caps[n - 1], g = GUIA.caps[n]; if (!c) return viewNotFound();
  return `<div class="wrap">${crumbs([['La norma', 'norma'], ['Capítulo ' + n]])}
  <div class="head"><span class="eyebrow">Corresponde al capítulo ${n} del Anexo I</span><h1>${esc(CAP_TITLE[n])}</h1><p class="lead">${esc(g.resumen)}</p></div>
  <div class="cap-band"><span class="bignum">${String(n).padStart(2, '0')}</span><div><span class="lema">${esc(g.lema)}</span><p>${esc(g.intro)}</p></div></div>
  <div class="card card-pad model"><span class="eyebrow">Así se resuelve en una droguería modelo</span><ul>${g.ejemplo.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
  <div class="card card-pad block"><h2>De qué se trata, paso a paso</h2><div class="steps">${g.pasos.map((p, i) => `<div class="step"><span class="dot">${i + 1}</span><div class="body"><div class="row"><span class="mono muted small">${esc(p.ref)}</span></div><h3>${esc(p.t)}</h3>
  <dl><dt>Produce</dt><dd>${esc(p.produce)}</dd><dt>Quién</dt><dd>${esc(p.quien)}</dd><dt>Evidencia</dt><dd>${esc(p.evid)} ${refHTML(p.ref, 'Norma ')}</dd></dl></div></div>`).join('')}</div>
  <span class="fm-label">Sale hacia otros capítulos</span><div class="outs">${g.sale.map(o => `<div class="out">${esc(o.t)}<small>sale de ${esc(o.de)}</small>${refHTML(o.ref)}</div>`).join('')}</div></div>
  <div class="card card-pad block"><h2>${esc(g.flujo.titulo)}</h2><div class="flow">${g.flujo.pasos.map((p, i) => `<div class="fs"><span class="k">${i + 1}</span><div>${esc(p[0])} ${refHTML(p[1])}</div></div>`).join('')}
  <div class="q"><b>${esc(g.flujo.pregunta)}</b><div class="opts"><span class="opt"><b>SÍ</b>${esc(g.flujo.si)}</span><span class="opt"><b>NO</b>${esc(g.flujo.no)}</span></div></div></div></div>
  <div class="act"><span class="eyebrow">Actividad</span><p>${esc(g.actividad.q)}</p><div><button class="btn sm" data-act="toggle-ans">Ver respuesta</button></div><div class="ans" hidden>${esc(g.actividad.a)}</div></div>
  <div class="block"><h2>Apartados de este capítulo</h2><div class="card seclist">${c.secs.map(s => secRow(s.id)).join('')}</div></div>
  <div class="row no-print"><a class="btn" href="#texto" data-act="goto-text" data-target="c-${n}">Leer el capítulo en el texto oficial</a><button class="btn" data-act="clase" data-caps="${n}">Dar este capítulo como clase</button><button class="btn" data-act="examen-cap" data-cap="${n}">Examen del capítulo</button></div>
  <div class="pager">${n > 1 ? `<a href="#cap-${n - 1}"><small>Capítulo anterior</small>${esc(GUIA.caps[n - 1].short)}</a>` : '<span></span>'}${n < 10 ? `<a class="next" href="#cap-${n + 1}"><small>Capítulo siguiente</small>${esc(GUIA.caps[n + 1].short)}</a>` : ''}</div></div>`;
}

function officialItems(id) {
  if (id === 'intro') return NORMA.intro.map(b => `<div class="it"><span class="num">${esc(b.t)}</span><div>${b.p.map(esc).join('<br>')}</div></div>`).join('');
  return secInfo(id).items.map(it => `<div class="it${/\.[a-z]$/.test(it.n) ? ' sub' : ''}"><span class="num">${esc(it.n || '—')}</span><div>${esc(it.x)}</div></div>`).join('');
}

function checkItemHTML(ch, compact) {
  const st = (audit.items[ch.key] || {}).s || '';
  const note = (audit.items[ch.key] || {}).n || '';
  const showNote = st === 'NC' || st === 'OBS' || note;
  return `<div class="chk-item" data-key="${esc(ch.key)}">
    <div class="chk-q">${esc(ch.q)} ${refHTML(ch.ref, 'Norma ')}</div>
    <div class="row"><span class="badge b-${ch.c}">${CRIT[ch.c]}</span><span class="chk-ev">Evidencia: ${esc(ch.ev)}</span></div>
    <div class="row"><div class="seg" role="group" aria-label="Resultado">${['C', 'NC', 'OBS', 'NA'].map(s => `<button class="s-${s}" aria-pressed="${st === s}" data-act="chk" data-key="${esc(ch.key)}" data-s="${s}">${ST[s]}</button>`).join('')}</div>${compact ? `<a class="ref" href="#${slug(ch.sec)}">${ch.sec}</a>` : ''}</div>
    ${showNote ? `<textarea class="chk-note" id="note-${esc(ch.key.replace(/[#.]/g, '_'))}" data-key="${esc(ch.key)}" placeholder="Hallazgo: hecho objetivo y evidencia (lo que viste, dónde, cuándo)">${esc(note)}</textarea>` : ''}
  </div>`;
}

function viewSec(id) {
  const s = secInfo(id), g = GUIA.secs[id]; if (!s || !g) return viewNotFound();
  const idx = SEC_ORDER.indexOf(id); const prev = SEC_ORDER[idx - 1], next = SEC_ORDER[idx + 1];
  const checks = CHECKS.filter(c => c.sec === id);
  const cnt = k => checks.filter(c => c.c === k).length;
  const capLink = s.cap ? [['Capítulo ' + s.cap, 'cap-' + s.cap]] : [];
  const lst = arr => `<ul class="list">${arr.map(x => `<li>${esc(x[0])} ${refHTML(x[1], 'Norma ')}</li>`).join('')}</ul>`;
  return `<div class="wrap">${crumbs([['La norma', 'norma']].concat(capLink, [[id === 'intro' ? 'Introducción' : id]]))}
  <div class="head"><span class="eyebrow">${id === 'intro' ? 'Corresponde a la introducción del Anexo I' : 'Corresponde al apartado ' + id + ' del Anexo I'}</span><h1>${esc(s.t)}</h1>
  <div class="badges">${['C', 'M', 'm'].filter(k => cnt(k)).map(k => `<span class="badge b-${k}">${cnt(k)} ${CRIT[k].toLowerCase()}${cnt(k) > 1 ? (k === 'M' ? 'es' : 's') : ''}</span>`).join('')}${g.iso ? `<span class="badge b-iso">Puente ISO 9001:2015 · ${esc(g.iso)}</span>` : ''}</div></div>
  <div class="key"><span class="eyebrow">Idea clave</span><p>${esc(g.idea)}</p></div>
  <p class="why"><b>Por qué existe:</b> ${esc(g.porque)}</p>
  <details class="sec" open><summary>Texto oficial</summary><div class="in"><div class="official"><span class="official-tag">Disp. ANMAT 2069/2018 · Anexo I${id === 'intro' ? '' : ' · ' + id}</span>${officialItems(id)}</div>
  <div><a class="btn sm" href="#texto" data-act="goto-text" data-target="${id === 'intro' ? 'intro' : 's-' + id}">Ver en el texto completo</a></div></div></details>
  ${g.pide ? `<details class="sec" open><summary>Qué pide, en palabras simples</summary><div class="in">${lst(g.pide)}</div></details>` : ''}
  ${g.evid ? `<details class="sec" open><summary>Cómo se evidencia</summary><div class="in">${lst(g.evid)}</div></details>` : ''}
  ${checks.length ? `<details class="sec" open><summary>Checklist (${checks.length})</summary><div class="in" style="padding:0"><div>${checks.map(c => checkItemHTML(c)).join('')}</div><p class="note" style="padding:0 18px 14px">Lo que marques acá se guarda en el <a href="#checklist">Checklist de auditoría</a> de este navegador.</p></div></details>` : ''}
  ${g.preg ? `<details class="sec" open><summary>Qué pregunta el inspector</summary><div class="in">${lst(g.preg)}</div></details>` : ''}
  ${g.err ? `<details class="sec" open><summary>Errores típicos y hallazgos frecuentes</summary><div class="in">${lst(g.err)}</div></details>` : ''}
  ${g.ej ? `<details class="sec" open><summary>Para aplicarlo</summary><div class="in"><span class="eyebrow">Ejemplo en una droguería</span><p>${esc(g.ej)}</p>${g.dt ? `<span class="eyebrow">Para la Dirección Técnica</span><p>${esc(g.dt)}</p>` : ''}</div></details>` : ''}
  ${g.con ? `<div class="block"><h2>Se conecta con</h2><div class="card seclist">${g.con.map(([cid, why]) => { const ci = secInfo(cid); return ci ? `<a href="#${slug(cid)}"><span class="mono">${cid}</span><span>${esc(ci.t)}<br><span class="small muted">${esc(why)}</span></span><span></span></a>` : ''; }).join('')}</div></div>` : ''}
  <div class="pager">${prev ? `<a href="#${slug(prev)}"><small>Anterior · ${prev}</small>${esc(secInfo(prev).t)}</a>` : '<span></span>'}${next ? `<a class="next" href="#${slug(next)}"><small>Siguiente · ${next}</small>${esc(secInfo(next).t)}</a>` : ''}</div></div>`;
}

function viewTexto() {
  const pre = NORMA.pre; const iDisp = pre.findIndex(x => /^D I S P O N E/.test(x));
  const vistos = pre.slice(0, iDisp), resto = pre.slice(iDisp);
  return `<div class="wrap">${crumbs([['Texto oficial completo']])}
  <div class="head"><span class="eyebrow">DI-2018-2069-APN-ANMAT#MS · 5 de marzo de 2018</span><h1>Texto oficial de la Disposición 2069/2018</h1>
  <p class="lead">Transcripción completa de la disposición y de su Anexo I (IF-2018-09014689-APN-DVPS#ANMAT). Ante cualquier diferencia, prevalece el texto publicado en el Boletín Oficial.</p></div>
  <div class="card card-pad"><span class="fm-label">Ir a</span><div class="row" style="margin-top:8px"><button class="btn sm" data-act="scroll" data-target="disp">Disposición</button><button class="btn sm" data-act="scroll" data-target="intro">Introducción</button>${NORMA.caps.map(c => `<button class="btn sm" data-act="scroll" data-target="c-${c.n}">Cap. ${c.n}</button>`).join('')}<button class="btn sm" data-act="scroll" data-target="defs">Definiciones</button></div></div>
  <details class="sec"><summary>Visto y considerando</summary><div class="in"><div class="official">${vistos.map(p => `<p>${esc(p)}</p>`).join('')}</div></div></details>
  <section id="disp" class="block"><h2>Disposición</h2><div class="official">${resto.map(p => `<p>${/^ART/.test(p) ? `<b>${esc(p.split(/[.-]\s/)[0])}.</b> ${esc(p.slice(p.split(/[.-]\s/)[0].length + 1).trim())}` : esc(p)}</p>`).join('')}</div></section>
  <section id="intro" class="block"><h2>Anexo I · Buenas Prácticas de Distribución de Medicamentos</h2><div class="official">${NORMA.intro.map(b => `<p><b>${esc(b.t)}.</b> ${b.p.map(esc).join(' ')}</p>`).join('')}</div></section>
  ${NORMA.caps.map(c => `<section id="c-${c.n}" class="block"><div class="row"><h2>Capítulo ${c.n} · ${esc(CAP_TITLE[c.n])}</h2><span class="spacer"></span><a class="btn sm no-print" href="#cap-${c.n}">Ver en la guía</a></div>
    ${c.secs.map(s => `<div id="s-${s.id}" class="official"><div class="row"><b class="mono">${s.id}</b><b>${esc(TITLE_FIX[s.id] || s.t)}</b><span class="spacer"></span><a class="ref no-print" href="#${slug(s.id)}">Guía</a></div>${s.items.map(it => `<div class="it${/\.[a-z]$/.test(it.n) ? ' sub' : ''}" id="n-${esc(it.n)}"><span class="num">${esc(it.n)}</span><div>${esc(it.x)}</div></div>`).join('')}</div>`).join('')}</section>`).join('')}
  <section id="defs" class="block"><h2>Definiciones</h2><div class="official">${NORMA.defs.map(d => d.term ? `<p><b>${esc(d.term)}:</b> ${esc(d.def)}</p>` : `<p><i>${esc(d.def)}</i></p>`).join('')}</div></section></div>`;
}

function glossaryList() {
  const off = NORMA.defs.filter(d => d.term).map(d => ({ t: sentence(d.term).replace('(bpd)', '(BPD)'), ref: 'Definiciones', d: d.def, off: true }));
  const ex = EXTRA.glosario.map(([t, r, d]) => ({ t, ref: r, d, off: false }));
  return off.concat(ex).sort((a, b) => fold(a.t).localeCompare(fold(b.t)));
}
function viewGlosario() {
  const all = glossaryList();
  return `<div class="wrap">${crumbs([['Glosario']])}<div class="head"><h1>Glosario</h1><p class="lead">${all.length} términos: las 25 definiciones oficiales del Anexo I, textuales, y los términos de uso diario que la norma usa sin definir.</p></div>
  <div class="field"><label for="gl-q">Buscar un término</label><input id="gl-q" type="search" placeholder="Ej.: cuarentena, calibración, SNT" data-act="gl-filter"></div>
  <div class="block" id="gl-list">${all.map(x => `<div class="card card-pad gl-item" data-t="${esc(fold(x.t + ' ' + x.d))}"><div class="row"><h3>${esc(x.t)}</h3>${x.off ? '<span class="badge b-ok">Definición oficial</span>' : '<span class="badge b-iso">No lo define la norma</span>'}</div><p class="small" style="margin-top:6px">${esc(x.d)}</p><div style="margin-top:6px">${refHTML(x.off ? 'Definiciones' : x.ref, x.off ? '' : 'Norma ')}</div></div>`).join('')}</div></div>`;
}

/* ---------- checklist ---------- */
function auditStats(list) {
  list = list || CHECKS; const r = { tot: list.length, C: 0, NC: 0, OBS: 0, NA: 0, done: 0, ncCrit: 0 };
  list.forEach(c => { const s = (audit.items[c.key] || {}).s; if (s) { r[s]++; r.done++; if (s === 'NC' && c.c === 'C') r.ncCrit++; } });
  const base = r.C + r.NC + r.OBS; r.pct = base ? Math.round((r.C + r.OBS * 0.5) / base * 100) : null; return r;
}
function kpisHTML() {
  const r = auditStats();
  return `<div class="kpis"><div class="card kpi"><b>${r.done}/${r.tot}</b><span>Ítems evaluados</span></div><div class="card kpi"><b style="color:var(--ok)">${r.C}</b><span>Conformes</span></div><div class="card kpi"><b style="color:var(--crit)">${r.NC}</b><span>No conformes (${r.ncCrit} críticos)</span></div><div class="card kpi"><b style="color:var(--major)">${r.OBS}</b><span>Observaciones</span></div><div class="card kpi"><b>${r.pct == null ? '—' : r.pct + '%'}</b><span>Cumplimiento</span></div></div>
  <div class="progress" aria-label="Avance"><span style="width:${Math.round(r.done / r.tot * 100)}%"></span></div>`;
}
function viewChecklist() {
  const m = audit.meta; const f = chkFilter;
  const list = CHECKS.filter(c => (f.cap === 'all' || String(c.cap) === f.cap) && (f.c === 'all' || c.c === f.c) && (f.st === 'all' || (f.st === 'pend' ? !(audit.items[c.key] || {}).s : (audit.items[c.key] || {}).s === f.st)));
  const bySec = {}; list.forEach(c => (bySec[c.sec] = bySec[c.sec] || []).push(c));
  return `<div class="wrap">${crumbs([['Checklist de auditoría']])}
  <div class="head"><h1>Checklist de auditoría</h1><p class="lead">${CHECKS.length} ítems de los 10 capítulos, con la evidencia a pedir y una criticidad orientativa. Sirve como instrumento escrito de autoinspección (9.2.3). Se guarda solo en este navegador.</p></div>
  <div class="card card-pad block"><div class="meta-grid">
    <div class="field"><label for="m-suc">Sucursal</label><select id="m-suc" data-meta="suc">${['CBA', 'RIO4', 'VME', 'Otra'].map(s => `<option ${m.suc === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
    <div class="field"><label for="m-fecha">Fecha</label><input id="m-fecha" type="date" data-meta="fecha" value="${esc(m.fecha)}"></div>
    <div class="field"><label for="m-aud">Auditor/es</label><input id="m-aud" data-meta="auditor" value="${esc(m.auditor)}" placeholder="Nombre y sector"></div>
    <div class="field"><label for="m-alc">Alcance</label><input id="m-alc" data-meta="alcance" value="${esc(m.alcance)}"></div></div>
    <div id="kpis">${kpisHTML()}</div>
    <div class="row no-print"><button class="btn pri" data-act="copy-report">Copiar informe</button>${inFrame ? '' : '<button class="btn" data-act="print">Imprimir</button>'}<a class="btn" href="#mapa">Ver mapa</a><span class="spacer"></span><button class="btn danger" data-act="reset-ask">Nueva auditoría</button></div>
    ${confirmReset ? `<div class="confirm"><span>Se borran todas las respuestas y notas de esta auditoría. ¿Seguro?</span><button class="btn sm danger" data-act="reset-yes">Sí, empezar de cero</button><button class="btn sm" data-act="reset-no">Cancelar</button></div>` : ''}
  </div>
  <div class="row no-print">
    <div class="field"><label for="f-cap">Capítulo</label><select id="f-cap" data-filter="cap"><option value="all">Todos</option>${NORMA.caps.map(c => `<option value="${c.n}" ${f.cap == c.n ? 'selected' : ''}>${c.n} · ${esc(GUIA.caps[c.n].short)}</option>`).join('')}</select></div>
    <div class="field"><label for="f-st">Estado</label><select id="f-st" data-filter="st">${[['all', 'Todos'], ['pend', 'Pendientes'], ['NC', 'No conformes'], ['OBS', 'Observaciones'], ['C', 'Conformes'], ['NA', 'No aplica']].map(([v, t]) => `<option value="${v}" ${f.st === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
    <div class="field"><label for="f-c">Criticidad</label><select id="f-c" data-filter="c">${[['all', 'Todas'], ['C', 'Crítico'], ['M', 'Mayor'], ['m', 'Menor']].map(([v, t]) => `<option value="${v}" ${f.c === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
  </div>
  ${Object.keys(bySec).length ? Object.keys(bySec).map(id => `<div class="card"><div class="card-pad" style="padding-bottom:4px"><a href="#${slug(id)}" style="text-decoration:none;color:inherit" class="row"><span class="mono muted">${id}</span><h3>${esc(secInfo(id).t)}</h3></a></div><div>${bySec[id].map(c => checkItemHTML(c)).join('')}</div></div>`).join('') : '<p class="muted">No hay ítems con estos filtros.</p>'}
  <p class="note">Criticidad orientativa: Crítico = afecta directamente la calidad del producto, la legitimidad o la seguridad del paciente; Mayor = falla del sistema que puede llevar a un crítico; Menor = desvío puntual sin impacto directo. No es una clasificación oficial de ANMAT.</p></div>`;
}
function reportText() {
  const m = audit.meta, r = auditStats();
  const lines = [`INFORME DE AUTOINSPECCIÓN — BPD Disp. ANMAT 2069/2018`, `Sucursal: ${m.suc}   Fecha: ${m.fecha}`, `Auditor/es: ${m.auditor || '[completar]'}`, `Alcance: ${m.alcance}`, '', `RESUMEN`, `Ítems evaluados: ${r.done} de ${r.tot}   Conformes: ${r.C}   No conformes: ${r.NC} (${r.ncCrit} críticos)   Observaciones: ${r.OBS}   N/A: ${r.NA}`, `Cumplimiento: ${r.pct == null ? '—' : r.pct + '%'} (Conforme = 1; Observación = 0,5; No conforme = 0; N/A excluido)`, '', 'CUMPLIMIENTO POR CAPÍTULO'];
  NORMA.caps.forEach(c => { const s = auditStats(CHECKS.filter(x => x.cap === c.n)); if (s.done) lines.push(`Cap. ${c.n} ${GUIA.caps[c.n].short}: ${s.pct == null ? '—' : s.pct + '%'} (${s.done}/${s.tot} evaluados, ${s.NC} NC, ${s.OBS} obs.)`); });
  const sect = (st, title) => { const l = CHECKS.filter(c => (audit.items[c.key] || {}).s === st); if (!l.length) return; lines.push('', title); l.sort((a, b) => 'CMm'.indexOf(a.c) - 'CMm'.indexOf(b.c)).forEach((c, i) => { lines.push(`${i + 1}. [${CRIT[c.c]}] ${c.ref} — ${c.q}`); const n = (audit.items[c.key] || {}).n; lines.push(`   Hallazgo: ${n || '[describir hecho objetivo y evidencia]'}`); }); };
  sect('NC', 'NO CONFORMIDADES (abrir RNC por cada una)'); sect('OBS', 'OBSERVACIONES');
  lines.push('', 'Distribución: Dirección Técnica y responsables de área (9.2.4).', 'Firma auditor: ____________   Recibido DT: ____________');
  return lines.join('\n');
}

function viewMapa() {
  const r = auditStats();
  const tile = id => { const l = CHECKS.filter(c => c.sec === id); if (!l.length) return ''; const s = auditStats(l); let cls = ''; if (s.NC) cls = 't-nc'; else if (s.OBS || (s.done && s.done < s.tot)) cls = 't-part'; else if (s.done === s.tot) cls = 't-ok'; return `<a class="tile ${cls}" href="#${slug(id)}" title="${esc(secInfo(id).t)}">${id}<small>${s.done}/${s.tot}</small></a>`; };
  return `<div class="wrap wide">${crumbs([['Mapa de cumplimiento']])}<div class="head"><h1>Mapa de cumplimiento</h1><p class="lead">Cada casilla es un apartado con checklist. El color sale de lo que marcaste en el checklist de la auditoría en curso (${esc(audit.meta.suc)}, ${esc(audit.meta.fecha)}).</p></div>
  ${kpisHTML()}
  <div class="legend"><span><i></i>Sin evaluar</span><span><i style="background:var(--ok-soft);border-color:var(--ok)"></i>Todo conforme</span><span><i style="background:var(--major-soft);border-color:var(--major)"></i>Parcial u observaciones</span><span><i style="background:var(--crit-soft);border-color:var(--crit)"></i>Con no conformidades</span></div>
  <div class="card card-pad map">${NORMA.caps.map(c => { const s = auditStats(CHECKS.filter(x => x.cap === c.n)); return `<div class="map-cap"><div class="t"><a href="#cap-${c.n}" style="color:inherit;text-decoration:none">${c.n} · ${esc(GUIA.caps[c.n].short)}</a><br><span class="small muted">${s.pct == null ? 'sin evaluar' : s.pct + '% de cumplimiento'}</span></div><div class="tiles">${c.secs.map(x => tile(x.id)).join('')}</div></div>`; }).join('')}</div>
  <div class="row"><a class="btn pri" href="#checklist">Ir al checklist</a><button class="btn" data-act="copy-report">Copiar informe</button></div></div>`;
}

/* ---------- simulacro ---------- */
function viewSimulacro() {
  const tabs = `<div class="tabs" role="tablist"><button role="tab" aria-selected="${tabSim === 'preg'}" data-act="tab-sim" data-t="preg">Preguntas del inspector</button><button role="tab" aria-selected="${tabSim === 'ejer'}" data-act="tab-sim" data-t="ejer">Ejercicios operativos</button></div>`;
  let body = '';
  if (tabSim === 'preg') {
    if (!simState) body = `<div class="card card-pad block"><p>El inspector pide evidencia al azar, como en una inspección real. Para cada pedido, pensá qué mostrarías; después mirá lo que se espera y marcá con honestidad si hoy lo tenés.</p>
      <div class="row"><div class="field"><label for="sim-n">Cantidad de pedidos</label><select id="sim-n">${[10, 15, EXTRA.escenarios.length].map(n => `<option value="${n}">${n === EXTRA.escenarios.length ? 'Todos (' + n + ')' : n}</option>`).join('')}</select></div></div>
      <div><button class="btn pri" data-act="sim-start">Empezar simulacro</button></div></div>`;
    else if (simState.i < simState.list.length) {
      const e = simState.list[simState.i];
      body = `<div class="card qcard"><div class="row"><span class="mono muted small">Pedido ${simState.i + 1} de ${simState.list.length}</span><span class="spacer"></span>${refHTML(e[1], 'Norma ')}</div>
      <span class="eyebrow">El inspector dice</span><p class="say">«${esc(e[0])}»</p>
      ${simState.shown ? `<div class="reveal"><div><b>Qué se espera ver:</b> ${esc(e[2])}</div><div><b>Señal de alarma:</b> ${esc(e[3])}</div></div><div class="row"><button class="btn" style="border-color:var(--ok)" data-act="sim-mark" data-v="ok">Lo tengo</button><button class="btn" style="border-color:var(--major)" data-act="sim-mark" data-v="par">Parcial</button><button class="btn" style="border-color:var(--crit)" data-act="sim-mark" data-v="no">No lo tengo</button></div>` : `<div><button class="btn pri" data-act="sim-show">Ver qué hay que mostrar</button></div>`}</div>`;
    } else {
      const ok = simState.res.filter(x => x.v === 'ok').length, par = simState.res.filter(x => x.v === 'par').length, n = simState.res.length;
      const gaps = simState.res.filter(x => x.v !== 'ok');
      body = `<div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div class="card kpi"><b>${Math.round((ok + par * .5) / n * 100)}%</b><span>Preparación</span></div><div class="card kpi"><b style="color:var(--ok)">${ok}</b><span>Lo tengo</span></div><div class="card kpi"><b style="color:var(--major)">${par}</b><span>Parcial</span></div><div class="card kpi"><b style="color:var(--crit)">${n - ok - par}</b><span>No lo tengo</span></div></div>
      ${gaps.length ? `<div class="card"><div class="card-pad"><h2>Brechas a cerrar antes de la inspección</h2></div>${gaps.map(g => `<div class="chk-item"><div class="row"><span class="badge ${g.v === 'no' ? 'b-C' : 'b-M'}">${g.v === 'no' ? 'No lo tengo' : 'Parcial'}</span>${refHTML(g.e[1], 'Norma ')}</div><div class="chk-q">${esc(g.e[0])}</div><div class="chk-ev">Preparar: ${esc(g.e[2])}</div></div>`).join('')}</div>` : '<p>Sin brechas en este simulacro.</p>'}
      <div class="row"><button class="btn pri" data-act="sim-copy">Copiar resultado</button><button class="btn" data-act="sim-reset">Hacer otro simulacro</button></div>`;
    }
  } else {
    if (!drill) body = `<p class="muted">Ejercicios para probar los procedimientos de contingencia y el retiro de mercado, con cronómetro, pasos con hora y acta para copiar.</p><div class="routes">${EXTRA.simulacros.map(d => `<button class="route" data-act="drill" data-id="${d.id}"><b>${esc(d.t)}</b><p>${esc(d.freq)}</p><span class="go">${esc(d.ref)}</span></button>`).join('')}</div>`;
    else {
      const d = EXTRA.simulacros.find(x => x.id === drill.id);
      body = `<div class="card card-pad block"><div class="row"><h2>${esc(d.t)}</h2><span class="spacer"></span><button class="btn sm" data-act="drill-close">Volver</button></div>
      <p class="small">${esc(d.freq)} · ${refHTML(d.ref, 'Norma ')}</p><p class="small"><b>Metas:</b> ${esc(d.meta)}</p>
      <div class="row"><span class="timer" id="drill-timer">${fmtTime(drillElapsed())}</span><span class="spacer"></span>${drill.start && !drill.end ? '<button class="btn" data-act="drill-stop">Detener</button>' : `<button class="btn pri" data-act="drill-start">${drill.start ? 'Reiniciar' : 'Iniciar cronómetro'}</button>`}</div>
      <div>${d.pasos.map((p, i) => `<label class="drill-step"><input type="checkbox" data-act="drill-step" data-i="${i}" ${drill.steps[i] ? 'checked' : ''}><span>${esc(p)}</span><span class="stamp">${drill.steps[i] ? fmtTime(drill.steps[i]) : ''}</span></label>`).join('')}</div>
      <div class="field"><label for="drill-notes">Notas y dificultades</label><textarea id="drill-notes" class="chk-note" style="min-height:80px" data-act="drill-notes">${esc(drill.notes)}</textarea></div>
      <div><button class="btn pri" data-act="drill-copy">Copiar acta del ejercicio</button></div></div>`;
    }
  }
  return `<div class="wrap">${crumbs([['Simulacro de inspección']])}<div class="head"><h1>Simulacro de inspección</h1><p class="lead">Practicá como si el inspector estuviera en el depósito, y probá tus procedimientos de contingencia antes de necesitarlos.</p></div>${tabs}${body}</div>`;
}
const drillElapsed = () => !drill || !drill.start ? 0 : (drill.end || Date.now()) - drill.start;
const fmtTime = ms => { const s = Math.floor(ms / 1000); return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(x => String(x).padStart(2, '0')).join(':'); };
setInterval(() => { const t = $('#drill-timer'); if (t && drill && drill.start && !drill.end) t.textContent = fmtTime(drillElapsed()); }, 1000);

/* ---------- examen ---------- */
function viewExamen() {
  let body;
  if (!examState) {
    const pre = examPreset == null ? 'all' : String(examPreset);
    body = `<div class="card card-pad block"><p>${EXTRA.examen.length} preguntas de opción múltiple, cada una con su explicación y la cita de la norma. Sirve para estudiar y para evaluar una capacitación.</p>
    <div class="row"><div class="field"><label for="ex-cap">Tema</label><select id="ex-cap"><option value="all">Toda la norma</option><option value="0" ${pre === '0' ? 'selected' : ''}>Disposición y definiciones</option>${NORMA.caps.map(c => `<option value="${c.n}" ${pre == c.n ? 'selected' : ''}>Cap. ${c.n} · ${esc(GUIA.caps[c.n].short)}</option>`).join('')}</select></div>
    <div class="field"><label for="ex-n">Cantidad</label><select id="ex-n"><option value="10">10</option><option value="20">20</option><option value="999">Todas</option></select></div></div>
    <div><button class="btn pri" data-act="ex-start">Empezar</button></div><p class="note">Aprobación sugerida: 70 %.</p></div>`;
  } else if (examState.i < examState.list.length) {
    const q = examState.list[examState.i], ans = examState.ans[examState.i];
    body = `<div class="card qcard"><div class="row"><span class="mono muted small">Pregunta ${examState.i + 1} de ${examState.list.length}</span><span class="spacer"></span><span class="mono small">${examState.ans.filter((a, i) => a === examState.list[i][2]).length} correctas</span></div>
    <p class="say">${esc(q[0])}</p><div class="opts-q">${q[1].map((o, i) => `<button class="opt-q ${ans != null ? (i === q[2] ? 'good' : i === ans ? 'bad' : '') : ''}" data-act="ex-ans" data-i="${i}" ${ans != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>
    ${ans != null ? `<div class="reveal"><b>${ans === q[2] ? 'Correcto.' : 'Incorrecto.'}</b> ${esc(q[3])} ${refHTML(q[4], 'Norma ')}</div><div><button class="btn pri" data-act="ex-next">${examState.i + 1 < examState.list.length ? 'Siguiente' : 'Ver resultado'}</button></div>` : ''}</div>`;
  } else {
    const ok = examState.ans.filter((a, i) => a === examState.list[i][2]).length, n = examState.list.length, pct = Math.round(ok / n * 100);
    const wrong = examState.list.filter((q, i) => examState.ans[i] !== q[2]);
    body = `<div class="card card-pad block"><div class="row"><span class="timer">${pct}%</span><span class="badge ${pct >= 70 ? 'b-ok' : 'b-C'}">${pct >= 70 ? 'Aprobado' : 'A repasar'}</span><span class="muted">${ok} de ${n} correctas</span></div>
    <div class="row"><button class="btn pri" data-act="ex-reset">Hacer otro examen</button>${wrong.length ? '<button class="btn" data-act="ex-retry">Repetir solo las incorrectas</button>' : ''}</div></div>
    ${wrong.length ? `<div class="card"><div class="card-pad"><h2>Para repasar</h2></div>${wrong.map(q => `<div class="chk-item"><div class="chk-q"><b>${esc(q[0])}</b></div><div class="small">Respuesta: ${esc(q[1][q[2]])}. ${esc(q[3])} ${refHTML(q[4], 'Norma ')}</div></div>`).join('')}</div>` : ''}`;
  }
  return `<div class="wrap">${crumbs([['Examen de práctica']])}<div class="head"><h1>Examen de práctica</h1><p class="lead">Respondé y mirá al instante por qué, con la cita de la norma.</p></div>${body}</div>`;
}

/* ---------- capacitación y clase ---------- */
function viewCapacitacion() {
  return `<div class="wrap wide">${crumbs([['Capacitación']])}<div class="head"><span class="eyebrow">Plan de entrenamiento inicial y continuo · 4.4.1</span><h1>Capacitación</h1><p class="lead">Módulos sugeridos por público, cada uno con su clase en diapositivas generada desde la guía y su examen. El plan anual lo aprueba la DT ${refHTML('4.3.3.k')}; el personal de productos especiales necesita entrenamiento específico ${refHTML('4.4.2')}.</p></div>
  <div class="routes">${EXTRA.modulos.map((m, i) => `<div class="card card-pad block"><span class="mono muted small">Módulo ${i + 1} · ${esc(m.dur)}</span><h3>${esc(m.t)}</h3><p class="small"><b>Para:</b> ${esc(m.pub)}</p><p class="small">${esc(m.obj)}</p><p class="small muted">Capítulos: ${m.caps.map(c => c === 0 ? 'Disposición' : c).join(', ')}</p>
  <div class="row"><button class="btn sm pri" data-act="clase" data-caps="${m.caps.join(',')}" data-title="${esc(m.t)}" data-pub="${esc(m.pub)}">Abrir clase</button><button class="btn sm" data-act="examen-cap" data-cap="${m.caps.filter(c => c).length === 1 ? m.caps.filter(c => c)[0] : 'all'}">Evaluar</button></div></div>`).join('')}</div>
  <div class="card card-pad block"><h2>Clase por capítulo</h2><div class="row">${NORMA.caps.map(c => `<button class="btn sm" data-act="clase" data-caps="${c.n}">${c.n} · ${esc(GUIA.caps[c.n].short)}</button>`).join('')}</div>
  <p class="note">En la clase: flechas ← → o los botones para avanzar, Esc para salir. Para registrar la asistencia usá la <a href="#plantillas">plantilla de registro de capacitación</a>.</p></div></div>`;
}
function buildSlides(caps, title, pub) {
  const S = [];
  if (title) S.push(`<span class="s-eyebrow">CAPACITACIÓN BPD · DISP. ANMAT 2069/2018</span><h2>${esc(title)}</h2>${pub ? `<p>Para: ${esc(pub)}</p>` : ''}`);
  caps.forEach(n => {
    if (n === 0) {
      S.push(`<span class="s-eyebrow">LA NORMA</span><h2>Disposición ANMAT 2069/2018</h2><p>${esc(GUIA.secs.intro.idea)}</p>`);
      S.push(`<span class="s-eyebrow">LO BÁSICO</span><ul>${EXTRA.basico.slice(0, 4).map(([t, d]) => `<li><b>${esc(t)}.</b> ${esc(d)}</li>`).join('')}</ul>`);
      return;
    }
    const g = GUIA.caps[n];
    S.push(`<span class="s-big">${String(n).padStart(2, '0')}</span><h2>${esc(CAP_TITLE[n])}</h2><span class="s-eyebrow">${esc(g.lema)}</span>`);
    S.push(`<span class="s-eyebrow">DE QUÉ SE TRATA</span><p>${esc(g.resumen)}</p><div class="s-box"><p>${esc(g.intro)}</p></div>`);
    S.push(`<span class="s-eyebrow">PASO A PASO</span><ul>${g.pasos.map(p => `<li>${esc(p.t)} <span class="s-ref">${esc(p.ref)}</span></li>`).join('')}</ul>`);
    NORMA.caps[n - 1].secs.forEach(s => { const gs = GUIA.secs[s.id]; if (!gs || !gs.pide) return; S.push(`<span class="s-eyebrow">APARTADO ${s.id}</span><h2>${esc(TITLE_FIX[s.id] || s.t)}</h2><p>${esc(gs.idea)}</p>`); S.push(`<span class="s-eyebrow">${s.id} · QUÉ PIDE</span><ul>${gs.pide.slice(0, 5).map(p => `<li>${esc(p[0])} <span class="s-ref">${esc(p[1])}</span></li>`).join('')}</ul>`); });
    const errs = []; NORMA.caps[n - 1].secs.forEach(s => { const gs = GUIA.secs[s.id]; if (gs && gs.err) errs.push(gs.err[0]); });
    if (errs.length) S.push(`<span class="s-eyebrow">ERRORES TÍPICOS</span><ul>${errs.slice(0, 5).map(e => `<li>${esc(e[0])} <span class="s-ref">${esc(e[1])}</span></li>`).join('')}</ul>`);
    S.push(`<span class="s-eyebrow">PREGUNTA PARA LA SALA</span><h2 style="font-size:clamp(1.3rem,1rem + 1.6vw,2rem)">${esc(g.actividad.q)}</h2>`);
    S.push(`<span class="s-eyebrow">RESPUESTA</span><div class="s-box"><p>${esc(g.actividad.a)}</p></div>`);
  });
  const nq = EXTRA.examen.filter(q => caps.includes(q[5])).length;
  S.push(`<span class="s-eyebrow">CIERRE</span><h2>Evaluación</h2><p>${nq} preguntas de este contenido en el Examen de práctica. Aprobación sugerida: 70 %.</p><p>Registrá la capacitación ${esc('(4.4.1)')}.</p>`);
  return S;
}
let deck = null;
function openDeck(caps, title, pub) {
  deck = { slides: buildSlides(caps, title, pub), i: 0 };
  const el = document.createElement('div'); el.className = 'deck'; el.id = 'deck'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Clase');
  document.body.appendChild(el); renderDeck();
}
function renderDeck() {
  const el = $('#deck'); if (!el || !deck) return;
  el.innerHTML = `<div class="deck-bar"><span>Guía BPD 2069 · ${deck.i + 1} / ${deck.slides.length}</span><span class="spacer"></span><button data-act="deck-prev" aria-label="Anterior">←</button><button data-act="deck-next" aria-label="Siguiente">→</button><button data-act="deck-fs">Pantalla completa</button><button data-act="deck-close">Cerrar</button></div>
  <div class="slide">${deck.slides[deck.i]}</div><div class="deck-dots"><span style="width:${(deck.i + 1) / deck.slides.length * 100}%"></span></div>`;
}
function closeDeck() { const el = $('#deck'); if (el) el.remove(); deck = null; try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { /* */ } }

function viewPlantillas() {
  return `<div class="wrap">${crumbs([['Plantillas']])}<div class="head"><h1>Plantillas</h1><p class="lead">Formatos listos para copiar y pegar en Word o en el correo, alineados con la norma y con los códigos de sucursal CBA, RIO4 y VME.</p></div>
  ${EXTRA.plantillas.map((p, i) => `<div class="card card-pad block"><div class="row"><h2>${esc(p.t)}</h2><span class="spacer"></span><button class="btn sm pri" data-act="copy-tpl" data-i="${i}">Copiar</button></div>${refHTML(p.ref, 'Norma ')}<pre class="tpl">${esc(p.txt)}</pre></div>`).join('')}</div>`;
}

/* ---------- búsqueda ---------- */
function searchAll(q) {
  const f = fold(q.trim()); if (!f) return [];
  const out = []; const hit = (txt) => fold(txt).includes(f);
  const snip = (txt) => { const t = String(txt), i = fold(t).indexOf(f); if (i < 0) return esc(t.slice(0, 160)); const a = Math.max(0, i - 60); return (a ? '…' : '') + esc(t.slice(a, i)) + '<mark>' + esc(t.slice(i, i + f.length)) + '</mark>' + esc(t.slice(i + f.length, i + f.length + 100)) + '…'; };
  if (/^\d+(\.\d+)*(\.[a-z])?$/.test(f)) {
    const p = f.split('.'); const sid = p.slice(0, 2).join('.');
    if (p.length === 1 && GUIA.caps[p[0]]) out.push({ h: 'cap-' + p[0], k: 'Capítulo', t: CAP_TITLE[p[0]], s: esc(GUIA.caps[p[0]].resumen) });
    if (secInfo(sid)) { const it = secInfo(sid).items.find(x => x.n === f); out.push({ h: slug(sid), k: 'Apartado ' + sid, t: secInfo(sid).t, s: it ? `<b>${esc(it.n)}</b> ${esc(it.x)}` : esc((GUIA.secs[sid] || {}).idea || '') }); }
  }
  Object.keys(GUIA.caps).forEach(n => { const g = GUIA.caps[n]; if (hit(CAP_TITLE[n] + ' ' + g.resumen)) out.push({ h: 'cap-' + n, k: 'Capítulo ' + n, t: CAP_TITLE[n], s: snip(hit(g.resumen) ? g.resumen : CAP_TITLE[n]) }); });
  SEC_ORDER.forEach(id => { const g = GUIA.secs[id] || {}; const s = secInfo(id); const txt = [s.t, g.idea, (g.pide || []).map(x => x[0]).join(' '), (g.err || []).map(x => x[0]).join(' ')].join(' '); if (hit(txt)) out.push({ h: slug(id), k: 'Guía · apartado ' + (id === 'intro' ? 'introducción' : id), t: s.t, s: snip(hit(g.idea || '') ? g.idea : txt) }); });
  SECS.forEach(s => s.items.forEach(it => { if (hit(it.x)) out.push({ h: slug(s.id), k: 'Texto oficial · ' + (it.n || s.id), t: s.t, s: snip(it.x), tgt: it.n }); }));
  glossaryList().forEach(x => { if (hit(x.t + ' ' + x.d)) out.push({ h: 'glosario', k: 'Glosario', t: x.t, s: snip(x.d) }); });
  const seen = new Set(); return out.filter(r => { const k = r.h + r.k + r.s; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 60);
}
function viewBuscar() {
  const res = searchAll(query);
  return `<div class="wrap">${crumbs([['Buscador']])}<div class="head"><h1>Buscador</h1><p class="lead">Buscá en la guía, en el texto oficial y en el glosario, o poné un número (6.2.6). No hace falta poner tildes.</p></div>
  <div class="field"><label for="q-big">Buscar</label><input id="q-big" type="search" value="${esc(query)}" placeholder="Ej.: devolución, alarma, 5.4.2" data-act="q-big"></div>
  <div id="q-res">${resultsHTML(res)}</div></div>`;
}
const resultsHTML = res => query.trim() ? `<p class="small muted" style="margin-bottom:8px">${res.length} resultado${res.length === 1 ? '' : 's'} para «${esc(query)}»</p>${res.length ? `<div class="card">${res.map(r => `<a class="res" href="#${r.h}"><small>${esc(r.k)}</small><b>${esc(r.t)}</b><p>${r.s}</p></a>`).join('')}</div>` : ''}` : '<p class="muted">Escribí al menos una palabra.</p>';

const viewNotFound = () => `<div class="wrap"><h1>No encontramos esa página</h1><p><a href="#inicio">Volver al inicio</a></p></div>`;

/* ---------- router ---------- */
function render() {
  let h = decodeURIComponent(location.hash.slice(1)) || 'inicio';
  let html;
  if (h === 'inicio') html = viewInicio();
  else if (h === 'basico') html = viewBasico();
  else if (h === 'norma') html = viewNorma();
  else if (/^cap-\d+$/.test(h)) html = viewCap(+h.slice(4));
  else if (/^sec-/.test(h)) html = viewSec(fromSlug(h) === 'intro' ? 'intro' : fromSlug(h));
  else if (h === 'texto') html = viewTexto();
  else if (h === 'glosario') html = viewGlosario();
  else if (h === 'numeros') html = viewNumeros();
  else if (h === 'checklist') html = viewChecklist();
  else if (h === 'mapa') html = viewMapa();
  else if (h === 'simulacro') html = viewSimulacro();
  else if (h === 'examen') html = viewExamen();
  else if (h === 'capacitacion') html = viewCapacitacion();
  else if (h === 'plantillas') html = viewPlantillas();
  else if (h === 'buscar') html = viewBuscar();
  else html = viewNotFound();
  $('#main').innerHTML = routeBanner(h) + html;
  renderNav(h);
  document.body.classList.remove('nav-open');
  const t = h.startsWith('sec-') || h.startsWith('cap-') ? (secInfo(fromSlug(h)) || {}).t || CAP_TITLE[+h.slice(4)] : null;
  document.title = (t ? t + ' · ' : '') + 'Guía BPD 2069';
  if (pendingScroll) { const el = document.getElementById(pendingScroll); pendingScroll = null; if (el) { el.scrollIntoView({ block: 'start' }); return; } }
  window.scrollTo(0, 0);
}
function rerender() { const y = window.scrollY; render(); window.scrollTo(0, y); }
window.addEventListener('hashchange', render);

/* ---------- eventos ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act;
  switch (act) {
    case 'ruta': { ruta = { id: b.dataset.id, step: 0 }; store.set('g2069-ruta', ruta); const r = EXTRA.rutas.concat(EXTRA_RUTAS).find(x => x.id === ruta.id); const first = r.pasos[0].replace(/^sec-(.*)$/, (m, id) => slug(id)); if (location.hash.slice(1) === first) render(); else location.hash = first; break; }
    case 'ruta-fin': ruta = null; store.set('g2069-ruta', null); rerender(); break;
    case 'toggle-ans': { const a = b.parentElement.nextElementSibling; a.hidden = !a.hidden; b.textContent = a.hidden ? 'Ver respuesta' : 'Ocultar respuesta'; break; }
    case 'goto-text': e.preventDefault(); pendingScroll = b.dataset.target; if (location.hash === '#texto') render(); else location.hash = 'texto'; break;
    case 'scroll': { const el = document.getElementById(b.dataset.target); if (el) el.scrollIntoView({ block: 'start' }); break; }
    case 'chk': {
      const k = b.dataset.key, s = b.dataset.s; const cur = audit.items[k] || {};
      if (cur.s === s) delete cur.s; else cur.s = s; audit.items[k] = cur; saveAudit();
      const node = b.closest('.chk-item'); const ch = CHECKS.find(c => c.key === k);
      const tmp = document.createElement('div'); tmp.innerHTML = checkItemHTML(ch); node.replaceWith(tmp.firstElementChild);
      const kp = $('#kpis'); if (kp) kp.innerHTML = kpisHTML();
      if ((s === 'NC' || s === 'OBS') && cur.s) { const ta = document.querySelector(`.chk-item[data-key="${CSS.escape(k)}"] textarea`); if (ta) ta.focus(); }
      break;
    }
    case 'copy-report': copyText(reportText()); break;
    case 'print': window.print(); break;
    case 'reset-ask': confirmReset = true; rerender(); break;
    case 'reset-no': confirmReset = false; rerender(); break;
    case 'reset-yes': confirmReset = false; audit = { meta: { suc: audit.meta.suc, fecha: new Date().toISOString().slice(0, 10), auditor: '', alcance: 'Todos los capítulos' }, items: {} }; saveAudit(); rerender(); toast('Auditoría nueva lista'); break;
    case 'tab-sim': tabSim = b.dataset.t; rerender(); break;
    case 'sim-start': { const n = +$('#sim-n').value; simState = { list: shuffle(EXTRA.escenarios).slice(0, n), i: 0, shown: false, res: [] }; rerender(); break; }
    case 'sim-show': simState.shown = true; rerender(); break;
    case 'sim-mark': simState.res.push({ e: simState.list[simState.i], v: b.dataset.v }); simState.i++; simState.shown = false; rerender(); break;
    case 'sim-reset': simState = null; rerender(); break;
    case 'sim-copy': { const r = simState.res; copyText(['SIMULACRO DE INSPECCIÓN — BPD Disp. ANMAT 2069/2018', 'Fecha: ' + new Date().toLocaleDateString('es-AR'), '', ...r.map((x, i) => `${i + 1}. [${x.v === 'ok' ? 'Lo tengo' : x.v === 'par' ? 'Parcial' : 'No lo tengo'}] ${x.e[1]} — ${x.e[0]}${x.v !== 'ok' ? '\n   Preparar: ' + x.e[2] : ''}`)].join('\n')); break; }
    case 'drill': drill = { id: b.dataset.id, start: 0, end: 0, steps: {}, notes: '' }; rerender(); break;
    case 'drill-close': drill = null; rerender(); break;
    case 'drill-start': drill.start = Date.now(); drill.end = 0; drill.steps = {}; rerender(); break;
    case 'drill-stop': drill.end = Date.now(); rerender(); break;
    case 'drill-step': { if (!drill.start) { drill.start = Date.now(); } const i = b.dataset.i; if (b.checked) drill.steps[i] = drillElapsed(); else delete drill.steps[i]; rerender(); break; }
    case 'drill-copy': { const d = EXTRA.simulacros.find(x => x.id === drill.id); copyText([`ACTA DE EJERCICIO — ${d.t.toUpperCase()}`, `Referencia: Disp. ANMAT 2069/2018 ${d.ref}`, `Fecha: ${new Date().toLocaleDateString('es-AR')}   Sucursal: ${audit.meta.suc}`, `Duración total: ${fmtTime(drillElapsed())}`, '', 'PASOS', ...d.pasos.map((p, i) => `${drill.steps[i] ? '[x] ' + fmtTime(drill.steps[i]) : '[ ] --:--:--'}  ${p}`), '', 'NOTAS Y DIFICULTADES', drill.notes || '[completar]', '', 'CAPA: [completar]', 'Firma DT: ____________   Firma Calidad: ____________'].join('\n')); break; }
    case 'ex-start': { const cap = $('#ex-cap').value, n = +$('#ex-n').value; let pool = EXTRA.examen.filter(q => cap === 'all' || String(q[5]) === cap); examState = { list: shuffle(pool).slice(0, n), i: 0, ans: [] }; examPreset = null; rerender(); break; }
    case 'ex-ans': examState.ans[examState.i] = +b.dataset.i; rerender(); break;
    case 'ex-next': examState.i++; rerender(); break;
    case 'ex-reset': examState = null; rerender(); break;
    case 'ex-retry': { const w = examState.list.filter((q, i) => examState.ans[i] !== q[2]); examState = { list: shuffle(w), i: 0, ans: [] }; rerender(); break; }
    case 'examen-cap': examPreset = b.dataset.cap === 'all' ? null : b.dataset.cap; examState = null; location.hash = 'examen'; break;
    case 'clase': openDeck(b.dataset.caps.split(',').map(Number), b.dataset.title, b.dataset.pub); break;
    case 'deck-prev': if (deck.i > 0) { deck.i--; renderDeck(); } break;
    case 'deck-next': if (deck.i < deck.slides.length - 1) { deck.i++; renderDeck(); } break;
    case 'deck-close': closeDeck(); break;
    case 'deck-fs': { const el = $('#deck'); try { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => toast('Pantalla completa no disponible aquí')); } catch (er) { toast('Pantalla completa no disponible aquí'); } break; }
    case 'copy-tpl': copyText(EXTRA.plantillas[+b.dataset.i].txt); break;
    case 'menu': document.body.classList.toggle('nav-open'); break;
    case 'overlay': document.body.classList.remove('nav-open'); break;
    case 'theme': { const cur = document.documentElement.getAttribute('data-theme'); const nx = cur === 'dark' ? 'light' : cur === 'light' ? null : 'dark'; if (nx) document.documentElement.setAttribute('data-theme', nx); else document.documentElement.removeAttribute('data-theme'); store.set('g2069-theme', nx); b.textContent = nx === 'dark' ? 'Tema: oscuro' : nx === 'light' ? 'Tema: claro' : 'Tema: sistema'; break; }
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.classList.contains('chk-note')) { if (t.dataset.key) { const k = t.dataset.key; audit.items[k] = audit.items[k] || {}; audit.items[k].n = t.value; saveAudit(); } else if (t.dataset.act === 'drill-notes' && drill) drill.notes = t.value; }
  else if (t.dataset.meta) { audit.meta[t.dataset.meta] = t.value; saveAudit(); }
  else if (t.dataset.act === 'gl-filter') { const f = fold(t.value); document.querySelectorAll('.gl-item').forEach(el => { el.hidden = f && !el.dataset.t.includes(f); }); }
  else if (t.dataset.act === 'q-big') { query = t.value; $('#q').value = query; $('#q-res').innerHTML = resultsHTML(searchAll(query)); }
  else if (t.id === 'q') { query = t.value; if (location.hash !== '#buscar') { location.hash = 'buscar'; } else { const r = $('#q-res'); if (r) r.innerHTML = resultsHTML(searchAll(query)); const qb = $('#q-big'); if (qb) qb.value = query; } }
});
document.addEventListener('change', e => { const t = e.target; if (t.dataset.filter) { chkFilter[t.dataset.filter] = t.value; rerender(); } });
document.addEventListener('keydown', e => {
  if (deck) { if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); if (deck.i < deck.slides.length - 1) { deck.i++; renderDeck(); } } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); if (deck.i > 0) { deck.i--; renderDeck(); } } else if (e.key === 'Escape') closeDeck(); return; }
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') { e.preventDefault(); $('#q').focus(); }
});

/* ---------- arranque ---------- */
document.documentElement.lang = 'es';
const th = store.get('g2069-theme', null); if (th) document.documentElement.setAttribute('data-theme', th);
const tb = $('#theme-btn'); if (tb) tb.textContent = th === 'dark' ? 'Tema: oscuro' : th === 'light' ? 'Tema: claro' : 'Tema: sistema';
render();
})();
