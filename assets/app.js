/* Eng Math 2 — app shell. Hash routes, lazy chapter loading, local progress. */
(function(){
"use strict";
const C = window.CATALOG;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const main = $('#main');

/* ---------- index of catalog ---------- */
const SECS = [];            // ordered list of {id,title,ch,unit}
const CH = {};              // n -> chapter (with unit)
C.units.forEach(u => u.chapters.forEach(ch => {
  ch.unit = u; CH[ch.n] = ch;
  ch.sections.forEach(([id, title]) => SECS.push({ id, title, ch, unit: u }));
}));
const SEC = Object.fromEntries(SECS.map((s, i) => [s.id, Object.assign(s, { i })]));

/* ---------- chapter content store (filled by content/chNN.js) ---------- */
const DATA = {};
window.EM = {
  chapter(n, obj){ DATA[n] = obj; const w = waiting[n]; if (w){ w.forEach(f => f()); delete waiting[n]; } }
};
const waiting = {};
const requested = {};
function loadChapter(n){
  if (DATA[n]) return Promise.resolve(DATA[n]);
  return new Promise((res, rej) => {
    (waiting[n] = waiting[n] || []).push(() => res(DATA[n]));
    if (requested[n]) return;
    requested[n] = true;
    const s = document.createElement('script');
    s.src = 'content/ch' + String(n).padStart(2, '0') + '.js?v=' + (window.CONTENT_V || 1);
    s.onerror = () => { requested[n] = false; delete waiting[n]; rej(new Error('Could not load chapter ' + n)); };
    document.head.appendChild(s);
  });
}
const loadAll = () => Promise.all(Object.keys(CH).map(n => loadChapter(+n).catch(() => null)));

/* ---------- progress (localStorage only, no account) ---------- */
const KEY = 'em2.progress';
let P;
try { P = JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ P = {}; }
P.done = P.done || {};     // section id -> timestamp
P.items = P.items || {};   // "sec|ref" -> {s:'ok'|'rv', box:1..5, due:ts}
P.last = P.last || null;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch(e){} };

function toast(msg){
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 1800);
}

/* ---------- math ---------- */
function typeset(el){
  if (window.renderMathInElement){
    try {
      renderMathInElement(el, {
        delimiters: [{left:'\\[', right:'\\]', display:true}, {left:'\\(', right:'\\)', display:false}],
        throwOnError: false, strict: 'ignore',
        macros: { '\\R':'\\mathbb{R}', '\\C':'\\mathbb{C}', '\\grad':'\\nabla', '\\curl':'\\nabla\\times', '\\dive':'\\nabla\\cdot', '\\dd':'\\,\\mathrm{d}', '\\Res':'\\operatorname{Res}', '\\Re':'\\operatorname{Re}', '\\Im':'\\operatorname{Im}', '\\Log':'\\operatorname{Log}', '\\sech':'\\operatorname{sech}' }
      });
    } catch(e){ console.warn(e); }
  } else {
    setTimeout(() => typeset(el), 120);
  }
}

/* ---------- small helpers ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\\\(|\\\)|\\\[|\\\]/g, ' ').replace(/\s+/g, ' ').trim();
const unitClass = u => 'u-' + u.color;
function setUnit(u){ document.body.className = u ? unitClass(u) : ''; }
function crumb(html){ $('#crumb').innerHTML = html || ''; }
function secDone(id){ return !!P.done[id]; }
function chProgress(ch){
  const n = ch.sections.length, d = ch.sections.filter(([id]) => secDone(id)).length;
  return [d, n];
}

/* ---------- table of contents ---------- */
let curSec = null;
function buildToc(){
  const openCh = curSec ? SEC[curSec].ch.n : null;
  $('#toc').innerHTML = C.units.map(u => `
    <div class="tocunit ${unitClass(u)}">
      <h3>${esc(u.name)}</h3>
      ${u.chapters.map(ch => `
        <button class="tocch" aria-expanded="${ch.n === openCh}" data-ch="${ch.n}">
          <span class="n">${ch.n}</span><span>${esc(ch.title)}</span>${ch.optional ? '<span class="opt">extra</span>' : ''}
        </button>
        <div class="tocsecs">
          <a href="#/c/${ch.n}"><span class="sn"></span>Chapter overview</a>
          ${ch.sections.map(([id, t]) => `<a href="#/s/${id}" class="${id === curSec ? 'cur' : ''} ${secDone(id) ? 'done' : ''}"><span class="sn">${id}</span><span>${esc(t)}</span></a>`).join('')}
        </div>`).join('')}
    </div>`).join('');
}
$('#toc').addEventListener('click', e => {
  const b = e.target.closest('.tocch'); if (!b) return;
  b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true');
});
const rail = $('#rail'), scrim = $('#scrim'), navBtn = $('#navBtn');
function openNav(){ rail.classList.add('open'); scrim.hidden = false; navBtn.setAttribute('aria-expanded', 'true'); const c = $('.tocsecs a.cur'); if (c) c.scrollIntoView({block:'center'}); }
function closeNav(){ rail.classList.remove('open'); scrim.hidden = true; navBtn.setAttribute('aria-expanded', 'false'); }
navBtn.onclick = openNav; scrim.onclick = closeNav; $('#railClose').onclick = closeNav;
rail.addEventListener('click', e => { if (e.target.closest('a')) closeNav(); });

/* ---------- routing ---------- */
function route(){
  const h = location.hash.replace(/^#\/?/, '');
  const [kind, arg] = h.split('/');
  closeNav();
  window.scrollTo(0, 0);
  if (kind === 's' && SEC[arg]) return showSection(arg);
  curSec = null;
  if (kind === 'c' && CH[arg]) return showChapter(+arg);
  if (kind === 'practice') return showPractice();
  if (kind === 'review') return showReview();
  if (kind === 'formulas') return showFormulas(arg);
  if (kind === 'settings') return showSettings();
  return showHome();
}
window.addEventListener('hashchange', route);

function render(html, after){
  main.innerHTML = `<div class="page">${html}</div>`;
  if (after) after();
  typeset(main);
  if (window.EMW) EMW.mount(main);
  buildToc();
}

/* ---------- home ---------- */
function showHome(){
  setUnit(null); crumb('');
  document.title = 'Engineering Mathematics 2';
  const last = P.last && SEC[P.last] ? SEC[P.last] : null;
  const total = SECS.length, done = SECS.filter(s => secDone(s.id)).length;
  const dueN = Object.values(P.items).filter(x => x.s === 'rv').length;
  render(`
    <section class="hero">
      <h1>Engineering Mathematics 2</h1>
      <p>Every Eng Math 2 topic from O'Neil, worked the long way: plain explanations, the book's own examples and exercises with full solutions, and practice that remembers what you missed.</p>
      <div class="wave u-fo">
        <canvas id="heroWave" aria-label="Fourier partial sums approaching a square wave" role="img"></canvas>
        <div class="wavectl">
          <label for="heroN">Sine terms</label><input id="heroN" type="range" min="1" max="40" value="1"><output id="heroNo">1</output>
          <div class="eqn" id="heroEq"></div>
        </div>
      </div>
    </section>
    ${last ? `<a class="resume ${unitClass(last.unit)}" href="#/s/${last.id}"><div><div class="rl">Pick up where you stopped</div><div class="rt">${last.id} ${esc(last.title)}</div></div><span class="go">Open</span></a>` : ''}
    <div class="tools">
      <a href="#/practice"><b>Practice</b><span>Random book problems from what you choose</span></a>
      <a href="#/review"><b>Review list</b><span>${dueN ? dueN + ' problem' + (dueN > 1 ? 's' : '') + ' to redo' : 'Problems you marked to redo'}</span></a>
      <a href="#/formulas"><b>Formula sheets</b><span>Every key result, one page per unit</span></a>
      <a href="#" id="homeSearch"><b>Search</b><span>Find any topic, formula or problem</span></a>
    </div>
    <p class="sm" style="margin-top:14px">${done} of ${total} sections done.</p>
    ${C.units.map(u => {
      const secs = u.chapters.flatMap(c => c.sections), d = secs.filter(([id]) => secDone(id)).length;
      return `<section class="unit ${unitClass(u)}">
        <div class="unithead"><h2>${esc(u.name)}</h2><span class="pct">${d}/${secs.length}</span></div>
        <p>${esc(u.blurb)}</p>
        ${u.chapters.map(ch => { const [cd, cn] = chProgress(ch); return `
          <a class="chrow" href="#/c/${ch.n}">
            <span class="cn">${ch.n}</span><span class="ct">${esc(ch.title)}</span><span class="cp">${cd}/${cn}</span>
            <span class="cs">${ch.sections.length} sections, book pages ${ch.pages}${ch.optional ? ', check if your class covers it' : ''}</span>
            <span class="bar-p"><i style="width:${(100 * cd / cn).toFixed(0)}%"></i></span>
          </a>`; }).join('')}
      </section>`; }).join('')}
    <p class="sm" style="margin-top:40px">Built for NTU ME2002 pre-study. Order follows the course: vector calculus, complex analysis, Fourier analysis, then PDEs. Section numbers match ${esc(C.book)}.</p>
  `, () => {
    $('#homeSearch').onclick = e => { e.preventDefault(); openSearch(); };
    heroWave();
  });
}

function heroWave(){
  const cv = $('#heroWave'), sl = $('#heroN'), out = $('#heroNo'), eq = $('#heroEq');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  function draw(N){
    const dpr = Math.min(window.devicePixelRatio || 1, 2), W = cv.clientWidth, H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cs = getComputedStyle(cv);
    const ink = cs.getPropertyValue('--ink-3').trim(), u = cs.getPropertyValue('--fo').trim(), rule = cs.getPropertyValue('--rule').trim();
    ctx.clearRect(0, 0, W, H);
    const X = x => (x + Math.PI) / (2 * Math.PI) * (W - 8) + 4, Y = y => H / 2 - y * H * 0.36;
    ctx.strokeStyle = rule; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();
    ctx.strokeStyle = ink; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.beginPath();
    ctx.moveTo(X(-Math.PI), Y(-1)); ctx.lineTo(X(0), Y(-1)); ctx.lineTo(X(0), Y(1)); ctx.lineTo(X(Math.PI), Y(1)); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = u; ctx.lineWidth = 2.2; ctx.beginPath();
    for (let i = 0; i <= 600; i++){
      const x = -Math.PI + 2 * Math.PI * i / 600; let s = 0;
      for (let k = 0; k < N; k++){ const n = 2 * k + 1; s += Math.sin(n * x) / n; }
      s *= 4 / Math.PI; i ? ctx.lineTo(X(x), Y(s)) : ctx.moveTo(X(x), Y(s));
    }
    ctx.stroke();
    out.textContent = N;
    eq.textContent = N === 1 ? 'f(x) ≈ (4/π) sin x' : `f(x) ≈ (4/π)[sin x + sin 3x/3 + … + sin ${2 * N - 1}x/${2 * N - 1}]   overshoot near the jump stays about 9%`;
  }
  sl.oninput = () => draw(+sl.value);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce){ sl.value = 9; draw(9); }
  else { let N = 1; draw(1); const t = setInterval(() => { if (!document.body.contains(cv) || N >= 9 || sl.dataset.touched){ clearInterval(t); return; } N++; sl.value = N; draw(N); }, 380); sl.addEventListener('pointerdown', () => sl.dataset.touched = 1); }
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => document.body.contains(cv) && draw(+sl.value), 150); });
}

/* ---------- chapter overview ---------- */
function showChapter(n){
  const ch = CH[n]; setUnit(ch.unit);
  crumb(`<b>Ch ${n}</b> ${esc(ch.title)}`);
  document.title = `Ch ${n} ${ch.title}`;
  render(`<div class="loading">Loading chapter ${n}</div>`);
  loadChapter(n).then(d => {
    render(`
      <p class="kicker"><a href="#/">${esc(ch.unit.name)}</a></p>
      <h1><span class="secn">${n}</span>${esc(ch.title)}</h1>
      <p class="meta"><span>Book pages ${ch.pages}</span><span>${ch.sections.length} sections</span>${ch.optional ? '<span>Not in every ME2002 syllabus; check with your instructor</span>' : ''}</p>
      ${d.intro ? `<div class="idea">${d.intro}</div>` : ''}
      ${d.map ? `<h3>How the chapter fits together</h3>${d.map}` : ''}
      <h3>Sections</h3>
      ${ch.sections.map(([id, t]) => { const s = d.sections[id] || {}; const ne = (s.examples || []).length, np = (s.problems || []).length; return `
        <a class="secrow ${secDone(id) ? 'done' : ''}" href="#/s/${id}"><span class="sn">${id}</span><span class="st">${esc(t)}</span><span class="sx">${secDone(id) ? 'Done' : `${ne} ex, ${np} prob`}</span></a>`; }).join('')}
      <p style="margin-top:22px"><a href="#/formulas/${ch.unit.id}">Formula sheet for ${esc(ch.unit.name)}</a></p>
    `);
  }).catch(err => render(`<p class="empty">${esc(err.message)}. Check your connection and reload.</p>`));
}

/* ---------- section page ---------- */
function itemKey(sec, ref){ return sec + '|' + ref; }
function statusBadge(k){
  const x = P.items[k]; if (!x) return '';
  return x.s === 'ok' ? '<span class="status ok">Got it</span>' : '<span class="status rv">Redo</span>';
}
function itemHTML(sec, it, kind, i){
  const k = itemKey(sec, it.ref);
  const n = (it.steps || []).length;
  return `<article class="item" data-k="${esc(k)}" data-kind="${kind}" id="${kind}-${i}">
    <div class="itemhead"><span class="ref">${esc(it.ref)}</span><span class="itemtitle">${esc(it.title || '')}</span><span class="badge">${kind === 'prob' ? statusBadge(k) : ''}</span></div>
    <div class="q">${it.q}</div>
    <ol class="sol"></ol>
    <div class="actions">
      ${it.hint ? '<button class="btn ghost" data-a="hint">Hint</button>' : ''}
      <button class="btn pri" data-a="next">${n ? 'First step' : 'Show answer'}</button>
      ${n > 1 ? '<button class="btn" data-a="all">Whole solution</button>' : ''}
    </div>
  </article>`;
}
function wireItems(root, getItem){
  root.addEventListener('click', e => {
    const b = e.target.closest('button[data-a]'); if (!b) return;
    const art = b.closest('.item'); if (!art) return;
    const it = getItem(art); if (!it) return;
    const sol = $('.sol', art), a = b.dataset.a;
    const steps = it.steps || [];
    const shown = () => $$('li:not(.hint)', sol).length;
    const add = (html, cls) => { const li = document.createElement('li'); if (cls) li.className = cls; li.innerHTML = html; sol.appendChild(li); typeset(li); if (window.EMW) EMW.mount(li); return li; };
    if (a === 'hint'){ if (!$('li.hint', sol)) { const li = add(`<p><b>Hint.</b> ${it.hint}</p>`, 'hint'); sol.insertBefore(li, sol.firstChild); } b.remove(); return; }
    if (a === 'next' || a === 'all'){
      let i = shown();
      const stepsDone = () => i >= steps.length;
      do {
        if (!stepsDone()){ add(steps[i]); i++; }
        else if (!$('li.ans', sol)){ add(`<p><b>Answer.</b> ${it.ans || ''}</p>`, 'ans'); }
      } while (a === 'all' && !$('li.ans', sol));
      const nb = $('button[data-a="next"]', art);
      if ($('li.ans', sol)){
        $$('button[data-a="next"],button[data-a="all"],button[data-a="hint"]', art).forEach(x => x.remove());
        if (art.dataset.kind === 'prob') addGrade(art);
      } else if (nb){ nb.textContent = (i >= steps.length) ? 'Show answer' : 'Next step'; }
      if (a === 'next'){ const last = sol.lastElementChild; if (last && last.getBoundingClientRect().bottom > innerHeight - 90) last.scrollIntoView({block:'center', behavior:'smooth'}); }
    }
    if (a === 'ok' || a === 'rv'){
      grade(art.dataset.k, a);
      $('.badge', art).innerHTML = statusBadge(art.dataset.k);
      $$('button[data-a="ok"],button[data-a="rv"]', art).forEach(x => x.setAttribute('aria-pressed', x.dataset.a === a));
      toast(a === 'ok' ? 'Marked as got it' : 'Added to your review list');
      if (root.dataset.practice) root.dispatchEvent(new CustomEvent('graded'));
    }
  });
}
function addGrade(art){
  const acts = $('.actions', art);
  acts.innerHTML = `<span class="stat" style="align-self:center;margin-right:auto">How did it go?</span>
    <button class="btn okb" data-a="ok">Got it</button><button class="btn rvb" data-a="rv">Redo later</button>`;
}
function grade(k, s){
  const x = P.items[k] || { box: 1 };
  if (s === 'ok'){ x.box = Math.min(5, (x.box || 1) + 1); } else { x.box = 1; }
  x.s = s; x.t = Date.now(); x.due = Date.now() + [0, 1, 2, 4, 8, 16][x.box] * 864e5 * (s === 'ok' ? 1 : 0);
  P.items[k] = x; save();
}

function showSection(id){
  const s = SEC[id]; curSec = id;
  setUnit(s.unit);
  crumb(`<b>${id}</b> ${esc(s.title)}`);
  document.title = `${id} ${s.title}`;
  P.last = id; save();
  render(`<div class="loading">Loading ${id}</div>`);
  loadChapter(s.ch.n).then(d => {
    const x = d.sections[id] || {};
    const prev = SECS[s.i - 1], next = SECS[s.i + 1];
    const ex = x.examples || [], pr = x.problems || [], ck = x.check || [], fm = x.formulas || [];
    const jumps = [['learn', 'Learn'], fm.length && ['formulas', 'Key formulas'], ex.length && ['examples', `Examples (${ex.length})`], pr.length && ['problems', `Problems (${pr.length})`], (x.mistakes || []).length && ['mistakes', 'Mistakes'], ck.length && ['check', 'Check']].filter(Boolean);
    render(`
      <p class="kicker"><a href="#/c/${s.ch.n}">Chapter ${s.ch.n}, ${esc(s.ch.title)}</a></p>
      <h1><span class="secn">${id}</span>${esc(s.title)}</h1>
      <p class="meta">${x.pages ? `<span>Book pages ${x.pages}</span>` : ''}${ex.length ? `<span>${ex.length} worked examples</span>` : ''}${pr.length ? `<span>${pr.length} book problems solved</span>` : ''}</p>
      <nav class="jump" aria-label="On this page">${jumps.map(([k, l]) => `<a href="#" data-j="${k}">${l}</a>`).join('')}</nav>
      <h2 id="learn" class="vh">Learn</h2>
      ${x.idea ? `<div class="idea">${x.idea}</div>` : ''}
      ${x.body || '<p class="empty">This section is still being written.</p>'}
      ${fm.length ? `<h2 id="formulas">Key formulas</h2><ul class="fl">${fm.map(([n, t]) => `<li><span class="fn">${esc(n)}</span>${t}</li>`).join('')}</ul>` : ''}
      ${ex.length ? `<h2 id="examples">Worked examples from the book</h2><p class="sm">Read the setup, try it yourself, then reveal one step at a time.</p>${ex.map((it, i) => itemHTML(id, it, 'ex', i)).join('')}` : ''}
      ${pr.length ? `<h2 id="problems">Book problems, fully solved</h2><p class="sm">Problem numbers are from the end of section ${id}. Mark each one so practice and review know what to bring back.</p>${pr.map((it, i) => itemHTML(id, it, 'prob', i)).join('')}${x.more ? `<p class="sm">${x.more}</p>` : ''}` : ''}
      ${(x.mistakes || []).length ? `<h2 id="mistakes">Mistakes to avoid</h2><ul>${x.mistakes.map(m => `<li>${m}</li>`).join('')}</ul>` : ''}
      ${ck.length ? `<h2 id="check">Quick check</h2>${ck.map((q, i) => `<div class="mcq" data-i="${i}"><div class="qn">Question ${i + 1} of ${ck.length}</div><div>${q.q}</div><div class="opts">${q.o.map((o, j) => `<button class="opt" data-j="${j}">${o}</button>`).join('')}</div><div class="why" hidden></div></div>`).join('')}` : ''}
      <hr>
      <div class="actions" style="padding:0">
        <button class="btn ${secDone(id) ? '' : 'pri'}" id="markDone">${secDone(id) ? 'Marked done' : 'Mark section done'}</button>
        ${next ? `<a class="btn" href="#/s/${next.id}" style="text-decoration:none;display:inline-flex;align-items:center">Next: ${next.id} ${esc(next.title)}</a>` : ''}
      </div>
    `, () => {
      const page = $('.page', main);
      wireItems(page, art => { const [kind, i] = art.id.split('-'); return (kind === 'ex' ? ex : pr)[+i]; });
      $$('.mcq', page).forEach(m => m.addEventListener('click', e => {
        const b = e.target.closest('.opt'); if (!b || m.dataset.done) return;
        const q = ck[+m.dataset.i], j = +b.dataset.j; m.dataset.done = 1;
        $$('.opt', m).forEach((o, k) => { if (k === q.a) o.classList.add('right'); else if (k === j) o.classList.add('wrong'); });
        const w = $('.why', m); w.hidden = false; w.innerHTML = (j === q.a ? '<b>Right.</b> ' : '<b>Not quite.</b> ') + (q.why || ''); typeset(w);
      }));
      $$('.jump a', page).forEach(a => a.onclick = e => { e.preventDefault(); const t = document.getElementById(a.dataset.j); if (t) t.scrollIntoView({behavior:'smooth', block:'start'}); });
      spy(page, jumps.map(j => j[0]));
      $('#markDone').onclick = () => toggleDone(id);
      dock(prev, next, id);
    });
  }).catch(err => render(`<p class="empty">${esc(err.message)}. Check your connection and reload.</p>`));
}
function toggleDone(id){
  if (P.done[id]) delete P.done[id]; else P.done[id] = Date.now();
  save();
  const b = $('#markDone'); if (b){ b.textContent = secDone(id) ? 'Marked done' : 'Mark section done'; b.classList.toggle('pri', !secDone(id)); }
  const m = $('.dock .mid'); if (m){ m.classList.toggle('done', secDone(id)); m.querySelector('.lbl').textContent = secDone(id) ? 'Done' : 'Mark done'; }
  buildToc();
}
function dock(prev, next, id){
  const d = document.createElement('div'); d.className = 'dock';
  d.innerHTML = `
    <a href="${prev ? '#/s/' + prev.id : '#'}" class="${prev ? '' : 'dim'}" aria-label="Previous section"><span aria-hidden="true">‹</span><span class="lbl">${prev ? prev.id : ''}</span></a>
    <button class="mid ${secDone(id) ? 'done' : ''}"><span class="lbl">${secDone(id) ? 'Done' : 'Mark done'}</span></button>
    <a href="${next ? '#/s/' + next.id : '#'}" class="${next ? '' : 'dim'}" aria-label="Next section"><span class="lbl">${next ? next.id : ''}</span><span aria-hidden="true">›</span></a>`;
  $('.page', main).appendChild(d);
  $('.mid', d).onclick = () => toggleDone(id);
}
let spyObs;
function spy(page, ids){
  if (spyObs) spyObs.disconnect();
  if (!('IntersectionObserver' in window)) return;
  spyObs = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting){ $$('.jump a', page).forEach(a => a.classList.toggle('on', a.dataset.j === e.target.id)); const on = $('.jump a.on', page); if (on) on.scrollIntoView({inline:'nearest', block:'nearest'}); } });
  }, { rootMargin: '-120px 0px -70% 0px' });
  ids.forEach(i => { const t = document.getElementById(i); if (t) spyObs.observe(t); });
}

/* ---------- practice ---------- */
let pracUnits = null;
function poolFor(units){
  const out = [];
  SECS.forEach(s => {
    if (!units.includes(s.unit.id)) return;
    const d = DATA[s.ch.n]; if (!d || !d.sections[s.id]) return;
    (d.sections[s.id].problems || []).forEach(it => out.push({ sec: s.id, it, k: itemKey(s.id, it.ref) }));
  });
  return out;
}
function pick(pool, lastK){
  const now = Date.now();
  const w = pool.map(p => { const x = P.items[p.k]; if (p.k === lastK) return 0; if (!x) return 3; if (x.s === 'rv') return 6; return x.due && x.due <= now ? 2 : 0.4; });
  const tot = w.reduce((a, b) => a + b, 0); if (!tot) return pool[0];
  let r = Math.random() * tot; for (let i = 0; i < pool.length; i++){ r -= w[i]; if (r <= 0) return pool[i]; }
  return pool[pool.length - 1];
}
function showPractice(){
  setUnit(null); crumb('<b>Practice</b>'); document.title = 'Practice';
  pracUnits = pracUnits || (P.pracUnits || C.units.map(u => u.id));
  render(`<div class="loading">Loading problems</div>`);
  loadAll().then(() => {
    let cur = null;
    const draw = () => {
      const pool = poolFor(pracUnits);
      const seen = pool.filter(p => P.items[p.k]).length;
      render(`
        <h1>Practice</h1>
        <p class="lede">One book problem at a time. Problems you mark "Redo later" come back more often.</p>
        <div class="chips">${C.units.map(u => `<button class="chip ${unitClass(u)}" data-u="${u.id}" aria-pressed="${pracUnits.includes(u.id)}">${esc(u.name)}</button>`).join('')}</div>
        <p class="stat">${pool.length} problems in the pool, ${seen} attempted.</p>
        <div id="pslot"></div>
      `, () => {
        $$('.chip').forEach(c => c.onclick = () => { const u = c.dataset.u; pracUnits = pracUnits.includes(u) ? pracUnits.filter(x => x !== u) : pracUnits.concat(u); P.pracUnits = pracUnits; save(); cur = null; draw(); });
        next();
      });
    };
    const next = () => {
      const pool = poolFor(pracUnits), slot = $('#pslot');
      if (!pool.length){ slot.innerHTML = '<p class="empty">Pick at least one unit to get problems.</p>'; return; }
      cur = pick(pool, cur && cur.k);
      const s = SEC[cur.sec];
      slot.className = unitClass(s.unit);
      slot.dataset.practice = 1;
      slot.innerHTML = `<p class="kicker" style="margin-top:18px"><a href="#/s/${s.id}">${s.id} ${esc(s.title)}</a></p>${itemHTML(cur.sec, cur.it, 'prob', 0)}
        <div class="actions" style="padding:0"><button class="btn" id="skip">Another problem</button></div>`;
      typeset(slot); if (window.EMW) EMW.mount(slot);
      if (!slot.dataset.wired){ wireItems(slot, () => cur.it); slot.dataset.wired = 1; slot.addEventListener('graded', () => { const b = $('#skip'); if (b){ b.textContent = 'Next problem'; b.classList.add('pri'); } }); }
      $('#skip').onclick = () => { next(); window.scrollTo({top: 0, behavior: 'smooth'}); };
    };
    draw();
  });
}

/* ---------- review list ---------- */
function showReview(){
  setUnit(null); crumb('<b>Review list</b>'); document.title = 'Review list';
  render(`<div class="loading">Loading</div>`);
  loadAll().then(() => {
    const rv = Object.entries(P.items).filter(([, x]) => x.s === 'rv').map(([k]) => k);
    const items = rv.map(k => { const [sec, ref] = k.split('|'); const s = SEC[sec]; const d = s && DATA[s.ch.n]; const it = d && d.sections[sec] && (d.sections[sec].problems || []).find(p => p.ref === ref); return it ? { sec, it, s } : null; }).filter(Boolean);
    render(`
      <h1>Review list</h1>
      <p class="lede">Problems you marked "Redo later". Solve one again and mark it "Got it" to clear it.</p>
      ${items.length ? items.map((x, i) => `<div class="${unitClass(x.s.unit)}"><p class="kicker" style="margin:18px 0 0"><a href="#/s/${x.sec}">${x.sec} ${esc(x.s.title)}</a></p>${itemHTML(x.sec, x.it, 'prob', i)}</div>`).join('') : '<p class="empty">Nothing to redo yet. When a problem trips you up, tap "Redo later" after the answer and it lands here.</p>'}
    `, () => { const page = $('.page', main); wireItems(page, art => items[+art.id.split('-')[1]].it); });
  });
}

/* ---------- formula sheets ---------- */
function showFormulas(uid){
  const u = C.units.find(x => x.id === uid) || C.units[0];
  setUnit(u); crumb(`<b>Formulas</b> ${esc(u.name)}`); document.title = 'Formulas: ' + u.name;
  render(`<div class="loading">Loading</div>`);
  Promise.all(u.chapters.map(c => loadChapter(c.n).catch(() => null))).then(() => {
    render(`
      <h1>Formula sheet</h1>
      <div class="chips">${C.units.map(x => `<a class="chip ${unitClass(x)}" style="text-decoration:none;color:inherit" href="#/formulas/${x.id}" aria-pressed="${x.id === u.id}">${esc(x.name)}</a>`).join('')}</div>
      <p class="sm">Tap a section number to go back to its explanation. Print this page for a paper copy.</p>
      ${u.chapters.map(ch => { const d = DATA[ch.n]; if (!d) return ''; return `<h2>${ch.n} ${esc(ch.title)}</h2>` + ch.sections.map(([id, t]) => { const f = (d.sections[id] || {}).formulas || []; return f.length ? `<h4><a href="#/s/${id}">${id}</a> ${esc(t)}</h4><ul class="fl">${f.map(([n, tx]) => `<li><span class="fn">${esc(n)}</span>${tx}</li>`).join('')}</ul>` : ''; }).join(''); }).join('')}
    `);
  });
}

/* ---------- settings ---------- */
function showSettings(){
  setUnit(null); crumb('<b>Settings</b>'); document.title = 'Settings';
  const th = localStorage.getItem('em2.theme') || 'auto';
  render(`
    <h1>Settings</h1>
    <div class="set"><h3>Appearance</h3>
      <div class="seg" role="group" aria-label="Theme">${['auto', 'light', 'dark'].map(t => `<button data-t="${t}" aria-pressed="${t === th}">${t === 'auto' ? 'Match phone' : t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</div>
    </div>
    <div class="set"><h3>Move your progress</h3>
      <p class="sm">Progress lives on this device only, with no account. To move it, copy this text on one device and paste it on the other.</p>
      <textarea class="io" id="io" spellcheck="false">${esc(JSON.stringify(P))}</textarea>
      <div class="actions" style="padding:8px 0 0"><button class="btn" id="copy">Copy</button><button class="btn" id="imp">Load pasted progress</button></div>
    </div>
    <div class="set"><h3>Start over</h3>
      <p class="sm">Clears done sections, problem marks and the review list on this device.</p>
      <button class="btn rvb" id="reset">Clear my progress</button>
    </div>
    <p class="sm">Add to Home Screen from Safari's share menu to open it like an app.</p>
  `, () => {
    $$('.seg button').forEach(b => b.onclick = () => { const t = b.dataset.t; if (t === 'auto'){ localStorage.removeItem('em2.theme'); delete document.documentElement.dataset.theme; } else { localStorage.setItem('em2.theme', t); document.documentElement.dataset.theme = t; } $$('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#copy').onclick = () => { const t = $('#io'); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => toast('Copied'), () => { document.execCommand('copy'); toast('Copied'); }); };
    $('#imp').onclick = () => { try { const o = JSON.parse($('#io').value); if (!o || typeof o !== 'object') throw 0; P = Object.assign({ done: {}, items: {} }, o); save(); toast('Progress loaded'); buildToc(); } catch(e){ toast('That text is not valid progress'); } };
    $('#reset').onclick = () => { if (confirm('Clear all progress on this device?')){ P = { done: {}, items: {}, last: null }; save(); toast('Progress cleared'); showSettings(); } };
  });
}

/* ---------- search ---------- */
const sd = $('#search'), qi = $('#q'), rs = $('#results');
let IDX = null;
function buildIndex(){
  IDX = [];
  SECS.forEach(s => {
    const d = DATA[s.ch.n]; const x = d && d.sections[s.id] || {};
    IDX.push({ kind: 'Section', id: s.id, title: `${s.id} ${s.title}`, text: strip((x.idea || '') + ' ' + (x.body || '')), href: '#/s/' + s.id, unit: s.unit });
    (x.formulas || []).forEach(([n]) => IDX.push({ kind: 'Formula', id: s.id, title: n, text: `${s.id} ${s.title}`, href: '#/s/' + s.id, unit: s.unit }));
    (x.examples || []).concat(x.problems || []).forEach(it => IDX.push({ kind: it.ref.startsWith('Ex') ? 'Example' : 'Problem', id: s.id, title: `${s.id} ${it.ref}${it.title ? ', ' + it.title : ''}`, text: strip(it.q), href: '#/s/' + s.id, unit: s.unit }));
  });
}
function openSearch(){
  sd.hidden = false; qi.value = ''; rs.innerHTML = '<p class="loading">Loading every chapter for search</p>'; qi.focus();
  loadAll().then(() => { buildIndex(); doSearch(); });
}
function closeSearch(){ sd.hidden = true; }
function doSearch(){
  if (!IDX) return;
  const q = qi.value.trim().toLowerCase();
  if (!q){ rs.innerHTML = '<p class="loading">Try "Green", "residue", "Bessel", "d\'Alembert" or "Example 16.5"</p>'; return; }
  const words = q.split(/\s+/);
  const hits = IDX.map(e => { const t = e.title.toLowerCase(), x = e.text.toLowerCase(); let sc = 0; for (const w of words){ if (t.includes(w)) sc += 5; else if (x.includes(w)) sc += 1; else return null; } if (e.kind === 'Section') sc += 1; return [sc, e]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 60);
  const hl = s => { let h = esc(s); words.forEach(w => { if (w.length > 1) h = h.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return h; };
  const snip = (x) => { const i = x.toLowerCase().indexOf(words[0]); const a = Math.max(0, i - 50); return (a ? '…' : '') + x.slice(a, a + 140) + '…'; };
  rs.innerHTML = hits.length ? hits.map(([, e]) => `<a class="res ${unitClass(e.unit)}" href="${e.href}"><div class="rk">${e.kind}</div><div class="rt">${hl(e.title)}</div>${e.text ? `<div class="rs">${hl(snip(e.text))}</div>` : ''}</a>`).join('') : '<p class="loading">No matches. Try a shorter word.</p>';
}
let st; qi.addEventListener('input', () => { clearTimeout(st); st = setTimeout(doSearch, 90); });
$('#searchBtn').onclick = openSearch; $('#searchClose').onclick = closeSearch;
rs.addEventListener('click', e => { if (e.target.closest('a')) closeSearch(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape'){ closeSearch(); closeNav(); } if (e.key === '/' && sd.hidden && !/input|textarea/i.test(document.activeElement.tagName)){ e.preventDefault(); openSearch(); } });

/* ---------- go ---------- */
route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
